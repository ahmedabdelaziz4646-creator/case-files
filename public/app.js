/* Case Files: game engine. Shared state lives in the artifact db; live cursors, drags and pings go through a named room. */
{
'use strict';
const CASES = window.CASES || [];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const now = () => Date.now();
const LS = {
  get(k, d) { try { const v = localStorage.getItem('cf:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('cf:' + k, JSON.stringify(v)); } catch (e) { /* storage off */ } }
};
const rid = (n = 8, abc = 'abcdefghijkmnpqrstuvwxyz23456789') => Array.from(crypto.getRandomValues(new Uint8Array(n)), b => abc[b % abc.length]).join('');
const norm = s => String(s).toLowerCase().replace(/[^a-z0-9]/g, '');
const fmt = ms => { const s = Math.max(0, Math.floor(ms / 1000)); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = s % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(x).padStart(2, '0'); };
const paras = t => String(t || '').split('\n\n').map(p => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`).join('');
const HINT_COST = [20, 40, 80], MISS_COST = 10, WRONG_COST = 150, MISS_WAIT = 30000, LOCK_WAIT = 120000, FREEZE = 60000;
const TEAMS = { A: { name: 'Ravens', c: '#5fa8d3' }, B: { name: 'Foxes', c: '#ee8a3c' }, S: { name: 'Spectators', c: '#a89a8a' } };

/* Player avatars: drawn, never taken from shared data. */
const AV = [
  { skin: '#e0b896', hair: '#3a2a1a', hs: 0, coat: '#8a6a44', acc: 'fedora', bg: '#3d2f26' },
  { skin: '#c58c5c', hair: '#1a1210', hs: 1, coat: '#6b2b2b', acc: 'beret', bg: '#2f3b3a' },
  { skin: '#f0cdb0', hair: '#c9a26a', hs: 2, coat: '#3c5a52', acc: 'glasses', bg: '#3a2d3a' },
  { skin: '#a8714a', hair: '#111', hs: 3, coat: '#2b3a55', acc: 'cap mustache', bg: '#2f2a22' },
  { skin: '#d9a57a', hair: '#5a2a1a', hs: 1, coat: '#4a4a4a', acc: 'scarf', bg: '#26323c' },
  { skin: '#8d5a3a', hair: '#0f0b08', hs: 0, coat: '#5a4a2a', acc: 'beard glasses', bg: '#3b2a2a' },
  { skin: '#e8c4a4', hair: '#7a1f1a', hs: 2, coat: '#2b2b3a', acc: 'earrings', bg: '#2a3a2e' },
  { skin: '#c9a07a', hair: '#555', hs: 0, coat: '#6f6f6f', acc: 'fedora tie', bg: '#352a35' }
];

function face(p, bg) {
  p = p || {}; const skin = p.skin || '#d9a57a', hair = p.hair || '#2b1a12', hs = p.hs | 0, coat = p.coat || '#555', acc = ' ' + (p.acc || '') + ' ';
  let s = `<svg viewBox="0 0 60 60" class="face" aria-hidden="true"><rect width="60" height="60" fill="${bg || p.bg || '#3a2e26'}"/>`;
  if (hs === 1) s += `<path d="M18 26q0-15 12-15t12 15v20h-24z" fill="${hair}"/>`;
  s += `<path d="M7 60q2-17 23-17t23 17z" fill="${coat}"/><rect x="26" y="35" width="8" height="10" fill="${skin}"/>`;
  if (acc.includes(' tie ')) s += `<path d="M28 44h4l-1 3 2 10h-6l2-10z" fill="#7a1f1a"/><path d="M24 43l6 5 6-5" fill="none" stroke="#eee" stroke-width="1.5"/>`;
  if (acc.includes(' scarf ')) s += `<path d="M22 41q8 6 16 0v5q-8 5-16 0z" fill="#b8894a"/>`;
  s += `<ellipse cx="30" cy="27" rx="10" ry="12" fill="${skin}"/>`;
  if (hs === 0 || hs === 1 || hs === 2) s += `<path d="M19.6 26q-1-14 10.4-14t10.4 14q-2-7-10.4-7.5t-10.4 7.5z" fill="${hair}"/>`;
  if (hs === 2) s += `<circle cx="30" cy="11" r="4.5" fill="${hair}"/>`;
  if (hs === 3) s += `<path d="M20.5 22q2-9 9.5-9t9.5 9q-4-4-9.5-4t-9.5 4z" fill="${hair}" opacity=".55"/>`;
  s += `<circle cx="26" cy="27.5" r="1.2" fill="#1a1410"/><circle cx="34" cy="27.5" r="1.2" fill="#1a1410"/><path d="M27 33.5q3 1.6 6 0" fill="none" stroke="#5a3a2a" stroke-width="1"/>`;
  if (acc.includes(' beard ')) s += `<path d="M20.5 29q1 12 9.5 12t9.5-12q-2 6-9.5 6t-9.5-6z" fill="${hair}"/>`;
  if (acc.includes(' mustache ')) s += `<path d="M26 31.5q4-2 8 0q-4 1-8 0z" fill="${hair}"/>`;
  if (acc.includes(' glasses ')) s += `<g fill="none" stroke="#111" stroke-width="1"><circle cx="26" cy="27.5" r="3"/><circle cx="34" cy="27.5" r="3"/><path d="M29 27.5h2"/></g>`;
  if (acc.includes(' earrings ')) s += `<circle cx="20" cy="31" r="1.3" fill="#d8b04a"/><circle cx="40" cy="31" r="1.3" fill="#d8b04a"/>`;
  if (acc.includes(' fedora ')) s += `<ellipse cx="30" cy="17" rx="16" ry="3.2" fill="#2a2420"/><path d="M21 17q0-9 9-9t9 9z" fill="#2a2420"/><rect x="21" y="14" width="18" height="2" fill="#7a1f1a"/>`;
  if (acc.includes(' cap ')) s += `<path d="M19.5 20q1-9 10.5-9t10.5 9z" fill="#b33"/><path d="M38 19h8q-2 3-8 2z" fill="#922"/>`;
  if (acc.includes(' beret ')) s += `<ellipse cx="28" cy="15" rx="12" ry="5" fill="#1d1d1d"/>`;
  return s + '</svg>';
}

/* ---------------- fingerprints ---------------- */
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
let fpN = 0;
function fprint(seed, type, opt = {}) {
  const r = rng(seed * 7919 + 13), cx = 50 + (r() - .5) * 8, cy = 50 + (r() - .5) * 6, ph = [r() * 6.28, r() * 6.28, r() * 6.28];
  const out = [];
  const P = pts => 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L');
  const dash = () => { const g = r(); return g < .45 ? ` stroke-dasharray="${(14 + r() * 50).toFixed(0)} ${(2.4 + r() * 3).toFixed(1)}"` : ''; };
  if (type === 'whorl') {
    for (let k = 0; k < 15; k++) { const R = 2.5 + k * 3.3, pts = []; for (let a = 0; a <= 6.35; a += .1) { const w = 1 + .08 * Math.sin(3 * a + ph[0]) + .05 * Math.sin(5 * a + ph[1] + k * .4); pts.push([cx + Math.cos(a) * R * w * .9, cy + Math.sin(a) * R * w * 1.12]); } out.push(`<path d="${P(pts)}"${dash()}/>`); }
  } else if (type === 'loop') {
    const sk = (r() - .5) * 6, gap = 2.8 + r() * .9, vy = 1.12 + r() * .4, n = Math.round(30 / gap) + 2;
    for (let k = 0; k < n; k++) {
      const R = 2 + k * gap, pts = [];
      for (let y = 112; y > cy; y -= 3) pts.push([cx - R - (y - cy) * .1 + Math.sin((y - cy) * .12 + ph[0]) * .9 * Math.min(1, (y - cy) / 12), y]);
      for (let a = Math.PI; a >= -.001; a -= Math.PI / 24) pts.push([cx + Math.cos(a) * R + sk * (k / 12) * Math.sin(a), cy - Math.sin(a) * R * vy]);
      for (let y = cy; y < 112; y += 3) pts.push([cx + R + (y - cy) * .1 + Math.sin((y - cy) * .12 + ph[1]) * .9 * Math.min(1, (y - cy) / 12), y]);
      out.push(`<path d="${P(pts)}"${dash()}/>`);
    }
    const top = cy - (2 + (n - 1) * gap) * vy;
    for (let y0 = top - 3; y0 > -6; y0 -= 3.3) { const pts = []; for (let x = -4; x <= 104; x += 4) pts.push([x, y0 + 6 * Math.exp(-(((x - cx) / 30) ** 2)) + Math.sin(x * .1 + ph[2]) * .8]); out.push(`<path d="${P(pts)}"${dash()}/>`); }
  } else {
    for (let k = 0; k < 30; k++) { const y0 = 4 + k * 3.6, pts = []; for (let x = -4; x <= 104; x += 4) pts.push([x, y0 - 16 * Math.exp(-(((x - cx) / (18 + k * .6)) ** 2)) * (1 - k / 40) + Math.sin(x * .13 + ph[0] + k * .5) * .9]); out.push(`<path d="${P(pts)}"${dash()}/>`); }
  }
  const id = 'fpc' + (++fpN);
  const clip = opt.crop ? `<ellipse cx="${46 + (r() - .5) * 10}" cy="${48 + (r() - .5) * 10}" rx="27" ry="32"/>` : '<ellipse cx="50" cy="55" rx="40" ry="50"/>';
  return `<svg viewBox="0 0 100 110" class="fp" aria-hidden="true"><defs><clipPath id="${id}">${clip}</clipPath></defs><g clip-path="url(#${id})"><g transform="rotate(${opt.rot || 0} 50 55)" fill="none" stroke="#2a221c" stroke-width="1.35" stroke-linecap="round" opacity="${opt.crop ? .78 : .92}">${out.join('')}</g></g></svg>`;
}

/* ---------------- state ---------------- */
const S = {
  me: LS.get('me', null), code: null, room: null, roomSeen: false, players: {}, facts: [], pins: {}, strings: {}, notes: {}, votes: {}, msgs: [],
  peers: [], tab: 'evidence', suspect: null, view: null, screen: '', unsub: [], rooms: [], pick: { caseId: 'lumen', mode: 'coop' },
  viewTeam: 'A', strMode: false, strA: null, drag: null, seenFacts: null, endShown: {}, pres: {}, local: true, ready: false, slow: false
};
let db = null, roomCap = null, userCap = null, nroom = null, nroomCode = null;

/* ---------------- storage: db, or this browser when db is missing ---------------- */
let mem = LS.get('mem', {});
const subs = new Set();
function memSave() { LS.set('mem', mem); for (const s of subs) s.fire(); }
window.addEventListener('storage', e => { if (e.key === 'cf:mem' && !db) { mem = LS.get('mem', {}); for (const s of subs) s.fire(); } });
const B = {
  set(p, d) { if (db) return db.doc(p).set(d); mem[p] = d; memSave(); return Promise.resolve(); },
  del(p) { if (db) return db.doc(p).delete(); delete mem[p]; memSave(); return Promise.resolve(); },
  col(p, cb) {
    if (db) return db.collection(p).onSnapshot(s => cb(s.docs.map(d => Object.assign({ id: d.id }, d.data())), s.metadata), e => dbErr(e));
    const n = p.split('/').length + 1;
    const s = { fire() { cb(Object.keys(mem).filter(k => k.startsWith(p + '/') && k.split('/').length === n).map(k => Object.assign({ id: k.split('/').pop() }, mem[k])), { fromCache: false }); } };
    subs.add(s); setTimeout(() => s.fire()); return () => subs.delete(s);
  },
  doc(p, cb) {
    if (db) return db.doc(p).onSnapshot(s => cb(s.exists ? Object.assign({ id: s.id }, s.data()) : null, s.metadata), e => dbErr(e));
    const s = { fire() { cb(mem[p] ? Object.assign({ id: p.split('/').pop() }, mem[p]) : null, { fromCache: false }); } };
    subs.add(s); setTimeout(() => s.fire()); return () => subs.delete(s);
  },
  rooms(cb) {
    if (db) return db.collection('rooms').orderBy('created', 'desc').limit(12).onSnapshot(s => cb(s.docs.map(d => Object.assign({ id: d.id }, d.data()))), e => dbErr(e));
    const s = { fire() { cb(Object.keys(mem).filter(k => /^rooms\/[^/]+$/.test(k)).map(k => Object.assign({ id: k.split('/')[1] }, mem[k])).sort((a, b) => b.created - a.created).slice(0, 12)); } };
    subs.add(s); setTimeout(() => s.fire()); return () => subs.delete(s);
  }
};
let readOnly = false;
function dbErr(e) {
  console.warn('db', e);
  if (e && e.code === 'quota_exceeded') toast('The game\'s storage is full. Delete old rooms from the home screen.');
  else if (e && (e.code === 'revoked' || e.code === 'not_granted')) toast('Lost the connection to the shared game. Reload the page.');
}
/* One write at a time per document; a newer value replaces a waiting one. */
const wq = {};
function put(path, data) {
  if (readOnly) return;
  const q = wq[path] || (wq[path] = { busy: false, next: undefined });
  q.next = data;
  if (!q.busy) flush(path);
}
async function flush(path) {
  const q = wq[path]; q.busy = true;
  while (q.next !== undefined) {
    const d = q.next; q.next = undefined;
    try { d === null ? await B.del(path) : await B.set(path, d); }
    catch (e) {
      if (e && e.code === 'invalid_argument' && !readOnly && db) { readOnly = true; toast('You can look but not play: ask the owner to share this page with you as a Contributor.'); }
      else if (e && e.code === 'unavailable') { await new Promise(r => setTimeout(r, 400 + Math.random() * 600)); try { d === null ? await B.del(path) : await B.set(path, d); } catch (e2) { dbErr(e2); } }
      else dbErr(e);
    }
  }
  q.busy = false;
}

/* ---------------- derived game state ---------------- */
const cs = () => CASES.find(c => c.id === (S.room && S.room.caseId));
const meP = () => S.me && S.players[S.me.id];
const myTeam = () => { const p = meP(); return p ? p.team : 'S'; };
const isSpec = () => myTeam() === 'S';
const viewT = () => isSpec() ? S.viewTeam : myTeam();
const rival = t => t === 'A' ? 'B' : 'A';
function elapsed(end) {
  const r = S.room; if (!r || !r.startedAt) return 0;
  let stop = end || r.paused || now();
  return Math.max(0, stop - r.startedAt - (r.pausedTotal || 0));
}
let tsCache = { key: '', v: {} };
function TS(team) {
  const key = S.facts.length + ':' + (S.facts.length ? S.facts[S.facts.length - 1].id : '') + ':' + (S.room && S.room.caseId);
  if (tsCache.key !== key) tsCache = { key, v: {} };
  if (tsCache.v[team]) return finishTS(tsCache.v[team]);
  const c = cs(); const fs = S.facts.filter(f => f.team === team);
  const done = new Set(), ev = new Set(), hints = {}, misses = {};
  let wrong = 0, lastWrong = 0, win = null, used = 0, missN = 0;
  for (const f of fs) {
    if (f.k === 'solve' || f.k === 'ask') done.add(f.ref);
    else if (f.k === 'steal') ev.add(f.ref);
    else if (f.k === 'hint') hints[f.ref] = Math.max(hints[f.ref] || 0, f.tier | 0);
    else if (f.k === 'miss') { missN++; misses[f.ref] = Math.max(misses[f.ref] || 0, f.at || 0); }
    else if (f.k === 'wrong') { wrong++; lastWrong = Math.max(lastWrong, f.at || 0); }
    else if (f.k === 'win') { if (!win || f.at < win.at) win = f; }
    else if (f.k === 'power') used++;
  }
  for (const e of c.evidence) if (!e.by || done.has(e.by)) ev.add(e.id);
  let frozenUntil = 0;
  for (const f of S.facts) if (f.k === 'power' && f.ref === 'freeze' && f.team === rival(team)) frozenUntil = Math.max(frozenUntil, (f.at || 0) + FREEZE);
  const hintCost = Object.values(hints).reduce((a, n) => a + HINT_COST.slice(0, n).reduce((x, y) => x + y, 0), 0);
  const solvedN = c.puzzles.filter(p => done.has(p.id)).length;
  const earned = S.room.mode === 'versus' ? Math.floor(solvedN / 2) : 0;
  const v = { team, fs, done, ev, hints, misses, wrong, lockedUntil: lastWrong ? lastWrong + LOCK_WAIT : 0, win, used, earned, avail: Math.max(0, earned - used), frozenUntil, hintCost, missN, solvedN,
    have: id => ev.has(id) || done.has(id),
    prog: win ? 100 : Math.round(solvedN / c.puzzles.length * 80 + ev.size / c.evidence.length * 20) };
  tsCache.v[team] = v; return finishTS(v);
}
function finishTS(v) {
  const t = elapsed(v.win ? v.win.at : (winner() ? winner().at : 0));
  v.time = t; v.score = Math.max(0, 1000 - v.hintCost - v.missN * MISS_COST - v.wrong * WRONG_COST - Math.floor(t / 60000) * 2);
  return v;
}
function winner() {
  if (!S.room) return null;
  let w = null;
  for (const f of S.facts) if (f.k === 'win' && (S.room.mode === 'versus' || f.team === 'A') && (!w || f.at < w.at)) w = f;
  return w;
}
const playersOf = t => Object.values(S.players).filter(p => p.team === t).sort((a, b) => (a.at || 0) - (b.at || 0));
const online = pid => S.peers.some(p => p.presence && p.presence.pid === pid);
const pName = pid => (S.players[pid] && S.players[pid].name) || 'Someone';
const evTitle = id => { const c = cs(); if (!c) return ''; if (String(id).startsWith('s:')) { const s = c.suspects.find(x => 's:' + x.id === id); return s ? s.name : ''; } const e = c.evidence.find(x => x.id === id); return e ? e.title : ''; };
const canAct = () => !isSpec() && !readOnly && S.room && S.room.status === 'playing' && !S.room.paused && !winner();

/* ---------------- capability start-up ---------------- */
const withTimeout = (p, ms) => Promise.race([p, new Promise(r => setTimeout(() => r(null), ms))]);
async function boot() {
  render();
  const cl = window.claude;
  if (cl && cl.use) {
    const [d, u, r] = await Promise.all([withTimeout(cl.use('db'), 12000), withTimeout(cl.use('user'), 12000), withTimeout(cl.use('room'), 12000)]);
    db = d || null; userCap = u || null; roomCap = r || null;
  }
  S.local = !db;
  let id = null;
  if (userCap) { try { id = await userCap.id(); } catch (e) { id = null; } }
  if (!id) { id = LS.get('pid', null); if (!id) { id = 'p' + rid(10); LS.set('pid', id); } }
  if (S.me) S.me.id = String(id).replace(/[^A-Za-z0-9_\-.~:@+]/g, '').slice(0, 120) || S.me.id;
  S.pid = String(id).replace(/[^A-Za-z0-9_\-.~:@+]/g, '').slice(0, 120);
  if (S.me) LS.set('me', S.me);
  if (userCap && db) { try { const ok = await userCap.can('data.write'); if (ok === false) { readOnly = true; } } catch (e) { /* not told */ } }
  S.ready = true;
  B.rooms(list => { S.rooms = list; if (S.screen === 'home') renderHomeRooms(); });
  const m = /^#room-([A-Z0-9]{5})$/.exec(location.hash);
  if (m && S.me) enterRoom(m[1]);
  render();
}
window.addEventListener('hashchange', () => { const m = /^#room-([A-Z0-9]{5})$/.exec(location.hash); if (m && S.me && m[1] !== S.code) enterRoom(m[1]); });

/* ---------------- rooms ---------------- */
function newCode() { return rid(5, 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'); }
function createRoom() {
  if (readOnly) return toast('You need Contributor access to start a room.');
  const code = newCode();
  put('rooms/' + code, { code, caseId: S.pick.caseId, mode: S.pick.mode, status: 'lobby', host: S.me.id, created: now(), startedAt: 0, paused: 0, pausedTotal: 0 });
  put(`rooms/${code}/players/${S.me.id}`, { name: S.me.name, av: S.me.av, team: 'A', at: now() });
  enterRoom(code);
}
function leaveRoom() {
  for (const u of S.unsub) try { u(); } catch (e) { /* gone */ }
  S.unsub = []; S.code = null; S.room = null; S.roomSeen = false; S.playersSeen = false; S.players = {}; S.facts = []; S.pins = {}; S.strings = {}; S.notes = {}; S.votes = {}; S.msgs = []; S.seenFacts = null; S.view = null; S.suspect = null; S.tab = 'evidence';
  if (nroom) { try { nroom.leave(); } catch (e) { /* gone */ } nroom = null; nroomCode = null; }
  S.peers = []; closeViewer(true); $('#end').hidden = true;
}
function enterRoom(code) {
  leaveRoom();
  S.code = code; S.slow = false;
  if (location.hash !== '#room-' + code) history.replaceState(null, '', '#room-' + code);
  const recent = LS.get('recent', []).filter(c => c !== code); recent.unshift(code); LS.set('recent', recent.slice(0, 8));
  const base = 'rooms/' + code;
  const t = setTimeout(() => { if (!S.roomSeen) { S.slow = true; render(); } }, 10000);
  S.unsub.push(() => clearTimeout(t));
  S.unsub.push(B.doc(base, (d, md) => {
    if (d) { S.room = d; S.roomSeen = true; }
    else if (!md || !md.fromCache) { S.roomSeen = true; S.room = null; }
    if (d && d.next && d.next !== S.code) { const nx = d.next; setTimeout(() => enterRoom(nx)); return; }
    ensurePlayer(); queue();
  }));
  const col = (name, fn) => S.unsub.push(B.col(base + '/' + name, (a, md) => { fn(a, md); queue(name); }));
  col('players', (a, md) => { S.players = Object.fromEntries(a.map(x => [x.id, x])); if (!md || !md.fromCache) S.playersSeen = true; ensurePlayer(); });
  col('facts', a => { S.facts = a.sort((x, y) => (x.at || 0) - (y.at || 0) || (x.id < y.id ? -1 : 1)); factToasts(); });
  col('pins', a => { S.pins = Object.fromEntries(a.map(x => [x.id, x])); });
  col('strings', a => { S.strings = Object.fromEntries(a.map(x => [x.id, x])); });
  col('notes', a => { S.notes = Object.fromEntries(a.map(x => [x.id, x])); });
  col('votes', a => { S.votes = Object.fromEntries(a.map(x => [x.id, x])); setTimeout(checkVotes); });
  col('msgs', a => { S.msgs = a.sort((x, y) => (x.at || 0) - (y.at || 0)).slice(-150); });
  joinLive(code);
  render();
}
let ensured = '';
function ensurePlayer() {
  if (!S.room || !S.me || readOnly || !S.playersSeen) return;
  const p = S.players[S.me.id];
  const key = S.code + S.me.id;
  if (p) { if (p.name !== S.me.name || p.av !== S.me.av) put(`rooms/${S.code}/players/${S.me.id}`, Object.assign({}, strip(p), { name: S.me.name, av: S.me.av })); ensured = key; return; }
  if (ensured === key) return;
  ensured = key;
  let team = 'S';
  if (S.room.status === 'lobby') team = S.room.mode === 'versus' ? (playersOf('A').length <= playersOf('B').length ? 'A' : 'B') : 'A';
  put(`rooms/${S.code}/players/${S.me.id}`, { name: S.me.name, av: S.me.av, team, at: now() });
}
const strip = o => { const c = Object.assign({}, o); delete c.id; return c; };
function putRoom(patch) { put('rooms/' + S.code, Object.assign(strip(S.room), patch)); }
function setTeam(t) {
  const p = meP(); if (!p) return;
  put(`rooms/${S.code}/players/${S.me.id}`, Object.assign(strip(p), { team: t }));
  S.viewTeam = t === 'S' ? 'A' : t; pres({ team: t });
}

/* ---------------- live room: presence, drags, pings ---------------- */
async function joinLive(code) {
  if (!roomCap) return;
  try {
    const r = await roomCap.join('cf-' + code.toLowerCase());
    if (S.code !== code) { r.leave(); return; }
    nroom = r; nroomCode = code;
    r.onPeers(ch => { S.peers = ch.peers.filter(p => p.kind === 'viewer'); renderPresence(); });
    r.on('drag', m => { if (m.sameTab || !m.data) return; const d = m.data; if (d.team === viewT() && S.tab === 'board') moveTransient(String(d.ref), +d.x, +d.y); });
    r.on('ping', m => { if (m.sameTab || !m.data) return; const d = m.data; if (d.team !== viewT()) return; const t = evTitle(String(d.ref)); if (!t) return; toast(`${String(d.name || 'A teammate').slice(0, 24)} wants you to look at: ${t}`, { label: 'Open', fn: () => String(d.ref).startsWith('s:') ? (S.tab = 'talk', S.suspect = String(d.ref).slice(2), render()) : openEvidence(String(d.ref)) }); });
    pres({});
  } catch (e) { console.warn('room', e); }
}
function pres(patch) {
  Object.assign(S.pres, { pid: S.me && S.me.id, name: S.me && S.me.name, av: S.me && S.me.av, team: myTeam(), tab: S.tab, ev: S.view }, patch);
  if (nroom) nroom.presence(S.pres).catch(() => {});
}
let lastDrag = 0;
function emitDrag(ref, x, y) { const t = now(); if (!nroom || t - lastDrag < 70) return; lastDrag = t; nroom.emit('drag', { team: viewT(), ref, x: +x.toFixed(2), y: +y.toFixed(2) }).catch(() => {}); }
function ping(ref) { if (!nroom) return toast('Pinging needs the shared game connection.'); nroom.emit('ping', { team: viewT(), ref, name: S.me.name }).catch(() => {}); toast('Pinged your team.'); }

/* ---------------- facts ---------------- */
function addFact(id, data) {
  if (S.facts.some(f => f.id === id)) return;
  const f = Object.assign({ team: viewT(), by: S.me.id, at: now() }, data);
  S.facts = S.facts.concat([Object.assign({ id }, f)]); tsCache.key = '';
  put(`rooms/${S.code}/facts/${id}`, f);
  queue();
}
function factToasts() {
  if (!S.room) return;
  if (!S.seenFacts) { S.seenFacts = new Set(S.facts.map(f => f.id)); return; }
  for (const f of S.facts) {
    if (S.seenFacts.has(f.id)) continue;
    S.seenFacts.add(f.id);
    if (f.by === (S.me && S.me.id)) continue;
    const T = viewT(), c = cs(); if (!c) continue;
    if (f.team === T) {
      if (f.k === 'solve') { const p = c.puzzles.find(x => x.id === f.ref); toast(`${pName(f.by)} solved "${p ? p.title : 'a puzzle'}"`); }
      else if (f.k === 'win') toast('Your team cracked the case!');
      else if (f.k === 'wrong') toast(`Wrong accusation. Your team is locked out for 2 minutes and loses ${WRONG_COST} points.`);
    } else if (S.room.mode === 'versus' && f.team === rival(T)) {
      if (f.k === 'power' && f.ref === 'freeze') toast(`${TEAMS[f.team].name} froze your hints for 60 seconds!`);
      else if (f.k === 'power' && f.ref === 'steal') toast(`${TEAMS[f.team].name} stole one of your clues!`);
      else if (f.k === 'solve') toast(`${TEAMS[f.team].name} solved a puzzle.`);
      else if (f.k === 'wrong') toast(`${TEAMS[f.team].name} made a wrong accusation!`);
    }
  }
}

/* ---------------- render dispatch ---------------- */
let qd = false, qparts = new Set();
function queue(part) { if (part) qparts.add(part); if (qd) return; qd = true; requestAnimationFrame(() => { qd = false; const p = qparts; qparts = new Set(); refresh(p); }); }
function screenName() {
  if (!S.me) return 'profile';
  if (!S.code) return 'home';
  if (!S.room) return 'loading';
  return S.room.status === 'lobby' ? 'lobby' : 'game';
}
function render() { S.screen = ''; refresh(new Set()); }
function refresh(parts) {
  const scr = screenName();
  if (scr !== S.screen) {
    S.screen = scr;
    const app = $('#app');
    app.className = 'scr-' + scr;
    if (scr === 'profile') app.innerHTML = profileHTML();
    else if (scr === 'home') { app.innerHTML = homeHTML(); renderHomeRooms(); }
    else if (scr === 'loading') app.innerHTML = loadingHTML();
    else if (scr === 'lobby') app.innerHTML = '<div id="lobby"></div>';
    else if (scr === 'game') { app.innerHTML = gameHTML(); }
    pres({});
  }
  if (scr === 'loading') $('#app').innerHTML = loadingHTML();
  if (scr === 'lobby') keep($('#lobby'), () => { $('#lobby').innerHTML = lobbyHTML(); });
  if (scr === 'game') {
    renderTop();
    if (!(S.drag && S.tab === 'board')) renderPane(parts);
    renderSide(parts);
    renderEnd();
  }
}
/* Keep typed text and focus across a re-render. */
function keep(el, fn) {
  if (!el) return fn();
  const vals = {}; let focus = null, sel = null;
  for (const i of $$('[data-keep]', el)) vals[i.dataset.keep] = i.value;
  const a = document.activeElement;
  if (a && el.contains(a) && a.dataset && a.dataset.keep) { focus = a.dataset.keep; try { sel = [a.selectionStart, a.selectionEnd]; } catch (e) { sel = null; } }
  fn();
  for (const [k, v] of Object.entries(vals)) { const i = el.querySelector(`[data-keep="${CSS.escape(k)}"]`); if (i && !i.disabled && (i.tagName !== 'SELECT' || [...i.options].some(o => o.value === v))) i.value = v; }
  if (focus) { const i = el.querySelector(`[data-keep="${CSS.escape(focus)}"]`); if (i) { i.focus(); if (sel) try { i.setSelectionRange(sel[0], sel[1]); } catch (e) { /* not text */ } } }
}

/* ---------------- screens: profile, home, loading ---------------- */
function profileHTML() {
  const me = S.me || S.backup || { name: '', av: 0 };
  return `<section class="hero"><div class="hero-in">
  <h1>Case Files</h1><p class="lede">A detective game for you and your friends. Read the evidence, question the suspects, crack the puzzles and name the culprit, together or in a race against another team.</p>
  <form class="card prof" data-form="profile">
    <label for="nick">Your detective name</label>
    <input id="nick" name="nick" maxlength="20" required autocomplete="off" placeholder="e.g. Inspector Sam" value="${esc(me.name)}">
    <div class="lab">Pick a look</div>
    <div class="avs">${AV.map((a, i) => `<button type="button" class="av ${i === (me.av | 0) ? 'on' : ''}" data-act="pick-av" data-i="${i}" aria-label="Look ${i + 1}">${face(a)}</button>`).join('')}</div>
    <button class="btn big" type="submit">Continue</button>
  </form></div>${deskArt()}</section>`;
}
function deskArt() {
  return `<div class="desk-art" aria-hidden="true">
    <div class="folder f1"><span>Case 0117</span><b>Café Lumen</b></div>
    <div class="folder f2"><span>Case 0047</span><b>Blue Lantern</b></div>
    <div class="photo">${face({ skin: '#d9a57a', hair: '#2b1a12', hs: 1, coat: '#7b8590', acc: 'earrings' }, '#cfc6b4')}</div>
    <div class="printcard">${fprint(77, 'loop')}</div>
    <svg class="string" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M30 30 L70 55 L40 80" fill="none" stroke="#d8402f" stroke-width=".7" vector-effect="non-scaling-stroke"/></svg>
  </div>`;
}
function homeHTML() {
  const live = CASES.filter(c => !c.soon);
  return `<header class="hbar"><div class="logo">Case Files</div><button class="me-chip" data-act="edit-profile">${face(AV[S.me.av | 0])}<span>${esc(S.me.name)}</span></button></header>
  ${S.local && S.ready ? `<div class="banner">Shared play isn't connected in this view, so rooms only exist in this browser. Open the page from its claude.ai link while signed in to play with friends.</div>` : ''}
  ${readOnly ? `<div class="banner">You can look around, but to play you need Contributor access. Ask whoever shared this page to change your access.</div>` : ''}
  <section class="home">
    <div class="pickcase">
      <h2>Pick a case</h2>
      <div class="cases">${CASES.map(c => caseCard(c)).join('')}</div>
    </div>
    <aside class="start">
      <div class="card">
        <h3>Start a room</h3>
        <div class="seg" role="group" aria-label="Mode">
          <button data-act="pick-mode" data-m="coop" class="${S.pick.mode === 'coop' ? 'on' : ''}">One team</button>
          <button data-act="pick-mode" data-m="versus" class="${S.pick.mode === 'versus' ? 'on' : ''}">Two teams race</button>
        </div>
        <p class="small">${S.pick.mode === 'coop' ? 'Everyone works the case together.' : 'Ravens and Foxes get the same case. First correct accusation wins. Solve puzzles to earn power-ups.'}</p>
        <p class="small">Case: <b>${esc((live.find(c => c.id === S.pick.caseId) || live[0]).title)}</b></p>
        <button class="btn big" data-act="create">Create room</button>
      </div>
      <form class="card" data-form="join">
        <h3>Join with a code</h3>
        <div class="row"><input name="code" maxlength="5" placeholder="ABCDE" autocomplete="off" aria-label="Room code" class="code-in"><button class="btn" type="submit">Join</button></div>
      </form>
      <div class="card"><h3>Open rooms</h3><div id="roomlist"><p class="small">Loading…</p></div></div>
    </aside>
  </section>`;
}
function caseCard(c) {
  const on = S.pick.caseId === c.id;
  return `<button class="case ${c.soon ? 'soon' : ''} ${on ? 'on' : ''}" ${c.soon ? 'disabled' : `data-act="pick-case" data-id="${c.id}"`}>
    <span class="tab">${esc(c.diff)}</span>
    <span class="dots" aria-label="Difficulty ${c.level} of 3">${[1, 2, 3].map(i => `<i class="${i <= c.level ? 'f' : ''}"></i>`).join('')}</span>
    <b>${esc(c.title)}</b><span class="era">${esc(c.era)} · ${esc(c.setting)}</span>
    <span class="blurb">${esc(c.blurb)}</span>
    <span class="meta">${c.soon ? 'Coming in the next update' : `${c.evidence.length} pieces of evidence · ${c.puzzles.length} puzzles · ${esc(c.minutes)} min`}</span>
  </button>`;
}
function renderHomeRooms() {
  const el = $('#roomlist'); if (!el) return;
  const list = S.rooms.filter(r => r && r.code && /^[A-Z0-9]{5}$/.test(r.code));
  if (!list.length) { el.innerHTML = `<p class="small">No rooms yet. Create one and share its code.</p>`; return; }
  el.innerHTML = list.slice(0, 8).map(r => { const c = CASES.find(x => x.id === r.caseId); const st = r.status === 'lobby' ? 'Waiting' : r.status === 'playing' ? (r.paused ? 'Paused' : 'In play') : 'Closed'; return `<button class="roomrow" data-act="open-room" data-code="${esc(r.code)}"><b>${esc(r.code)}</b><span>${esc(c ? c.title : 'Unknown case')}</span><em>${r.mode === 'versus' ? 'Race' : 'Co-op'} · ${st}</em></button>`; }).join('');
}
function loadingHTML() {
  if (S.roomSeen && !S.room) return `<section class="center"><div class="card"><h2>Room ${esc(S.code)} not found</h2><p>Check the code with whoever invited you.</p><button class="btn" data-act="home">Back</button></div></section>`;
  return `<section class="center"><div class="card"><h2>Opening room ${esc(S.code)}…</h2>${S.slow ? '<p>This is taking longer than usual. The shared game may be unreachable right now.</p>' : ''}<button class="btn ghost" data-act="home">Cancel</button></div></section>`;
}

/* ---------------- lobby ---------------- */
function lobbyHTML() {
  const r = S.room, c = cs() || CASES[0], host = r.host === S.me.id, hostHere = online(r.host) || r.host === S.me.id;
  const teams = r.mode === 'versus' ? ['A', 'B', 'S'] : ['A', 'S'];
  const live = CASES.filter(x => !x.soon);
  const canStart = playersOf('A').length && (r.mode !== 'versus' || playersOf('B').length);
  return `<header class="hbar"><div class="logo">Case Files</div><button class="btn ghost" data-act="home">Leave room</button></header>
  <section class="lobby">
    <div class="lob-l">
      <div class="codebox"><span>Room code</span><b>${esc(r.code)}</b><button class="btn ghost sm" data-act="copy-code">${window.CF_WEB ? 'Copy invite link' : 'Copy code'}</button></div>
      <p class="small">${window.CF_WEB ? 'Send friends the invite link, or have them open this site and enter the code.' : 'Friends open this page, pick a name, then enter the code (or tap the room under "Open rooms").'}</p>
      <div class="card case-sum"><span class="tab">${esc(c.diff)}</span><h2>${esc(c.title)}</h2><p class="era">${esc(c.era)} · ${esc(c.setting)} · about ${esc(c.minutes)} min</p><p>${esc(c.blurb)}</p>
      ${host ? `<div class="hostctl">
        <label>Case <select data-act-change="set-case">${live.map(x => `<option value="${x.id}" ${x.id === r.caseId ? 'selected' : ''}>${esc(x.title)} (${esc(x.diff)})</option>`).join('')}</select></label>
        <div class="seg"><button data-act="set-mode" data-m="coop" class="${r.mode !== 'versus' ? 'on' : ''}">One team</button><button data-act="set-mode" data-m="versus" class="${r.mode === 'versus' ? 'on' : ''}">Two teams race</button></div>
        <button class="btn big" data-act="start" ${canStart ? '' : 'disabled'}>Start the case</button>
        ${canStart ? '' : `<p class="small">${r.mode === 'versus' ? 'Each team needs at least one detective.' : 'Someone needs to join the team.'}</p>`}
      </div>` : `<p class="small">Waiting for ${esc(pName(r.host))} (host) to start.${hostHere ? '' : ' The host seems to be away.'}</p>${hostHere ? '' : '<button class="btn ghost" data-act="take-host">Take over as host</button>'}`}
      </div>
    </div>
    <div class="lob-teams">${teams.map(t => `<div class="teamcol t${t}"><h3><i style="background:${TEAMS[t].c}"></i>${r.mode === 'versus' || t === 'S' ? TEAMS[t].name : 'Detectives'}</h3>
      <ul>${playersOf(t).map(p => `<li class="${online(p.id) || p.id === S.me.id ? '' : 'off'}">${face(AV[p.av | 0])}<span>${esc(p.name)}${p.id === S.me.id ? ' (you)' : ''}${p.id === r.host ? ' · host' : ''}</span></li>`).join('') || '<li class="empty">Nobody yet</li>'}</ul>
      ${myTeam() !== t ? `<button class="btn ghost sm" data-act="team" data-t="${t}">${t === 'S' ? 'Watch instead' : 'Join'}</button>` : ''}
    </div>`).join('')}</div>
  </section>`;
}

/* ---------------- game ---------------- */
const TABS = [['evidence', 'Evidence'], ['board', 'Board'], ['talk', 'Interrogation'], ['puzzles', 'Puzzles'], ['accuse', 'Accuse']];
function gameHTML() {
  return `<header class="top" id="top"></header>
  <nav class="tabs scroll" id="tabs"></nav>
  <div class="game"><main id="pane"></main><aside id="side">
    <section class="sbox" id="team"></section>
    <section class="sbox" id="feedbox"><h4>Case log</h4><ol id="feed"></ol></section>
    <section class="sbox chat"><h4>Team chat</h4><ol id="chat"></ol><form data-form="chat" class="row"><input name="t" maxlength="300" placeholder="Message your team" autocomplete="off" data-keep="chat" aria-label="Chat message"><button class="btn sm" type="submit">Send</button></form></section>
    <section class="sbox"><h4>Shared notebook</h4><textarea id="notes" data-keep="notes" placeholder="Theories, timelines, questions… everyone on your team sees this." aria-label="Shared notebook"></textarea><div class="small" id="notesby"></div></section>
  </aside></div>
  <div class="paused" id="pausedov" hidden><div class="card"><h2>Case paused</h2><p>The host paused the clock. Everything is saved: you can close the page and come back to this room later.</p><button class="btn" data-act="pause" id="resumebtn">Resume</button></div></div>`;
}
function renderTop() {
  const c = cs(), r = S.room, T = viewT(), ts = TS(T), host = r.host === S.me.id;
  const vs = r.mode === 'versus';
  const ri = vs ? TS(rival(T)) : null;
  $('#top').innerHTML = `<div class="logo sm">Case Files</div>
    <div class="ctitle"><b>${esc(c.title)}</b><span>${esc(c.diff)} · Room ${esc(r.code)}${vs ? ' · Race' : ''}</span></div>
    <div class="stat"><span>Time</span><b id="clock">${fmt(ts.time)}</b></div>
    <div class="stat"><span>Score</span><b id="score">${ts.score}</b></div>
    <div class="progs">
      ${progRow(vs ? TEAMS[T].name : 'Progress', ts.prog, TEAMS[T].c, true)}
      ${vs ? progRow(TEAMS[rival(T)].name, ri.prog, TEAMS[rival(T)].c, false) : ''}
    </div>
    ${vs && !isSpec() ? `<div class="powers"><span>Power-ups <b>${ts.avail}</b></span>
      <button class="btn sm" data-act="power" data-k="freeze" ${ts.avail && canAct() ? '' : 'disabled'} title="Stop the other team from opening hints for 60 seconds">Freeze their hints</button>
      <button class="btn sm" data-act="power" data-k="steal" ${ts.avail && canAct() && stealable(T) ? '' : 'disabled'} title="Get one piece of evidence the other team has found and you haven't">Steal a clue</button></div>` : ''}
    ${isSpec() ? `<div class="seg watch">${(vs ? ['A', 'B'] : ['A']).map(t => `<button data-act="watch" data-t="${t}" class="${T === t ? 'on' : ''}">Watch ${vs ? TEAMS[t].name : 'the team'}</button>`).join('')}<button data-act="team" data-t="${T}">Join this team</button></div>` : ''}
    <div class="topbtns">${host ? `<button class="btn ghost sm" data-act="pause">${r.paused ? 'Resume' : 'Pause'}</button>` : ''}<button class="btn ghost sm" data-act="home">Leave</button></div>`;
  const pend = Object.fromEntries(cs().puzzles.map(p => [p.id, 1]));
  const openPz = c.puzzles.filter(p => !ts.done.has(p.id) && p.need.every(ts.have)).length;
  $('#tabs').innerHTML = TABS.map(([k, l]) => `<button data-act="tab" data-tab="${k}" class="${S.tab === k ? 'on' : ''}">${l}${k === 'evidence' ? ` <em>${ts.ev.size}/${c.evidence.length}</em>` : k === 'puzzles' && openPz ? ` <em class="hot">${openPz}</em>` : ''}</button>`).join('') + (isSpec() ? `<span class="specnote">Spectating</span>` : '');
  void pend;
  const ov = $('#pausedov'); ov.hidden = !r.paused; const rb = $('#resumebtn'); if (rb) rb.hidden = !host;
}
function progRow(label, v, col, mine) { return `<div class="prog ${mine ? 'mine' : ''}"><span>${esc(label)}</span><div class="bar"><i style="width:${v}%;background:${col}"></i></div><b>${v}%</b></div>`; }
function stealable(T) { const a = TS(T), b = TS(rival(T)); return cs().evidence.find(e => b.ev.has(e.id) && !a.ev.has(e.id)); }

function renderPane(parts) {
  const pane = $('#pane'); if (!pane) return;
  const t = S.tab;
  if (t === 'board' && pane.dataset.tab === 'board' && $('#board')) { renderBoard(); return; }
  pane.dataset.tab = t;
  keep(pane, () => {
    if (t === 'evidence') pane.innerHTML = evidenceHTML();
    else if (t === 'board') { pane.innerHTML = boardShell(); renderBoard(); }
    else if (t === 'talk') pane.innerHTML = talkHTML();
    else if (t === 'puzzles') pane.innerHTML = puzzlesHTML();
    else if (t === 'accuse') pane.innerHTML = accuseHTML();
  });
  void parts;
}

/* Evidence tab */
const TYPE_LABEL = { doc: 'Document', receipt: 'Receipt', news: 'Newspaper', plan: 'Floor plan', cctv: 'Video', table: 'Records', prints: 'Fingerprints', phone: 'Phone' };
function typeIcon(t) {
  const d = {
    doc: '<path d="M6 3h9l4 4v14H6z M15 3v4h4" /><path d="M9 11h7M9 14h7M9 17h5"/>',
    receipt: '<path d="M7 3h10v18l-2-1.5-1.5 1.5-1.5-1.5-1.5 1.5-1.5-1.5L7 21z"/><path d="M9.5 8h5M9.5 11h5M9.5 14h3"/>',
    news: '<path d="M4 5h13v14H6a2 2 0 0 1-2-2z M17 8h3v9a2 2 0 0 1-2 2"/><path d="M7 8h7M7 11h7M7 14h4"/>',
    plan: '<path d="M3 4h18v16H3z M3 11h8v9 M11 4v4 M15 11h6"/>',
    cctv: '<path d="M3 7l12-3 2 6-12 3z M10 12l1 4h-4 M15 9l5-1v4l-4 1"/>',
    table: '<path d="M3 5h18v14H3z M3 10h18 M3 14.5h18 M9 5v14"/>',
    prints: '<path d="M12 4c-4 0-7 3-7 7v3 M12 7c-2.5 0-4 2-4 4.5V16 M12 10c-1 0-1.5.8-1.5 2v6 M12 4c4 0 7 3 7 7 M16 11.5V15c0 2-.5 3.5-1.5 5 M13.5 12v4"/>',
    phone: '<path d="M8 2h8v20H8z M11 18h2"/>'
  }[t] || '';
  return `<svg viewBox="0 0 24 24" class="ico" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
}
const LOCK = '<svg viewBox="0 0 24 24" class="ico" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="11" width="14" height="10" rx="1.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
function sourceOf(e) {
  const c = cs(); if (!e.by) return '';
  const p = c.puzzles.find(x => x.id === e.by); if (p) return `Solve "${p.title}"`;
  for (const [sid, qs] of Object.entries(c.questions)) if (qs.some(q => q.id === e.by)) { const s = c.suspects.find(x => x.id === sid); return `Something ${s ? s.name.split(' ')[0] : 'a suspect'} could show you`; }
  return 'Keep investigating';
}
function evidenceHTML() {
  const c = cs(), ts = TS(viewT());
  const viewers = id => S.peers.filter(p => p.presence && p.presence.ev === id && p.presence.team === viewT() && !p.sameTab);
  return `<div class="brief paper"><h2>${esc(c.title)}</h2><p class="era">${esc(c.era)} · ${esc(c.setting)}</p>${paras(c.brief)}</div>
  <div class="evgrid">${c.evidence.map(e => {
    const ok = ts.ev.has(e.id), vw = viewers(e.id);
    return ok ? `<button class="evc t-${e.type}" data-act="ev" data-id="${e.id}"><span class="tab">${typeIcon(e.type)}${TYPE_LABEL[e.type]}</span><b>${esc(e.title)}</b>${vw.length ? `<span class="vw">${vw.slice(0, 4).map(p => `<i title="${esc(String(p.presence.name || ''))}">${face(AV[p.presence.av | 0])}</i>`).join('')}</span>` : ''}${pinnedBy(e.id) ? '<span class="pinned">On board</span>' : ''}</button>`
      : `<div class="evc locked"><span class="tab">${LOCK}Locked</span><b>${TYPE_LABEL[e.type]}</b><span class="src">${esc(sourceOf(e))}</span></div>`;
  }).join('')}</div>`;
}
const pinnedBy = ref => !!S.pins[viewT() + '~' + ref];

/* Evidence viewer */
function openEvidence(id) {
  const c = cs(), e = c.evidence.find(x => x.id === id); if (!e || !TS(viewT()).ev.has(id)) return;
  S.view = id; pres({ ev: id });
  const v = $('#viewer');
  v.innerHTML = `<div class="vbox" role="dialog" aria-modal="true" aria-label="${esc(e.title)}">
    <header><span class="tab">${typeIcon(e.type)}${TYPE_LABEL[e.type]}</span><h2>${esc(e.title)}</h2>
      <div class="vact"><button class="btn ghost sm" data-act="pin" data-ref="${e.id}" ${canAct() ? '' : 'disabled'}>${pinnedBy(e.id) ? 'Remove from board' : 'Pin to board'}</button><button class="btn ghost sm" data-act="ping" data-ref="${e.id}" ${isSpec() ? 'disabled' : ''}>Ping team</button><button class="btn sm" data-act="close-viewer" aria-label="Close">Close</button></div></header>
    <div class="vbody">${evHTML(e)}</div></div>`;
  v.hidden = false;
  if (e.type === 'cctv') mountCCTV($('.cctvhost', v), e.scene);
  $('[data-act="close-viewer"]', v).focus();
}
function closeViewer(silent) {
  const v = $('#viewer'); if (!v) return;
  if (cctvStop) { cctvStop(); cctvStop = null; }
  v.hidden = true; v.innerHTML = ''; S.view = null;
  if (!silent) pres({ ev: null });
}
function evHTML(e) {
  if (e.type === 'doc') return `<div class="paper doc ${e.style || ''}">${e.stamp ? `<div class="stamp">${esc(e.stamp)}</div>` : ''}<div class="dh">${(e.head || []).map(l => `<div>${esc(l)}</div>`).join('')}</div>${paras(e.body)}${e.sign ? `<div class="sign">${esc(e.sign)}</div>` : ''}</div>`;
  if (e.type === 'receipt') return `<div class="paper receipt"><div class="rh">${e.head.map(l => `<div>${esc(l)}</div>`).join('')}</div><div class="rm">${(e.meta || []).map(l => `<div>${esc(l)}</div>`).join('')}</div><table>${e.items.map(i => `<tr><td>${esc(i[0])}</td><td>${esc(i[1])}</td></tr>`).join('')}</table><div class="rt">${esc(e.total)}</div><div class="rf">${esc(e.foot)}</div></div>`;
  if (e.type === 'news') return `<div class="paper news"><div class="mast">${esc(e.paper)}</div><div class="ndate">${esc(e.date)}</div><div class="ncols"><article><h3>${esc(e.headline)}</h3><h4>${esc(e.sub)}</h4>${paras(e.body)}</article>${e.side ? `<aside><h5>${esc(e.side.headline)}</h5>${paras(e.side.body)}</aside>` : ''}</div></div>`;
  if (e.type === 'table') return `<div class="paper tbl"><div class="cap">${esc(e.caption)}</div><div class="scroll"><table><thead><tr>${e.cols.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${e.rows.map(r => `<tr>${r.map(x => `<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${e.note ? `<p class="tnote">${esc(e.note)}</p>` : ''}</div>`;
  if (e.type === 'phone') return `<div class="phone"><div class="ph-top"><b>${esc(e.contact)}</b><span>${esc(e.owner)}</span></div><div class="ph-msgs">${e.msgs.map(m => `<div class="bub ${m[1] === 'me' ? 'me' : ''}"><span>${esc(m[0])}</span>${esc(m[2])}</div>`).join('')}</div></div>`;
  if (e.type === 'plan') return `<div class="paper plan"><svg viewBox="0 0 100 64" class="plansvg" role="img" aria-label="${esc(e.title)}">${e.rooms.map(r => `<rect x="${r[0]}" y="${r[1]}" width="${r[2]}" height="${r[3]}" class="rm"/><text x="${r[0] + 1.5}" y="${r[1] + 4}" class="rl">${esc(r[4])}</text>`).join('')}${e.items.map(i => `<g class="${i[3] ? 'mk' : 'it'}"><circle cx="${i[0]}" cy="${i[1]}" r="1.3"/><text x="${i[0] + 2}" y="${i[1] + 1}">${esc(i[2])}</text></g>`).join('')}</svg>${e.note ? `<p class="tnote">${esc(e.note)}</p>` : ''}</div>`;
  if (e.type === 'prints') return `<div class="paper prints"><div class="found"><div class="fpcard big">${fprint(e.found.seed, e.found.type, { crop: true, rot: e.found.rot })}</div><p><b>Found print.</b> ${esc(e.found.label)}</p></div><div class="refs">${e.refs.map(r => `<figure class="fpcard">${fprint(r.seed, r.type)}<figcaption>${esc(r.name)}<span>right index</span></figcaption></figure>`).join('')}</div>${e.note ? `<p class="tnote">${esc(e.note)}</p>` : ''}</div>`;
  if (e.type === 'cctv') return `<div class="cctvhost"></div>`;
  return '';
}

/* CCTV / film player */
let cctvStop = null;
function clockAt(start, t) { const [h, m, s] = start.split(':').map(Number); const x = ((h * 3600 + m * 60 + s + Math.floor(t)) % 86400 + 86400) % 86400; return [Math.floor(x / 3600), Math.floor(x / 60) % 60, x % 60].map(n => String(n).padStart(2, '0')).join(':'); }
function posAt(p, t) {
  if (t < p[0][0] || t > p[p.length - 1][0]) return null;
  for (let i = 1; i < p.length; i++) if (t <= p[i][0]) { const a = p[i - 1], b = p[i], k = b[0] === a[0] ? 1 : (t - a[0]) / (b[0] - a[0]); return [a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]; }
  return [p[p.length - 1][1], p[p.length - 1][2]];
}
function shapeEl(el, clock) {
  const [k] = el;
  if (k === 'r') return `<rect x="${el[1]}" y="${el[2]}" width="${el[3]}" height="${el[4]}" fill="${el[5]}"/>`;
  if (k === 'c') return `<circle cx="${el[1]}" cy="${el[2]}" r="${el[3]}" fill="${el[4]}"/>`;
  if (k === 'l') return `<line x1="${el[1]}" y1="${el[2]}" x2="${el[3]}" y2="${el[4]}" stroke="${el[5]}" stroke-width="${el[6] || .5}"/>`;
  if (k === 't') return `<text x="${el[1]}" y="${el[2]}" font-size="${el[4]}" fill="${el[5]}" font-family="IBM Plex Sans, sans-serif">${esc(el[3])}</text>`;
  return '';
}
function figure(a, x, y, moving, t) {
  if (a.kind === 'van') return `<g transform="translate(${x.toFixed(1)},${y})"><rect x="-17" y="-23" width="34" height="19" rx="2" fill="${a.c}"/><rect x="9" y="-21" width="7" height="7" fill="#7f9493"/><circle cx="-10" cy="-3.5" r="3.4" fill="#111"/><circle cx="10" cy="-3.5" r="3.4" fill="#111"/>${a.text ? `<text x="-14" y="-12" font-size="3.2" fill="#7a5a2a" font-weight="700">${esc(a.text)}</text>` : ''}</g>`;
  if (a.kind === 'car') return `<g transform="translate(${x.toFixed(1)},${y})"><path d="M-16 -5v-7l5-6h14l6 6h7v7z" fill="${a.c}"/><rect x="-9" y="-16" width="9" height="5" fill="#6d7b80"/><circle cx="-10" cy="-3.5" r="3" fill="#111"/><circle cx="10" cy="-3.5" r="3" fill="#111"/></g>`;
  const H = 36 * (a.h || 1), w = a.w || 1, leg = H * .45, tor = H * .36, hr = H * .095;
  const sw = moving ? Math.sin(t * 1.6) * 2.4 : 0, hip = y - leg, sh = hip - tor, hy = sh - hr * 1.05;
  let s = `<g>`;
  s += `<line x1="${x - 1.2 * w}" y1="${hip}" x2="${x - 1.2 * w + sw}" y2="${y - 1}" stroke="${a.l || '#222'}" stroke-width="${2.3 * w}"/><line x1="${x + 1.2 * w}" y1="${hip}" x2="${x + 1.2 * w - sw}" y2="${y - 1}" stroke="${a.l || '#222'}" stroke-width="${2.3 * w}"/>`;
  s += `<rect x="${x - 2.4 * w + sw}" y="${y - 1.6}" width="${3 * w}" height="1.6" fill="${a.sh || '#111'}"/><rect x="${x - .6 * w - sw}" y="${y - 1.6}" width="${3 * w}" height="1.6" fill="${a.sh || '#111'}"/>`;
  const bot = a.dress ? y - leg * .35 : hip + 1.5;
  s += `<path d="M${x - 3.8 * w} ${sh} L${x + 3.8 * w} ${sh} L${x + (a.dress ? 5 : 3.2) * w} ${bot} L${x - (a.dress ? 5 : 3.2) * w} ${bot}z" fill="${a.c}"/>`;
  if (a.pin) for (let i = -2; i <= 2; i++) s += `<line x1="${x + i * 1.4 * w}" y1="${sh + .5}" x2="${x + i * 1.2 * w}" y2="${bot - .5}" stroke="#55556a" stroke-width=".25"/>`;
  s += `<line x1="${x - 3.6 * w}" y1="${sh + .8}" x2="${x - 4.4 * w - sw * .4}" y2="${hip + 1}" stroke="${a.c}" stroke-width="${1.8 * w}"/><line x1="${x + 3.6 * w}" y1="${sh + .8}" x2="${x + 4.4 * w + sw * .4}" y2="${hip + 1}" stroke="${a.c}" stroke-width="${1.8 * w}"/>`;
  if (a.hood) s += `<circle cx="${x}" cy="${hy}" r="${hr * 1.3}" fill="${a.c}"/><ellipse cx="${x + hr * .25}" cy="${hy + hr * .15}" rx="${hr * .6}" ry="${hr * .75}" fill="#2a2724"/>`;
  else { s += `<circle cx="${x}" cy="${hy}" r="${hr}" fill="${a.skin || '#c9a27e'}"/>`; if (a.hair) s += `<path d="M${x - hr} ${hy} a${hr} ${hr} 0 0 1 ${hr * 2} 0z" fill="${a.hair}"/>`; }
  if (a.hat === 'cap') s += `<path d="M${x - hr} ${hy - hr * .2} a${hr} ${hr} 0 0 1 ${hr * 2} 0z" fill="${a.hatc}"/><rect x="${x}" y="${hy - hr * .35}" width="${hr * 1.6}" height="${hr * .3}" fill="${a.hatc}"/>`;
  if (a.hat === 'fedora') s += `<rect x="${x - hr * 1.7}" y="${hy - hr * .7}" width="${hr * 3.4}" height="${hr * .35}" fill="${a.hatc}"/><rect x="${x - hr * .9}" y="${hy - hr * 1.6}" width="${hr * 1.8}" height="${hr * 1}" fill="${a.hatc}"/>`;
  if (a.bag) { const bs = a.bagS || 1; s += `<rect x="${x + 3.6 * w}" y="${hip - 1}" width="${4.6 * bs}" height="${5.6 * bs}" rx=".6" fill="${a.bag}"/>`; if (a.stripe) s += `<rect x="${x + 3.6 * w}" y="${hip - 1 + 2.4 * bs}" width="${4.6 * bs}" height=".9" fill="#f2f2f2"/>`; }
  if (a.tray) s += `<rect x="${x + 3.5 * w}" y="${sh + 2}" width="6" height=".8" fill="#bbb"/><rect x="${x + 5}" y="${sh}" width="1.4" height="2" fill="#c9a24a"/>`;
  if (a.glass) s += `<rect x="${x + 4.4 * w}" y="${hip - 1.8}" width="1.4" height="2" fill="#c9a24a" stroke="#eee" stroke-width=".2"/>`;
  return s + '</g>';
}
function mountCCTV(host, sc) {
  let t = 0, playing = false, speed = 60, last = 0, raf = 0;
  const reel = sc.style === 'reel';
  host.innerHTML = `<div class="cctv ${reel ? 'reel' : ''}"><svg viewBox="0 0 160 90" class="cv" role="img" aria-label="${esc(sc.cam)}"></svg>
    <div class="osd tl">${esc(sc.cam)}</div>${reel ? '' : '<div class="osd tr"><i class="rec"></i>REC</div>'}<div class="osd bl" data-clock></div><div class="scan"></div></div>
    <div class="cctl"><button class="btn sm" data-p>Play</button><input type="range" min="0" max="${sc.dur}" step="1" value="0" aria-label="Scrub through the footage" data-s>
    <div class="seg spd">${[[15, '¼×'], [60, '1×'], [240, '4×']].map(([v, l]) => `<button data-v="${v}" class="${v === speed ? 'on' : ''}">${l}</button>`).join('')}</div></div>
    <div class="marks"><span>Motion detected at</span>${sc.marks.slice().sort((a, b) => a - b).map(m => `<button class="btn ghost sm" data-t="${m}">${clockAt(sc.start, m).slice(0, 5)}</button>`).join('')}<button class="btn ghost sm" data-step="-1" aria-label="Back one second">−1 s</button><button class="btn ghost sm" data-step="1" aria-label="Forward one second">+1 s</button></div>
    <p class="small">${esc(sc.note)} One second of playback at 1× is one minute of footage.</p>`;
  const svg = $('svg', host), clk = $('[data-clock]', host), rng_ = $('[data-s]', host), pb = $('[data-p]', host);
  const bg = sc.bg.map(el => shapeEl(el)).join(''), fg = (sc.fg || []).map(el => shapeEl(el)).join('');
  let frame = 0;
  const draw = () => {
    frame++;
    let s = bg;
    if (sc.clock) { const [cx, cy, r] = sc.clock; const ct = clockAt(sc.start, t).split(':').map(Number); const ma = (ct[1] + ct[2] / 60) / 60 * 6.283, ha = ((ct[0] % 12) + ct[1] / 60) / 12 * 6.283; s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#e8dcc0" stroke="#2a201b" stroke-width=".8"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => `<circle cx="${cx + Math.sin(i / 12 * 6.283) * r * .82}" cy="${cy - Math.cos(i / 12 * 6.283) * r * .82}" r=".35" fill="#2a201b"/>`).join('')}<line x1="${cx}" y1="${cy}" x2="${cx + Math.sin(ha) * r * .5}" y2="${cy - Math.cos(ha) * r * .5}" stroke="#2a201b" stroke-width=".9"/><line x1="${cx}" y1="${cy}" x2="${cx + Math.sin(ma) * r * .8}" y2="${cy - Math.cos(ma) * r * .8}" stroke="#2a201b" stroke-width=".5"/>`; }
    for (const a of sc.actors) { const p = posAt(a.p, t); if (!p) continue; const q = posAt(a.p, t - 1) || p; s += figure(a, p[0], p[1], Math.abs(q[0] - p[0]) > .05, t); }
    s += fg;
    if (sc.rain) for (let i = 0; i < 46; i++) { const x = (i * 37.3 + frame * 1.7) % 175 - 10, y = (i * 53.7 + frame * 3.1) % 95 - 5; s += `<line x1="${x}" y1="${y}" x2="${x - 1.2}" y2="${y + 4}" stroke="#a9b6bf" stroke-width=".25" opacity=".5"/>`; }
    svg.innerHTML = s;
    clk.textContent = reel ? 'Wall clock ' + clockAt(sc.start, t).slice(0, 5) : sc.date + '  ' + clockAt(sc.start, t);
    rng_.value = Math.floor(t);
  };
  const loop = ts => { if (!playing) return; const dt = last ? (ts - last) / 1000 : 0; last = ts; t = Math.min(sc.dur, t + dt * speed); if (t >= sc.dur) { playing = false; pb.textContent = 'Play'; } draw(); raf = requestAnimationFrame(loop); };
  const setPlay = on => { playing = on; pb.textContent = on ? 'Pause' : 'Play'; last = 0; cancelAnimationFrame(raf); if (on) { if (t >= sc.dur) t = 0; raf = requestAnimationFrame(loop); } };
  pb.onclick = () => setPlay(!playing);
  rng_.oninput = () => { t = +rng_.value; draw(); };
  $$('.spd button', host).forEach(b => b.onclick = () => { speed = +b.dataset.v; $$('.spd button', host).forEach(x => x.classList.toggle('on', x === b)); });
  $$('[data-t]', host).forEach(b => b.onclick = () => { t = Math.max(0, +b.dataset.t - 20); setPlay(false); draw(); });
  $$('[data-step]', host).forEach(b => b.onclick = () => { setPlay(false); t = Math.max(0, Math.min(sc.dur, t + +b.dataset.step)); draw(); });
  const idle = setInterval(() => { if (!playing && sc.rain) draw(); }, 120);
  draw();
  cctvStop = () => { playing = false; cancelAnimationFrame(raf); clearInterval(idle); };
}

/* Board */
function boardShell() {
  return `<div class="bwrap"><div class="btools"><button class="btn sm ${S.strMode ? 'on' : ''}" data-act="str-mode" id="strbtn" ${canAct() ? '' : 'disabled'}>${S.strMode ? 'Done with string' : 'Red string'}</button><span class="small" id="bhint"></span></div>
  <div class="board" id="board"><svg class="strings" id="strings" viewBox="0 0 100 100" preserveAspectRatio="none"></svg><div id="pins"></div><div id="cursors"></div></div>
  <div class="tray"><h4>Add to the board</h4><div id="tray"></div></div></div>`;
}
function boardPins() { const T = viewT(); return Object.values(S.pins).filter(p => p.team === T); }
function pinRef(p) { return String(p.ref); }
function renderBoard() {
  const T = viewT(), c = cs(), ts = TS(T);
  const pins = boardPins().filter(p => ts.ev.has(pinRef(p)) || pinRef(p).startsWith('s:'));
  $('#bhint').textContent = S.strMode ? (S.strA ? `Now click a second item to tie it to "${evTitle(S.strA)}". Click a string's two ends again to remove it.` : 'Click two items to tie them together with red string.') : 'Drag items around. Your team sees every move live. Double-click an item to open it.';
  $('#strbtn').className = 'btn sm ' + (S.strMode ? 'on' : ''); $('#strbtn').textContent = S.strMode ? 'Done with string' : 'Red string';
  $('#pins').innerHTML = pins.map(p => { const ref = pinRef(p), sus = ref.startsWith('s:') && c.suspects.find(s => 's:' + s.id === ref), e = !sus && c.evidence.find(x => x.id === ref);
    if (!sus && !e) return '';
    return `<div class="pin ${sus ? 'sus' : 't-' + e.type} ${S.strA === ref ? 'sel' : ''}" data-ref="${esc(ref)}" style="left:${+p.x}%;top:${+p.y}%"><i class="tack"></i>${sus ? face(sus.look, '#cfc6b4') : `<span class="pt">${typeIcon(e.type)}</span>`}<b>${esc(sus ? sus.name : e.title)}</b>${canAct() ? `<button class="x" data-act="unpin" data-ref="${esc(ref)}" aria-label="Remove from board">×</button>` : ''}</div>`; }).join('');
  drawStrings();
  const pinned = new Set(pins.map(pinRef));
  const items = c.suspects.map(s => ['s:' + s.id, s.name, 'Suspect']).concat(c.evidence.filter(e => ts.ev.has(e.id)).map(e => [e.id, e.title, TYPE_LABEL[e.type]])).filter(i => !pinned.has(i[0]));
  $('#tray').innerHTML = items.length ? items.map(i => `<button class="trayi" data-act="pin" data-ref="${esc(i[0])}" ${canAct() ? '' : 'disabled'}><span>${esc(i[2])}</span>${esc(i[1])}</button>`).join('') : '<p class="small">Everything you have is on the board.</p>';
  renderCursors();
}
function pinPos(ref) { const el = $(`.pin[data-ref="${CSS.escape(ref)}"]`); if (el) return [parseFloat(el.style.left), parseFloat(el.style.top)]; return null; }
function drawStrings() {
  const svg = $('#strings'); if (!svg) return; const T = viewT();
  svg.innerHTML = Object.values(S.strings).filter(s => s.team === T).map(s => { const a = pinPos(String(s.a)), b = pinPos(String(s.b)); if (!a || !b) return ''; return `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" vector-effect="non-scaling-stroke"/>`; }).join('');
}
function moveTransient(ref, x, y) { const el = $(`.pin[data-ref="${CSS.escape(ref)}"]`); if (!el || (S.drag && S.drag.ref === ref)) return; el.style.left = x + '%'; el.style.top = y + '%'; drawStrings(); }
function renderCursors() {
  const el = $('#cursors'); if (!el) return; const T = viewT();
  el.innerHTML = S.peers.filter(p => !p.sameTab && p.presence && p.presence.team === T && p.presence.tab === 'board' && typeof p.presence.bx === 'number').map(p => `<div class="cur" style="left:${Math.max(0, Math.min(100, p.presence.bx))}%;top:${Math.max(0, Math.min(100, p.presence.by))}%"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M1 1l9 4-4 1.5L4.5 11z" fill="${TEAMS[T].c}" stroke="#111" stroke-width=".6"/></svg><span>${esc(String(p.presence.name || '').slice(0, 20))}</span></div>`).join('');
}
function togglePin(ref) {
  if (!canAct()) return;
  const T = viewT(), id = T + '~' + ref, path = `rooms/${S.code}/pins/${id}`;
  if (S.pins[id]) { const n = Object.assign({}, S.pins); delete n[id]; S.pins = n; put(path, null);
    for (const s of Object.values(S.strings)) if (s.team === T && (s.a === ref || s.b === ref)) { const ns = Object.assign({}, S.strings); delete ns[s.id]; S.strings = ns; put(`rooms/${S.code}/strings/${s.id}`, null); }
  } else {
    const r = rng([...ref].reduce((a, ch) => a * 31 + ch.charCodeAt(0), 7));
    const d = { team: T, ref, x: 12 + r() * 76, y: 20 + r() * 62 };
    S.pins = Object.assign({}, S.pins, { [id]: Object.assign({ id }, d) }); put(path, d);
  }
  queue();
}
function toggleString(a, b) {
  const T = viewT(), [x, y] = [a, b].sort(), id = `${T}~${x}~${y}`, path = `rooms/${S.code}/strings/${id}`;
  if (S.strings[id]) { const n = Object.assign({}, S.strings); delete n[id]; S.strings = n; put(path, null); }
  else { const d = { team: T, a: x, b: y }; S.strings = Object.assign({}, S.strings, { [id]: Object.assign({ id }, d) }); put(path, d); }
  drawStrings();
}
document.addEventListener('pointerdown', e => {
  const pin = e.target.closest && e.target.closest('.pin'); if (!pin || e.target.closest('.x')) return;
  const ref = pin.dataset.ref;
  if (S.strMode) { if (!canAct()) return; if (!S.strA) { S.strA = ref; } else if (S.strA !== ref) { toggleString(S.strA, ref); S.strA = null; } else S.strA = null; renderBoard(); return; }
  if (!canAct()) return;
  const board = $('#board'); const rect = board.getBoundingClientRect();
  S.drag = { ref, el: pin, rect, moved: false, sx: e.clientX, sy: e.clientY };
  pin.setPointerCapture(e.pointerId); pin.classList.add('drag');
});
document.addEventListener('pointermove', e => {
  const board = $('#board');
  if (board && S.tab === 'board') { const r = board.getBoundingClientRect(); if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) { if (nroom) nroom.presence({ bx: +((e.clientX - r.left) / r.width * 100).toFixed(1), by: +((e.clientY - r.top) / r.height * 100).toFixed(1) }).catch(() => {}); } }
  const d = S.drag; if (!d) return;
  if (Math.abs(e.clientX - d.sx) + Math.abs(e.clientY - d.sy) > 3) d.moved = true;
  const x = Math.max(3, Math.min(97, (e.clientX - d.rect.left) / d.rect.width * 100)), y = Math.max(4, Math.min(96, (e.clientY - d.rect.top) / d.rect.height * 100));
  d.el.style.left = x + '%'; d.el.style.top = y + '%'; d.x = x; d.y = y; drawStrings(); emitDrag(d.ref, x, y);
});
const endDrag = () => {
  const d = S.drag; if (!d) return; S.drag = null; d.el.classList.remove('drag');
  if (d.moved && d.x != null) { const T = viewT(), id = T + '~' + d.ref, v = { team: T, ref: d.ref, x: +d.x.toFixed(2), y: +d.y.toFixed(2) }; S.pins = Object.assign({}, S.pins, { [id]: Object.assign({ id }, v) }); put(`rooms/${S.code}/pins/${id}`, v); if (nroom) nroom.emit('drag', v).catch(() => {}); }
  queue();
};
document.addEventListener('pointerup', endDrag); document.addEventListener('pointercancel', endDrag);
document.addEventListener('dblclick', e => { const pin = e.target.closest && e.target.closest('.pin'); if (!pin) return; const ref = pin.dataset.ref; if (ref.startsWith('s:')) { S.tab = 'talk'; S.suspect = ref.slice(2); pres({ tab: 'talk' }); queue(); } else openEvidence(ref); });

/* Interrogation */
function talkHTML() {
  const c = cs(), ts = TS(viewT());
  if (!S.suspect) S.suspect = c.suspects[0].id;
  const s = c.suspects.find(x => x.id === S.suspect) || c.suspects[0];
  const qs = c.questions[s.id] || [];
  const asked = qs.filter(q => ts.done.has(q.id)), open = qs.filter(q => !ts.done.has(q.id) && (q.need || []).every(ts.have)), locked = qs.filter(q => !ts.done.has(q.id) && !(q.need || []).every(ts.have));
  const askedBy = id => { const f = ts.fs.find(x => x.k === 'ask' && x.ref === id); return f ? pName(f.by) : ''; };
  return `<div class="talk"><div class="suslist">${c.suspects.map(x => { const q = c.questions[x.id] || []; const n = q.filter(y => !ts.done.has(y.id) && (y.need || []).every(ts.have)).length; return `<button class="sus ${x.id === s.id ? 'on' : ''}" data-act="suspect" data-id="${x.id}">${face(x.look, '#cfc6b4')}<span><b>${esc(x.name)}</b><em>${esc(x.role)}</em></span>${n ? `<i class="badge">${n}</i>` : ''}</button>`; }).join('')}</div>
  <div class="room">
    <div class="susbig">${face(s.look, '#cfc6b4')}<div><h2>${esc(s.name)}</h2><p class="era">${s.age} · ${esc(s.role)}</p><p>${esc(s.desc)}</p><button class="btn ghost sm" data-act="${pinnedBy('s:' + s.id) ? 'pin' : 'pin'}" data-ref="s:${s.id}" ${canAct() ? '' : 'disabled'}>${pinnedBy('s:' + s.id) ? 'Remove from board' : 'Pin to board'}</button> <button class="btn ghost sm" data-act="ping" data-ref="s:${s.id}" ${isSpec() ? 'disabled' : ''}>Ping team</button></div></div>
    <div class="transcript">${asked.length ? asked.map(q => `<div class="qa"><div class="q">${esc(q.q)}<span>asked by ${esc(askedBy(q.id))}</span></div><div class="a">${esc(q.a)}</div>${unlockNote(q.id)}</div>`).join('') : '<p class="small">No questions asked yet. Pick one below.</p>'}</div>
    <div class="asks">${open.map(q => `<button class="btn ask" data-act="ask" data-q="${q.id}" ${canAct() ? '' : 'disabled'}>${esc(q.q)}</button>`).join('')}
    ${locked.length ? `<p class="small locknote">${LOCK} ${locked.length} more question${locked.length > 1 ? 's' : ''} will open when you find the right evidence.</p>` : ''}</div>
  </div></div>`;
}
function unlockNote(id) { const c = cs(); const es = c.evidence.filter(e => e.by === id); return es.length ? `<div class="gave">New evidence: ${es.map(e => `<button class="lnk" data-act="ev" data-id="${e.id}">${esc(e.title)}</button>`).join(', ')}</div>` : ''; }
function ask(qid) {
  if (!canAct()) return; const T = viewT();
  addFact(`${T}~ask~${qid}`, { k: 'ask', ref: qid });
  const c = cs(); const es = c.evidence.filter(e => e.by === qid);
  if (es.length) toast(`New evidence: ${es.map(e => e.title).join(', ')}`);
}

/* Puzzles */
function puzzlesHTML() {
  const c = cs(), T = viewT(), ts = TS(T), t = now();
  const vis = c.puzzles.filter(p => ts.done.has(p.id) || p.need.every(ts.have)), hidden = c.puzzles.length - vis.length;
  const frozen = ts.frozenUntil > t;
  return `<div class="pzs">${vis.map(p => {
    const solved = ts.done.has(p.id), ht = ts.hints[p.id] || 0, cool = (ts.misses[p.id] || 0) + MISS_WAIT - t;
    const solvedBy = solved ? pName((ts.fs.find(f => f.k === 'solve' && f.ref === p.id) || {}).by) : '';
    return `<article class="pz paper ${solved ? 'solved' : ''}" id="pz-${p.id}"><header><h3>${esc(p.title)}</h3>${solved ? `<span class="okmark">Solved by ${esc(solvedBy)}</span>` : ''}</header>
      <p>${esc(p.prompt)}</p>
      ${solved ? `<p class="ans">Answer: <b>${esc(p.ans[0])}</b></p>${pzUnlocks(p)}` : `
      ${cool > 0 ? `<p class="warn">Wrong answer. Try again in <b data-cool="${(ts.misses[p.id] || 0) + MISS_WAIT}">${Math.ceil(cool / 1000)}</b> s.</p>` : ''}
      ${p.kind === 'choice' ? `<div class="opts">${p.opts.map(o => `<button class="btn ghost opt" data-act="choice" data-p="${p.id}" data-v="${esc(o)}" ${canAct() && cool <= 0 ? '' : 'disabled'}>${esc(o)}</button>`).join('')}</div>`
        : `<form class="row" data-form="solve" data-p="${p.id}"><input name="a" class="${p.kind === 'code' ? 'codeinput' : ''}" ${p.kind === 'code' ? `inputmode="numeric" maxlength="${p.len}" placeholder="${'•'.repeat(p.len)}"` : 'placeholder="Your answer"'} autocomplete="off" data-keep="pz-${p.id}" aria-label="Answer" ${canAct() && cool <= 0 ? '' : 'disabled'}><button class="btn" type="submit" ${canAct() && cool <= 0 ? '' : 'disabled'}>Try</button></form>`}
      <div class="hints">${p.hints.map((h, i) => i < ht ? `<div class="hint"><span>Hint ${i + 1}</span>${esc(h)}</div>` : i === ht ? `<button class="btn ghost sm" data-act="hint" data-p="${p.id}" data-tier="${i + 1}" ${canAct() && !frozen ? '' : 'disabled'}>Open hint ${i + 1} (−${HINT_COST[i]} points)</button>${frozen ? ` <span class="warn sm">Hints frozen by ${TEAMS[rival(T)].name}: <b data-cool="${ts.frozenUntil}">${Math.ceil((ts.frozenUntil - t) / 1000)}</b> s</span>` : ''}` : '').join('')}</div>`}
    </article>`; }).join('')}
    ${hidden ? `<div class="pz sealed">${LOCK}<p>${hidden} more puzzle${hidden > 1 ? 's' : ''} sealed. Find more evidence to open ${hidden > 1 ? 'them' : 'it'}.</p></div>` : ''}</div>`;
}
function pzUnlocks(p) { const c = cs(); const es = c.evidence.filter(e => e.by === p.id); return es.length ? `<div class="gave">Unlocked: ${es.map(e => `<button class="lnk" data-act="ev" data-id="${e.id}">${esc(e.title)}</button>`).join(', ')}</div>` : ''; }
function tryAnswer(pid, val) {
  if (!canAct()) return; const c = cs(), p = c.puzzles.find(x => x.id === pid), T = viewT(), ts = TS(T);
  if (!p || ts.done.has(pid)) return;
  if ((ts.misses[pid] || 0) + MISS_WAIT > now()) return;
  if (!String(val).trim()) return;
  if (p.ans.some(a => norm(a) === norm(val))) {
    addFact(`${T}~solve~${pid}`, { k: 'solve', ref: pid });
    const es = c.evidence.filter(e => e.by === pid);
    toast(`Solved! ${p.msg ? p.msg + ' ' : ''}${es.length ? 'New evidence: ' + es.map(e => e.title).join(', ') : ''}`);
  } else {
    addFact(`${T}~miss~${pid}~${now().toString(36)}${rid(3)}`, { k: 'miss', ref: pid, guess: String(val).slice(0, 40) });
    const el = $('#pz-' + pid); if (el) { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }
    toast(`Not quite. −${MISS_COST} points, and this puzzle waits 30 seconds.`);
  }
}
function openHint(pid, tier) {
  if (!canAct()) return; const T = viewT(), ts = TS(T);
  if (ts.frozenUntil > now()) return toast('Your hints are frozen right now.');
  if ((ts.hints[pid] || 0) + 1 !== tier) return;
  addFact(`${T}~hint~${pid}~${tier}`, { k: 'hint', ref: pid, tier });
}

/* Accuse */
function accuseHTML() {
  const c = cs(), T = viewT(), ts = TS(T), sol = c.solution, t = now();
  const w = winner();
  if (ts.win) return `<div class="paper accuse done"><h2>Case closed</h2><p>Your team named the culprit. Final score: <b>${ts.score}</b>.</p><button class="btn" data-act="show-end">See the full solution</button></div>`;
  if (w) return `<div class="paper accuse done"><h2>${TEAMS[w.team].name} cracked it first</h2><p>The race is over, but you can still look through the evidence.</p><button class="btn" data-act="show-end">See the solution</button></div>`;
  const round = ts.wrong, members = playersOf(T), need = Math.floor(members.length / 2) + 1;
  const mine = S.votes[T + '~' + S.me.id];
  const mv = mine && mine.round === round ? mine : {};
  const locked = ts.lockedUntil > t;
  const sel = (name, label, opts, v) => `<label>${label}<select name="${name}" data-keep="vote-${name}-${round}" ${canAct() && !locked ? '' : 'disabled'}><option value="">Choose…</option>${opts.map(o => `<option value="${esc(o[0])}" ${o[0] === v ? 'selected' : ''}>${esc(o[1])}</option>`).join('')}</select></label>`;
  const votes = members.map(m => { const v = S.votes[T + '~' + m.id]; const cur = v && v.round === round; return { m, v: cur ? v : null }; });
  const key = v => v ? [v.c, v.m, v.w, v.e].join('|') : '';
  const myKey = key(mv.c ? mv : null);
  return `<div class="paper accuse"><h2>Make your accusation</h2>
    <p>Everyone on the team votes. The accusation is made when <b>${need} of ${members.length}</b> detective${members.length > 1 ? 's' : ''} vote for exactly the same answer. A wrong accusation costs ${WRONG_COST} points and locks your team out for 2 minutes.</p>
    ${locked ? `<p class="warn">Wrong accusation. You can try again in <b data-cool="${ts.lockedUntil}">${Math.ceil((ts.lockedUntil - t) / 1000)}</b> s.</p>` : ''}
    <form data-form="vote" class="vote">
      ${sel('c', 'Who did it?', c.suspects.map(s => [s.id, s.name]), mv.c)}
      ${sel('m', 'Why?', sol.motives.map(m => [m.id, m.t]), mv.m)}
      ${sel('w', 'How?', sol.methods.map(m => [m.id, m.t]), mv.w)}
      ${sel('e', 'Your strongest evidence', c.evidence.filter(e => ts.ev.has(e.id)).map(e => [e.id, e.title]), mv.e)}
      <button class="btn big" type="submit" ${canAct() && !locked ? '' : 'disabled'}>${mv.c ? 'Change my vote' : 'Cast my vote'}</button>
    </form>
    <h3>Team votes</h3><ul class="votes">${votes.map(({ m, v }) => `<li>${face(AV[m.av | 0])}<span>${esc(m.name)}${m.id === S.me.id ? ' (you)' : ''}</span><em>${!v ? 'Not voted yet' : m.id === S.me.id ? 'Voted' : myKey && key(v) === myKey ? 'Agrees with you' : myKey ? 'Different answer' : 'Voted'}</em></li>`).join('')}</ul>
    ${ts.wrong ? `<p class="small">Wrong accusations so far: ${ts.wrong}.</p>` : ''}</div>`;
}
function castVote(fd) {
  if (!canAct()) return; const T = viewT(), ts = TS(T);
  if (ts.lockedUntil > now()) return;
  const v = { team: T, pid: S.me.id, round: ts.wrong, c: fd.get('c'), m: fd.get('m'), w: fd.get('w'), e: fd.get('e'), at: now() };
  if (!v.c || !v.m || !v.w || !v.e) return toast('Fill in all four answers first.');
  const id = T + '~' + S.me.id;
  S.votes = Object.assign({}, S.votes, { [id]: Object.assign({ id }, v) });
  put(`rooms/${S.code}/votes/${id}`, v);
  toast('Vote cast.');
  checkVotes(); queue();
}
function checkVotes() {
  if (!S.room || S.room.status !== 'playing' || winner()) return;
  const c = cs(); if (!c) return;
  const teams = S.room.mode === 'versus' ? ['A', 'B'] : ['A'];
  for (const T of teams) {
    if (isSpec() || myTeam() !== T) continue;
    const ts = TS(T); if (ts.win) continue;
    const members = playersOf(T); if (!members.length) continue;
    const need = Math.floor(members.length / 2) + 1, round = ts.wrong;
    const groups = {};
    for (const m of members) { const v = S.votes[T + '~' + m.id]; if (!v || v.round !== round) continue; const k = [v.c, v.m, v.w, v.e].join('|'); (groups[k] = groups[k] || []).push(v); }
    for (const [k, g] of Object.entries(groups)) {
      if (g.length < need) continue;
      const [cu, mo, me, ev] = k.split('|'), sol = c.solution, at = Math.max(...g.map(v => v.at || 0));
      const ok = cu === sol.culprit && mo === sol.motive && me === sol.method && sol.evidence.includes(ev);
      if (ok) addFact(`${T}~win~0`, { k: 'win', ref: 'win', at, by: g[0].pid, team: T });
      else addFact(`${T}~wrong~${round}`, { k: 'wrong', ref: String(round), at, by: g[0].pid, team: T, guess: k });
      break;
    }
  }
}

/* Power-ups */
function usePower(kind) {
  if (!canAct()) return; const T = viewT(), ts = TS(T); if (!ts.avail) return;
  if (kind === 'steal') { const e = stealable(T); if (!e) return toast('The other team has nothing you are missing.'); addFact(`${T}~power~${now().toString(36)}${rid(3)}`, { k: 'power', ref: 'steal' }); addFact(`${T}~steal~${e.id}`, { k: 'steal', ref: e.id }); toast(`Stolen: ${e.title}`); }
  else { addFact(`${T}~power~${now().toString(36)}${rid(3)}`, { k: 'power', ref: 'freeze' }); toast(`${TEAMS[rival(T)].name} can't open hints for 60 seconds.`); }
}

/* Sidebar */
const TAB_LABEL = Object.fromEntries(TABS);
function renderSide(parts) {
  presSig = ''; renderPresence();
  const T = viewT(), c = cs();
  const feed = feedItems(T).slice(-30).reverse();
  $('#feed').innerHTML = feed.length ? feed.map(f => `<li class="${f.cls || ''}"><time>${fmt(f.rel)}</time>${esc(f.text)}</li>`).join('') : '<li class="small">Nothing yet. Open the evidence to begin.</li>';
  const msgs = S.msgs.filter(m => isSpec() ? true : m.team === myTeam());
  const chat = $('#chat'); const atBottom = chat.scrollHeight - chat.scrollTop - chat.clientHeight < 30;
  chat.innerHTML = msgs.length ? msgs.map(m => `<li class="${m.by === S.me.id ? 'mine' : ''}">${face(AV[m.av | 0])}<div><b>${esc(String(m.name || '').slice(0, 20))}${isSpec() ? ` · ${TEAMS[m.team] ? TEAMS[m.team].name : ''}` : ''}</b>${esc(String(m.text || '').slice(0, 300))}</div></li>`).join('') : '<li class="small">No messages yet.</li>';
  if (atBottom || parts.has('msgs')) chat.scrollTop = chat.scrollHeight;
  const nt = $('#notes'), n = S.notes[T];
  if (nt && document.activeElement !== nt && !noteDirty) nt.value = n ? String(n.text || '') : '';
  nt.disabled = isSpec() || readOnly;
  $('#notesby').textContent = n && n.by ? `Last edited by ${pName(n.by)}` : '';
  void c;
}
let presSig = '';
function renderPresence() {
  const sig = S.screen + '|' + viewT() + '|' + S.peers.map(p => p.presence ? [p.presence.pid, p.presence.team, p.presence.tab, p.presence.ev].join(',') : '').sort().join(';') + '|' + Object.keys(S.players).length;
  if (S.tab === 'board') renderCursors();
  if (sig === presSig) return;
  presSig = sig;
  const el = $('#team'); if (el && S.room && S.screen === 'game') {
    const T = viewT(), vs = S.room.mode === 'versus';
    const mem_ = playersOf(T);
    el.innerHTML = `<h4><i style="background:${TEAMS[T].c}"></i>${vs ? TEAMS[T].name : 'Your team'}</h4><ul class="members">${mem_.map(p => { const pr = S.peers.find(x => x.presence && x.presence.pid === p.id); const here = pr || p.id === S.me.id; const where = pr ? (pr.presence.ev ? 'Reading: ' + evTitle(String(pr.presence.ev)) : TAB_LABEL[pr.presence.tab] || '') : (p.id === S.me.id ? 'You' : 'Away'); return `<li class="${here ? '' : 'off'}">${face(AV[p.av | 0])}<span><b>${esc(p.name)}${p.id === S.me.id ? ' (you)' : ''}</b><em>${esc(where)}</em></span></li>`; }).join('')}</ul>${(() => { const sp = playersOf('S'); return sp.length ? `<p class="small">${sp.length} watching</p>` : ''; })()}`;
  }
  if (S.screen === 'lobby') queue();
  if (S.tab === 'evidence' && S.screen === 'game' && !S.drag) { const pane = $('#pane'); if (pane && pane.dataset.tab === 'evidence') keep(pane, () => { pane.innerHTML = evidenceHTML(); }); }
}
function feedItems(T) {
  const c = cs(), out = [], start = S.room.startedAt || 0, vs = S.room.mode === 'versus';
  const rel = at => Math.max(0, (at || 0) - start);
  for (const f of S.facts) {
    if (f.team === T) {
      const who = pName(f.by);
      if (f.k === 'solve') { const p = c.puzzles.find(x => x.id === f.ref); out.push({ rel: rel(f.at), text: `${who} solved "${p ? p.title : ''}"`, cls: 'good' }); }
      else if (f.k === 'miss') { const p = c.puzzles.find(x => x.id === f.ref); out.push({ rel: rel(f.at), text: `${who} tried "${String(f.guess || '').slice(0, 24)}" on "${p ? p.title : ''}"`, cls: 'bad' }); }
      else if (f.k === 'ask') { let q = null, s = null; for (const [sid, qs] of Object.entries(c.questions)) { const x = qs.find(y => y.id === f.ref); if (x) { q = x; s = c.suspects.find(z => z.id === sid); } } out.push({ rel: rel(f.at), text: `${who} questioned ${s ? s.name.split(' ')[0] : ''}: "${q ? q.q : ''}"` }); }
      else if (f.k === 'hint') { const p = c.puzzles.find(x => x.id === f.ref); out.push({ rel: rel(f.at), text: `${who} opened hint ${f.tier} on "${p ? p.title : ''}"`, cls: 'bad' }); }
      else if (f.k === 'wrong') out.push({ rel: rel(f.at), text: 'Wrong accusation', cls: 'bad' });
      else if (f.k === 'win') out.push({ rel: rel(f.at), text: 'Case solved!', cls: 'good' });
      else if (f.k === 'power') out.push({ rel: rel(f.at), text: `${who} used a power-up: ${f.ref === 'freeze' ? 'froze their hints' : 'stole a clue'}`, cls: 'good' });
    } else if (vs && f.team === rival(T)) {
      const n = TEAMS[f.team].name;
      if (f.k === 'solve') out.push({ rel: rel(f.at), text: `${n} solved a puzzle`, cls: 'rival' });
      else if (f.k === 'power') out.push({ rel: rel(f.at), text: f.ref === 'freeze' ? `${n} froze your hints` : `${n} stole a clue from you`, cls: 'rival' });
      else if (f.k === 'wrong') out.push({ rel: rel(f.at), text: `${n} made a wrong accusation`, cls: 'rival' });
      else if (f.k === 'win') out.push({ rel: rel(f.at), text: `${n} solved the case`, cls: 'rival' });
    }
  }
  return out;
}
let noteDirty = false, noteTimer = 0;
document.addEventListener('input', e => {
  if (e.target.id === 'notes') {
    if (isSpec() || readOnly) return;
    noteDirty = true; clearTimeout(noteTimer);
    noteTimer = setTimeout(() => { noteDirty = false; const T = viewT(), v = { text: e.target.value.slice(0, 20000), by: S.me.id, at: now() }; S.notes = Object.assign({}, S.notes, { [T]: Object.assign({ id: T }, v) }); put(`rooms/${S.code}/notes/${T}`, v); }, 700);
  }
  if (e.target.classList && e.target.classList.contains('code-in')) e.target.value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
});

/* End of case */
function renderEnd(force) {
  const w = winner(); const box = $('#end');
  if (!w) { box.hidden = true; return; }
  const k = S.code + w.id;
  if (S.endShown[k] && !force) return;
  S.endShown[k] = true;
  const c = cs(), vs = S.room.mode === 'versus', sol = c.solution, cu = c.suspects.find(s => s.id === sol.culprit);
  const teams = vs ? ['A', 'B'] : ['A'];
  const T = viewT(), won = w.team === T;
  box.innerHTML = `<div class="endbox paper" role="dialog" aria-modal="true" aria-label="Case closed">
    <div class="stamp big">${vs ? (won ? 'You won' : `${TEAMS[w.team].name} won`) : 'Case closed'}</div>
    <h2>${esc(cu.name)} did it.</h2>
    ${paras(sol.story)}
    <p><b>Why:</b> ${esc(sol.motives.find(m => m.id === sol.motive).t)}.<br><b>How:</b> ${esc(sol.methods.find(m => m.id === sol.method).t)}.</p>
    <table class="scores"><thead><tr><th>Team</th><th>Time</th><th>Hints</th><th>Wrong guesses</th><th>Score</th></tr></thead><tbody>${teams.map(t => { const s = TS(t); return `<tr><td>${vs ? TEAMS[t].name : 'Your team'}${s.win ? ' (solved)' : ''}</td><td>${fmt(s.time)}</td><td>${Object.values(s.hints).reduce((a, b) => a + b, 0)}</td><td>${s.wrong + s.missN}</td><td><b>${s.score}</b></td></tr>`; }).join('')}</tbody></table>
    <div class="row">${S.room.host === S.me.id ? '<button class="btn big" data-act="again">Play another case with this group</button>' : '<p class="small">The host can start another case for this group.</p>'}<button class="btn ghost" data-act="end-close">Keep looking around</button></div>
  </div>`;
  box.hidden = false;
}
function playAgain() {
  const code = newCode(), r = S.room, live = CASES.filter(c => !c.soon);
  const nextCase = live[(live.findIndex(c => c.id === r.caseId) + 1) % live.length].id;
  put('rooms/' + code, { code, caseId: nextCase, mode: r.mode, status: 'lobby', host: S.me.id, created: now(), startedAt: 0, paused: 0, pausedTotal: 0 });
  for (const p of Object.values(S.players)) put(`rooms/${code}/players/${p.id}`, { name: p.name, av: p.av | 0, team: p.team, at: p.at || now() });
  putRoom({ next: code, status: 'ended' });
  setTimeout(() => enterRoom(code), 300);
}

/* ---------------- toasts ---------------- */
function toast(msg, action) {
  const box = $('#toasts'); const el = document.createElement('div'); el.className = 'toast';
  const sp = document.createElement('span'); sp.textContent = msg; el.appendChild(sp);
  if (action) { const b = document.createElement('button'); b.className = 'btn sm'; b.textContent = action.label; b.onclick = () => { action.fn(); el.remove(); }; el.appendChild(b); }
  box.appendChild(el); setTimeout(() => el.classList.add('out'), 4200); setTimeout(() => el.remove(), 4800);
  while (box.children.length > 3) box.firstChild.remove();
}

/* ---------------- events ---------------- */
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]'); if (!el || el.disabled) return;
  const a = el.dataset.act, d = el.dataset;
  if (a === 'pick-av') { $$('.av').forEach(x => x.classList.toggle('on', x === el)); S.tmpAv = +d.i; }
  else if (a === 'edit-profile') { S.editing = true; const m = S.me; S.me = null; S.backup = m; render(); }
  else if (a === 'pick-case') { S.pick.caseId = d.id; render(); }
  else if (a === 'pick-mode') { S.pick.mode = d.m; render(); }
  else if (a === 'create') createRoom();
  else if (a === 'open-room') enterRoom(d.code);
  else if (a === 'home') { leaveRoom(); history.replaceState(null, '', location.pathname + location.search); render(); }
  else if (a === 'copy-code') { const txt = window.CF_WEB ? location.origin + location.pathname + '#room-' + S.code : S.code; navigator.clipboard.writeText(txt).then(() => toast(window.CF_WEB ? 'Invite link copied. Send it to your friends.' : 'Room code copied.'), () => toast(window.CF_WEB ? 'Invite link: ' + txt : 'Room code: ' + S.code)); }
  else if (a === 'team') setTeam(d.t);
  else if (a === 'set-mode') { const r = S.room; const patch = { mode: d.m }; putRoom(patch); if (d.m === 'coop') for (const p of Object.values(S.players)) if (p.team === 'B') put(`rooms/${S.code}/players/${p.id}`, Object.assign(strip(p), { team: 'A' })); void r; }
  else if (a === 'take-host') putRoom({ host: S.me.id });
  else if (a === 'start') { putRoom({ status: 'playing', startedAt: now(), paused: 0, pausedTotal: 0 }); }
  else if (a === 'tab') { S.tab = d.tab; S.strA = null; pres({ tab: S.tab }); queue(); }
  else if (a === 'ev') openEvidence(d.id);
  else if (a === 'close-viewer') closeViewer();
  else if (a === 'pin') { togglePin(d.ref); const v = $('#viewer'); if (!v.hidden) { const b = $('[data-act="pin"]', v); if (b) b.textContent = pinnedBy(d.ref) ? 'Remove from board' : 'Pin to board'; } }
  else if (a === 'unpin') togglePin(d.ref);
  else if (a === 'ping') ping(d.ref);
  else if (a === 'suspect') { S.suspect = d.id; queue(); }
  else if (a === 'ask') ask(d.q);
  else if (a === 'choice') tryAnswer(d.p, d.v);
  else if (a === 'hint') openHint(d.p, +d.tier);
  else if (a === 'str-mode') { S.strMode = !S.strMode; S.strA = null; renderBoard(); }
  else if (a === 'power') usePower(d.k);
  else if (a === 'watch') { S.viewTeam = d.t; tsCache.key = ''; queue(); }
  else if (a === 'pause') { const r = S.room; if (r.host !== S.me.id) return; if (r.paused) putRoom({ paused: 0, pausedTotal: (r.pausedTotal || 0) + (now() - r.paused) }); else putRoom({ paused: now() }); }
  else if (a === 'end-close') $('#end').hidden = true;
  else if (a === 'show-end') renderEnd(true);
  else if (a === 'again') playAgain();
});
document.addEventListener('change', e => {
  const el = e.target;
  if (el.dataset && el.dataset.actChange === 'set-case') putRoom({ caseId: el.value });
});
document.addEventListener('submit', e => {
  const f = e.target.closest('[data-form]'); if (!f) return; e.preventDefault();
  const fd = new FormData(f), k = f.dataset.form;
  if (k === 'profile') {
    const name = String(fd.get('nick') || '').trim().slice(0, 20); if (!name) return;
    const av = S.tmpAv != null ? S.tmpAv : (S.backup ? S.backup.av : 0);
    S.me = { id: (S.backup && S.backup.id) || S.pid || LS.get('pid', null) || 'p' + rid(10), name, av };
    if (!LS.get('pid', null) && !S.pid) LS.set('pid', S.me.id);
    LS.set('me', S.me); S.backup = null; S.tmpAv = null;
    const m = /^#room-([A-Z0-9]{5})$/.exec(location.hash);
    if (m && !S.code) enterRoom(m[1]); else { ensured = ''; ensurePlayer(); render(); }
  } else if (k === 'join') { const code = String(fd.get('code') || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); if (code.length === 5) enterRoom(code); else toast('Room codes have 5 letters and numbers.'); }
  else if (k === 'solve') { tryAnswer(f.dataset.p, fd.get('a')); const i = $('input', f); if (i) i.value = ''; }
  else if (k === 'vote') castVote(fd);
  else if (k === 'chat') {
    const t = String(fd.get('t') || '').trim().slice(0, 300); if (!t || readOnly) return;
    const id = now().toString(36) + rid(4), m = { team: myTeam(), by: S.me.id, name: S.me.name, av: S.me.av | 0, text: t, at: now() };
    S.msgs = S.msgs.concat([Object.assign({ id }, m)]); put(`rooms/${S.code}/msgs/${id}`, m);
    $('input', f).value = ''; queue('msgs');
  }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (!$('#viewer').hidden) closeViewer(); else if (!$('#end').hidden) $('#end').hidden = true; }
});
$('#viewer').addEventListener('click', e => { if (e.target.id === 'viewer') closeViewer(); });

/* Clock tick: update only small text. */
setInterval(() => {
  if (S.screen !== 'game' || !S.room) return;
  const ts = TS(viewT());
  const ck = $('#clock'); if (ck) ck.textContent = fmt(ts.time);
  const sc = $('#score'); if (sc) sc.textContent = ts.score;
  let expired = false;
  for (const b of $$('[data-cool]')) { const left = Math.ceil((+b.dataset.cool - now()) / 1000); if (left <= 0) expired = true; b.textContent = Math.max(0, left); }
  if (expired) queue();
}, 1000);

boot();
}
