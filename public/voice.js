/* Case Files: team voice chat. Each player's browser sends its voice straight to every teammate who has
   joined voice (WebRTC). The game server only passes the short setup messages between them. */
(function () {
  'use strict';
  const RTC = window.CFRTC;
  const ok = !!(RTC && window.RTCPeerConnection && navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
  const V = window.CFV = { available: ok, active: false, muted: false, joining: false, speaking: new Set(), onChange: null, peersInVoice: 0 };
  if (!ok) return;

  let local = null, ctx = null, ice = null, want = new Map(), team = null, meterT = 0, lastPeers = null;
  const conns = new Map(); // peer id -> { pc, audio, meter, initiator, made }
  const changed = () => { if (V.onChange) V.onChange(); };

  async function iceServers() {
    if (ice) return ice;
    try { ice = (await (await fetch('/rtc-config', { cache: 'no-store' })).json()).iceServers; }
    catch (e) { ice = [{ urls: 'stun:stun.l.google.com:19302' }]; }
    return ice;
  }

  /* ---------- who is talking ---------- */
  function meter(stream) {
    if (!ctx) return null;
    try {
      const src = ctx.createMediaStreamSource(stream), an = ctx.createAnalyser();
      an.fftSize = 512; src.connect(an);
      return { an, buf: new Uint8Array(an.fftSize), hot: 0 };
    } catch (e) { return null; }
  }
  function level(m) {
    if (!m) return 0;
    m.an.getByteTimeDomainData(m.buf);
    let sum = 0; for (let i = 0; i < m.buf.length; i++) { const v = (m.buf[i] - 128) / 128; sum += v * v; }
    return Math.sqrt(sum / m.buf.length);
  }
  let localMeter = null;
  function tick() {
    const now = new Set();
    const check = (id, m) => { if (!m) return; if (level(m) > 0.035) m.hot = Date.now(); if (Date.now() - m.hot < 400) now.add(id); };
    if (!V.muted) check('me', localMeter);
    for (const [id, c] of conns) check(id, c.meter);
    const a = [...now].sort().join(','), b = [...V.speaking].sort().join(',');
    if (a !== b) { V.speaking = now; changed(); }
  }

  /* ---------- connections ---------- */
  function drop(id) {
    const c = conns.get(id); if (!c) return;
    conns.delete(id);
    try { c.pc.close(); } catch (e) { /* closed */ }
    if (c.audio) { c.audio.srcObject = null; c.audio.remove(); }
    V.speaking.delete(id);
  }
  async function connect(id, initiator) {
    if (conns.has(id)) return conns.get(id);
    const pc = new RTCPeerConnection({ iceServers: await iceServers() });
    if (conns.has(id)) { pc.close(); return conns.get(id); }
    const c = { pc, audio: null, meter: null, initiator, born: Date.now() };
    conns.set(id, c);
    for (const tr of local.getAudioTracks()) pc.addTrack(tr, local);
    pc.onicecandidate = e => { if (e.candidate) RTC.send(id, { v: 1, k: 'ice', c: e.candidate.toJSON() }); };
    pc.ontrack = e => {
      const stream = e.streams[0] || new MediaStream([e.track]);
      if (!c.audio) { c.audio = document.createElement('audio'); c.audio.autoplay = true; c.audio.setAttribute('playsinline', ''); c.audio.hidden = true; document.body.appendChild(c.audio); }
      c.audio.srcObject = stream; c.audio.play().catch(() => {});
      c.meter = meter(stream);
      changed();
    };
    pc.onconnectionstatechange = () => {
      if (pc.connectionState === 'failed' || pc.connectionState === 'closed') { drop(id); changed(); }
      else if (pc.connectionState === 'connected') changed();
    };
    if (initiator) {
      const offer = await pc.createOffer(); await pc.setLocalDescription(offer);
      RTC.send(id, { v: 1, k: 'offer', sdp: pc.localDescription.sdp });
    }
    return c;
  }
  RTC.on(async (from, d) => {
    if (!V.active || !d || d.v !== 1 || from === RTC.me()) return;
    try {
      if (d.k === 'offer') {
        let c = conns.get(from);
        if (c && c.initiator) { if (from < RTC.me()) return; drop(from); c = null; } // both offered: the lower id wins
        if (c && c.pc.signalingState !== 'stable') { drop(from); c = null; }
        c = c || await connect(from, false);
        await c.pc.setRemoteDescription({ type: 'offer', sdp: d.sdp });
        const ans = await c.pc.createAnswer(); await c.pc.setLocalDescription(ans);
        RTC.send(from, { v: 1, k: 'answer', sdp: c.pc.localDescription.sdp });
        for (const x of c.early || []) await c.pc.addIceCandidate(x).catch(() => {});
        c.early = null;
      } else if (d.k === 'answer') {
        const c = conns.get(from); if (c && c.pc.signalingState === 'have-local-offer') await c.pc.setRemoteDescription({ type: 'answer', sdp: d.sdp });
        if (c) { for (const x of c.early || []) await c.pc.addIceCandidate(x).catch(() => {}); c.early = null; }
      } else if (d.k === 'ice') {
        const c = conns.get(from); if (!c) return;
        if (c.pc.remoteDescription) await c.pc.addIceCandidate(d.c).catch(() => {});
        else (c.early = c.early || []).push(d.c);
      } else if (d.k === 'bye') { drop(from); changed(); }
    } catch (e) { console.warn('voice', e); }
  });

  // Called by the game whenever the list of people in the room changes.
  V.sync = function (peers, myTeam) {
    team = myTeam; lastPeers = peers;
    want = new Map();
    for (const p of peers || []) if (!p.isMe && p.presence && p.presence.vc && p.presence.team === myTeam) want.set(p.peer, p.presence);
    V.peersInVoice = want.size;
    if (!V.active) return;
    const me = RTC.me();
    for (const id of [...conns.keys()]) if (!want.has(id) && Date.now() - conns.get(id).born > 4000) drop(id);
    for (const id of want.keys()) if (!conns.has(id) && me && me < id) connect(id, true).catch(e => console.warn('voice', e));
  };
  // Retry anyone we should hear but don't, every few seconds.
  setInterval(() => {
    if (!V.active) return;
    const me = RTC.me();
    for (const id of want.keys()) {
      const c = conns.get(id);
      if (c && c.pc.connectionState !== 'connected' && Date.now() - c.born > 15000) drop(id);
      if (!conns.has(id) && me && me < id) connect(id, true).catch(() => {});
    }
  }, 4000);

  V.join = async function () {
    if (V.active || V.joining) return true;
    V.joining = true; changed();
    try {
      local = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }, video: false });
    } catch (e) { V.joining = false; changed(); return false; }
    try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') await ctx.resume(); } catch (e) { ctx = null; }
    localMeter = meter(local);
    V.active = true; V.joining = false; V.muted = false;
    meterT = setInterval(tick, 120);
    changed();
    if (lastPeers) V.sync(lastPeers, team);
    return true;
  };
  V.leave = function () {
    if (!V.active && !V.joining) return;
    for (const id of [...conns.keys()]) { RTC.send(id, { v: 1, k: 'bye' }); drop(id); }
    if (local) for (const tr of local.getTracks()) tr.stop();
    local = null; localMeter = null; clearInterval(meterT);
    V.active = false; V.muted = false; V.speaking = new Set();
    changed();
  };
  V.setMuted = function (m) {
    V.muted = !!m;
    if (local) for (const tr of local.getAudioTracks()) tr.enabled = !V.muted;
    if (V.muted) V.speaking.delete('me');
    changed();
  };
  V.connectedTo = id => { const c = conns.get(id); return !!(c && c.pc.connectionState === 'connected'); };
  window.addEventListener('pagehide', () => V.leave());
})();
