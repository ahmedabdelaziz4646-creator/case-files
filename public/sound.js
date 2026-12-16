/* Case Files: sound effects and background atmosphere, all made with WebAudio (no audio files).
   window.CFS.play(name) plays an effect; CFS.mood(level) starts the ambience for a case; CFS.mood(0) stops it.
   The mode ('all' | 'fx' | 'off') is kept in localStorage under cf:sound. */
(function () {
  const KEY = 'cf:sound';
  const MODES = ['all', 'fx', 'off'];
  let mode = 'all';
  try { const m = localStorage.getItem(KEY); if (MODES.includes(m)) mode = m; } catch (e) { /* storage blocked */ }
  let ctx = null, master, fxBus, ambBus, noiseBuf, amb = null, wantMood = 0;

  function init() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0.7; master.connect(ctx.destination);
    fxBus = ctx.createGain(); fxBus.gain.value = 0.9; fxBus.connect(master);
    ambBus = ctx.createGain(); ambBus.gain.value = 0; ambBus.connect(master);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return ctx;
  }
  // Browsers only allow audio after the player has clicked or pressed a key.
  function unlock() {
    if (mode === 'off') return;
    if (!init()) return;
    if (ctx.state === 'suspended') ctx.resume();
    if (wantMood && !amb && mode === 'all') startAmb(wantMood);
  }
  ['pointerdown', 'keydown', 'touchstart'].forEach(ev => document.addEventListener(ev, unlock, { passive: true }));
  const ready = () => ctx && ctx.state === 'running';

  function tone(type, f0, f1, t0, dur, vol, bus, attack) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, t0); if (f1 && f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + (attack || 0.005)); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(bus || fxBus); o.start(t0); o.stop(t0 + dur + 0.05);
  }
  function noise(t0, dur, vol, ftype, freq, q, bus) {
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noiseBuf; f.type = ftype; f.frequency.value = freq; f.Q.value = q || 1;
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    s.connect(f); f.connect(g); g.connect(bus || fxBus); s.start(t0, Math.random() * 1.5); s.stop(t0 + dur + 0.05);
  }

  const FX = {
    // rubber stamp: a thud and a slap of paper
    stamp(t) { tone('sine', 140, 45, t, 0.22, 0.9); noise(t, 0.12, 0.5, 'bandpass', 900, 0.8); },
    // wrong answer: a short low buzz
    buzz(t) { tone('square', 110, 104, t, 0.32, 0.18); tone('square', 116, 110, t, 0.32, 0.14); },
    // opening a file: paper swish
    paper(t) { noise(t, 0.2, 0.22, 'bandpass', 2600, 0.6); noise(t + 0.06, 0.16, 0.12, 'highpass', 4000, 0.5); },
    // typewriter keys, used when a hint is typed out
    type(t) { for (let i = 0; i < 4; i++) { const s = t + i * 0.075 + Math.random() * 0.02; noise(s, 0.035, 0.35, 'highpass', 3000, 1); tone('square', 1800, 900, s, 0.02, 0.05); } },
    // chat message
    blip(t) { tone('sine', 880, 880, t, 0.09, 0.18); tone('sine', 1320, 1320, t + 0.08, 0.12, 0.15); },
    // a teammate pinged you
    bell(t) { tone('sine', 1046, 1046, t, 1.1, 0.25); tone('sine', 2093, 2093, t, 0.6, 0.08); },
    // the rival team moved on a chapter
    rival(t) { tone('triangle', 220, 220, t, 0.25, 0.25); tone('triangle', 185, 185, t + 0.2, 0.4, 0.25); },
    // a freeze or steal was used against you
    alarm(t) { for (let i = 0; i < 3; i++) { tone('sawtooth', 660, 660, t + i * 0.22, 0.1, 0.08); tone('sawtooth', 494, 494, t + i * 0.22 + 0.11, 0.1, 0.08); } },
    // case solved
    win(t) { [523, 659, 784, 1046].forEach((f, i) => tone('triangle', f, f, t + i * 0.13, 0.9 - i * 0.1, 0.22)); tone('sine', 262, 262, t, 1.4, 0.15); },
    // case lost to the other team
    lose(t) { [392, 370, 349, 262].forEach((f, i) => tone('triangle', f, f, t + i * 0.22, 0.6, 0.18)); },
    // small click for unlocking or voting
    tick(t) { noise(t, 0.03, 0.3, 'bandpass', 1800, 2); }
  };
  let last = {};
  function play(name) {
    if (mode === 'off' || !FX[name] || !ready()) return;
    const n = performance.now(); if (last[name] && n - last[name] < 120) return; last[name] = n;
    FX[name](ctx.currentTime + 0.01);
  }

  /* Ambience: soft rain, a low drone and a slow, sparse melody. Easy cases are warmer, hard ones darker. */
  const MOODS = {
    1: { root: 220, scale: [0, 4, 7, 9, 12, 14, 16], rain: 0.05, drone: 0.03, gap: [4, 8], wave: 'sine' },
    2: { root: 196, scale: [0, 3, 7, 10, 12, 15], rain: 0.09, drone: 0.04, gap: [5, 9], wave: 'triangle' },
    3: { root: 174.6, scale: [0, 1, 5, 7, 8, 12], rain: 0.07, drone: 0.06, gap: [6, 11], wave: 'triangle', pulse: true }
  };
  function startAmb(level) {
    stopAmb(true);
    const m = MOODS[level] || MOODS[2], nodes = [], t = ctx.currentTime;
    const rain = ctx.createBufferSource(); rain.buffer = noiseBuf; rain.loop = true;
    const rf = ctx.createBiquadFilter(); rf.type = 'lowpass'; rf.frequency.value = 1400;
    const rg = ctx.createGain(); rg.gain.value = m.rain; rain.connect(rf); rf.connect(rg); rg.connect(ambBus); rain.start(); nodes.push(rain);
    [m.root / 2, m.root / 2 * 1.498].forEach((f, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain(), lfo = ctx.createOscillator(), lg = ctx.createGain();
      o.type = 'sine'; o.frequency.value = f; g.gain.value = m.drone;
      lfo.frequency.value = 0.07 + i * 0.03; lg.gain.value = m.drone * 0.6; lfo.connect(lg); lg.connect(g.gain);
      o.connect(g); g.connect(ambBus); o.start(); lfo.start(); nodes.push(o, lfo);
    });
    ambBus.gain.cancelScheduledValues(t); ambBus.gain.setValueAtTime(ambBus.gain.value, t); ambBus.gain.linearRampToValueAtTime(0.9, t + 3);
    amb = { nodes, timer: 0, level };
    const note = () => {
      if (!amb) return;
      const now = ctx.currentTime, f = m.root * Math.pow(2, m.scale[Math.floor(Math.random() * m.scale.length)] / 12);
      tone(m.wave, f, f, now, 3.2, 0.05, ambBus, 0.08);
      if (Math.random() < 0.35) tone(m.wave, f * 1.5, f * 1.5, now + 0.5, 2.6, 0.03, ambBus, 0.08);
      if (m.pulse) for (let i = 0; i < 2; i++) tone('sine', 55, 40, now + 1.4 + i * 0.28, 0.25, 0.12, ambBus);
      amb.timer = setTimeout(note, (m.gap[0] + Math.random() * (m.gap[1] - m.gap[0])) * 1000);
    };
    amb.timer = setTimeout(note, 1500);
  }
  function stopAmb(now) {
    if (!amb) return;
    const a = amb; amb = null; clearTimeout(a.timer);
    const t = ctx.currentTime, fade = now ? 0.05 : 1.5;
    ambBus.gain.cancelScheduledValues(t); ambBus.gain.setValueAtTime(ambBus.gain.value, t); ambBus.gain.linearRampToValueAtTime(0, t + fade);
    setTimeout(() => a.nodes.forEach(n => { try { n.stop(); } catch (e) { /* already stopped */ } }), fade * 1000 + 100);
  }
  function mood(level) {
    if (level === wantMood && (amb || !level || mode !== 'all' || !ready())) return;
    wantMood = level;
    if (!level || mode !== 'all') return stopAmb();
    if (ready()) startAmb(level);
  }
  function setMode(m) {
    mode = m; try { localStorage.setItem(KEY, m); } catch (e) { /* storage blocked */ }
    if (m === 'off') { stopAmb(); return; }
    unlock();
    if (m === 'fx') stopAmb(); else if (wantMood && !amb && ready()) startAmb(wantMood);
  }
  window.CFS = {
    play, mood,
    get mode() { return mode; },
    cycle() { setMode(MODES[(MODES.indexOf(mode) + 1) % MODES.length]); return mode; }
  };
})();
