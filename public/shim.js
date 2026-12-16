/* Connects the game to its own server: the same db / room / user calls the game uses on claude.ai. */
(function () {
  'use strict';
  const subs = new Map();      // id -> {msg, next}
  const acks = new Map();      // rid -> {res, rej}
  let ws = null, open = false, n = 0, myPeer = null, queue = [], retry = 500;
  const rtcHandlers = new Set();
  let joined = null, myPresence = {}, peerHandlers = new Set(), topicHandlers = new Map(), connHandlers = new Set();

  function pid() {
    try { let v = localStorage.getItem('cf:uid'); if (!v) { v = 'u' + Math.random().toString(36).slice(2, 12) + Date.now().toString(36).slice(-4); localStorage.setItem('cf:uid', v); } return v; }
    catch (e) { return 'u' + Math.random().toString(36).slice(2, 12); }
  }
  const UID = pid();

  function raw(m) { if (open) ws.send(JSON.stringify(m)); else queue.push(m); }
  function connect() {
    const proto = location.protocol === 'https:' ? 'wss:' : 'ws:';
    ws = new WebSocket(proto + '//' + location.host + '/ws');
    ws.onopen = () => {
      open = true; retry = 500;
      for (const [id, s] of subs) ws.send(JSON.stringify(Object.assign({ t: 'sub', id }, s.msg)));
      if (joined) { ws.send(JSON.stringify({ t: 'join', room: joined })); ws.send(JSON.stringify({ t: 'presence', data: myPresence })); }
      const q = queue; queue = []; for (const m of q) if (m.t !== 'sub' && m.t !== 'join') ws.send(JSON.stringify(m));
      connHandlers.forEach(f => f(true));
    };
    ws.onclose = () => { open = false; connHandlers.forEach(f => f(false)); setTimeout(connect, retry); retry = Math.min(8000, retry * 1.7); };
    ws.onerror = () => { try { ws.close(); } catch (e) { /* closed */ } };
    ws.onmessage = ev => {
      let m; try { m = JSON.parse(ev.data); } catch (e) { return; }
      if (m.t === 'hello') myPeer = m.peer;
      else if (m.t === 'snap') { const s = subs.get(m.id); if (s) s.next(m); }
      else if (m.t === 'ack') { const a = acks.get(m.rid); if (a) { acks.delete(m.rid); m.ok ? a.res() : a.rej({ code: m.err || 'unavailable', message: m.err || 'refused' }); } }
      else if (m.t === 'peers') { const peers = Object.freeze(m.peers.map(p => Object.freeze({ peer: p.peer, presence: p.presence || {}, isMe: p.peer === m.me, sameTab: p.peer === m.me, kind: 'viewer', guest: false, by: null, updatedAt: Date.now() }))); peerHandlers.forEach(f => f({ peers, joined: [], left: [], updated: [] })); }
      else if (m.t === 'rtc') rtcHandlers.forEach(f => f(m.from, m.data));
      else if (m.t === 'msg') { const hs = topicHandlers.get(m.topic); if (hs) hs.forEach(f => f({ topic: m.topic, data: m.data, peer: m.peer, sameTab: m.peer === myPeer, isMe: m.peer === myPeer, kind: 'viewer', guest: false, by: null })); }
    };
  }
  function call(m) {
    return new Promise((res, rej) => {
      const rid = ++n; acks.set(rid, { res, rej }); raw(Object.assign({ rid }, m));
      setTimeout(() => { if (acks.has(rid)) { acks.delete(rid); rej({ code: 'unavailable', message: 'timeout' }); } }, 15000);
    });
  }
  function subscribe(msg, next) {
    const id = 's' + (++n);
    subs.set(id, { msg, next });
    raw(Object.assign({ t: 'sub', id }, msg));
    return () => { subs.delete(id); raw({ t: 'unsub', id }); };
  }
  const meta = { fromCache: false, hasPendingWrites: false };
  const docSnap = (id, data) => ({ id, exists: data != null, data: () => data == null ? undefined : data, metadata: meta });

  function query(path, order, limit) {
    return {
      orderBy(f, dir) { return query(path, [f, dir || 'asc'], limit); },
      limit(k) { return query(path, order, k); },
      onSnapshot(next) { return subscribe({ kind: 'col', path, order, limit }, m => { const docs = m.docs.map(d => docSnap(d.id, d.data)); next({ docs, size: docs.length, empty: !docs.length, metadata: meta, docChanges: () => [] }); }); },
      doc(id) { return docRef(path + '/' + id); }
    };
  }
  function docRef(path) {
    return {
      id: path.split('/').pop(), path,
      set(data) { return call({ t: 'set', path, data }); },
      delete() { return call({ t: 'del', path }); },
      onSnapshot(next) { return subscribe({ kind: 'doc', path }, m => next(docSnap(m.docId, m.exists ? m.data : null))); }
    };
  }
  const db = { doc: docRef, collection: p => query(p, null, 0) };
  const user = { id: async () => UID, can: async () => true, canEdit: async () => true, isOwner: async () => false };
  const named = name => ({
    name,
    presence(patch) { Object.assign(myPresence, patch); for (const k of Object.keys(myPresence)) if (myPresence[k] === null) delete myPresence[k]; raw({ t: 'presence', data: patch }); return Promise.resolve(); },
    onPeers(f) { peerHandlers.add(f); return () => peerHandlers.delete(f); },
    on(topic, f) { if (!topicHandlers.has(topic)) topicHandlers.set(topic, new Set()); topicHandlers.get(topic).add(f); return () => topicHandlers.get(topic).delete(f); },
    emit(topic, data) { raw({ t: 'emit', topic, data }); return Promise.resolve(); },
    connected: () => open,
    onConnection(f) { connHandlers.add(f); setTimeout(() => f(open)); return () => connHandlers.delete(f); },
    leave() { if (joined === name) { joined = null; myPresence = {}; raw({ t: 'leave' }); peerHandlers.clear(); topicHandlers.clear(); } return Promise.resolve(); }
  });
  const room = { join: async name => { joined = name; myPresence = {}; peerHandlers.clear(); topicHandlers.clear(); if (open) ws.send(JSON.stringify({ t: 'join', room: name })); return named(name); } };

  connect();
  // Voice chat signalling: one message to one peer in the same room.
  window.CFRTC = { send(to, data) { raw({ t: 'rtc', to, data }); }, on(f) { rtcHandlers.add(f); return () => rtcHandlers.delete(f); }, me: () => myPeer, connected: () => open };
  window.CF_WEB = true;
  window.claude = { use: async name => name === 'db' ? db : name === 'user' ? user : name === 'room' ? room : null };
})();
