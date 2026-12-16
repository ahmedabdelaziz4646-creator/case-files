// Admin page: a private view of who plays, which case and when.
// Turned on by the ADMIN_KEY environment variable (the password). Without it /admin says it is off.
// Play sessions are kept in DATA_DIR/admin.json, apart from the game data that players can read.
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');

const KEEP = 90 * 24 * 3600 * 1000, MAX_SESS = 8000, COOKIE = 'cf_admin', TTL = 30 * 24 * 3600;

module.exports = function admin({ getStore, clients, DATA_DIR, PUB }) {
  const KEY = process.env.ADMIN_KEY || '';
  const LOG = path.join(DATA_DIR, 'admin.json');
  let sessions = [];
  try { sessions = JSON.parse(fs.readFileSync(LOG, 'utf8')).sessions || []; } catch (e) { sessions = []; }
  // Sessions still open when the server stopped end at their last activity.
  for (const s of sessions) if (!s.end) s.end = s.last || s.start;

  let saveT = null;
  function save() {
    if (saveT) return;
    saveT = setTimeout(() => {
      saveT = null;
      const cut = Date.now() - KEEP;
      sessions = sessions.filter(s => (s.end || s.last || s.start) > cut).slice(-MAX_SESS);
      const tmp = LOG + '.tmp';
      fs.writeFile(tmp, JSON.stringify({ sessions }), err => { if (!err) fs.rename(tmp, LOG, () => {}); });
    }, 4000);
  }

  /* ---------- session tracking (called from the websocket server) ---------- */
  function end(ws) {
    const s = ws.sess; if (!s) return;
    ws.sess = null; s.end = Date.now(); s.last = s.end; save();
  }
  function track(ws) {
    const room = ws.room && ws.room.startsWith('cf-') ? ws.room.slice(3).toUpperCase() : null;
    const p = ws.presence || {};
    const pid = typeof p.pid === 'string' ? p.pid.slice(0, 40) : '';
    if (!room || !pid) return end(ws);
    const name = String(p.name || '').slice(0, 40), av = p.av | 0;
    const s = ws.sess, t = Date.now();
    if (s && s.room === room && s.pid === pid) { s.name = name || s.name; s.av = av; s.last = t; return; }
    end(ws);
    ws.sess = { room, pid, name, av, start: t, last: t, end: 0 };
    sessions.push(ws.sess); save();
  }
  function touch(ws) { if (ws.sess) ws.sess.last = Date.now(); }
  setInterval(save, 60000);
  function flush() { try { fs.writeFileSync(LOG, JSON.stringify({ sessions })); } catch (e) { /* ignore */ } }

  /* ---------- case titles, read from the same files the game loads ---------- */
  let cases = null;
  function loadCases() {
    if (cases) return cases;
    cases = {};
    try {
      const ctx = { window: {} }; ctx.window.window = ctx.window; vm.createContext(ctx);
      vm.runInContext(fs.readFileSync(path.join(PUB, 'cases.js'), 'utf8'), ctx);
      const dir = path.join(PUB, 'cases');
      for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.js') && !f.endsWith('.ar.js'))) vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), ctx);
      for (const raw of ctx.window.CF.CASES) {
        const c = ctx.window.CF.resolve(raw, 'en');
        const qs = {};
        for (const list of Object.values(c.questions || {})) for (const q of list) qs[q.id] = q.q || q.text || q.id;
        cases[c.id] = { title: c.title, level: c.level, era: c.era || '', puzzles: Object.fromEntries(c.puzzles.map(p => [p.id, p.title])), questions: qs, suspects: Object.fromEntries((c.suspects || []).map(s => [s.id, s.name])) };
      }
    } catch (e) { console.error('admin: could not read cases', e.message); }
    return cases;
  }

  /* ---------- the data the page shows ---------- */
  function data() {
    const store = getStore();
    const rooms = {};
    for (const k of Object.keys(store)) {
      const m = /^rooms\/([^/]+)(?:\/([^/]+)\/([^/]+))?$/.exec(k);
      if (!m) continue;
      const code = m[1];
      const r = rooms[code] || (rooms[code] = { code, players: [], events: [], msgs: 0, marks: 0, last: 0 });
      const d = store[k] || {};
      if (!m[2]) { Object.assign(r, { caseId: d.caseId, mode: d.mode, status: d.status, created: d.created || 0, startedAt: d.startedAt || 0, host: d.host }); r.last = Math.max(r.last, d.created || 0, d.startedAt || 0); continue; }
      const at = +d.at || 0; r.last = Math.max(r.last, at);
      if (m[2] === 'players') r.players.push({ id: m[3], name: String(d.name || ''), av: d.av | 0, team: d.team, at });
      else if (m[2] === 'facts') r.events.push({ at, k: d.k, ref: d.ref, team: d.team, by: d.by, tier: d.tier, guess: d.guess });
      else if (m[2] === 'msgs') r.msgs++;
      else if (m[2] === 'marks') r.marks++;
    }
    for (const s of sessions) { const r = rooms[s.room]; if (r) r.last = Math.max(r.last, s.last || s.end || s.start); }
    const list = Object.values(rooms).filter(r => r.created).map(r => { r.events.sort((a, b) => a.at - b.at); return r; }).sort((a, b) => b.last - a.last);

    const live = {};
    let inRooms = 0;
    for (const ws of clients) {
      if (!ws.sess) continue;
      inRooms++;
      const p = ws.presence || {};
      (live[ws.sess.room] || (live[ws.sess.room] = [])).push({ pid: ws.sess.pid, name: ws.sess.name, av: ws.sess.av, team: p.team || '', tab: p.tab || '', since: ws.sess.start });
    }
    return { now: Date.now(), connections: clients.size, inRooms, live, rooms: list, sessions: sessions.slice(-3000), cases: loadCases() };
  }

  /* ---------- sign-in ---------- */
  const sign = exp => crypto.createHmac('sha256', KEY).update('admin:' + exp).digest('hex');
  function authed(req) {
    if (!KEY) return false;
    const m = /(?:^|;\s*)cf_admin=(\d+)\.([a-f0-9]{64})/.exec(req.headers.cookie || '');
    if (!m || +m[1] < Date.now() / 1000) return false;
    const a = Buffer.from(m[2], 'hex'), b = Buffer.from(sign(m[1]), 'hex');
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  }
  const sameKey = given => {
    const a = crypto.createHash('sha256').update(String(given)).digest(), b = crypto.createHash('sha256').update(KEY).digest();
    return crypto.timingSafeEqual(a, b);
  };
  const fails = new Map(); // ip -> {n, until}
  const ipOf = req => String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim();
  const secure = req => req.headers['x-forwarded-proto'] === 'https';

  const PAGE = fs.readFileSync(path.join(__dirname, 'admin.html'), 'utf8');
  const head = { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex', 'x-frame-options': 'DENY', 'referrer-policy': 'no-referrer' };
  function page(res, code, body) { res.writeHead(code, head); res.end(body); }
  function gate(msg, err) {
    return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Sign in</title>
<style>:root{color-scheme:dark}body{margin:0;min-height:100vh;display:grid;place-items:center;background:#1d1511;color:#efe7d6;font:16px/1.5 system-ui,sans-serif}
form{background:rgba(20,14,11,.8);border:1px solid rgba(239,231,214,.14);border-radius:10px;padding:28px;width:min(340px,90vw);display:grid;gap:14px}
h1{font:700 22px Georgia,serif;margin:0}p{margin:0;color:#b3a493;font-size:14px}.err{color:#e2795f}
input{font:16px system-ui;color:#efe7d6;background:rgba(0,0,0,.35);border:1px solid rgba(239,231,214,.2);border-radius:6px;padding:10px 12px;min-height:44px}
button{background:#d8402f;color:#fff;border:0;border-radius:6px;min-height:44px;font:600 16px system-ui;cursor:pointer}a{color:#b3a493}</style></head><body>
${msg ? `<form><h1>Admin</h1><p>${msg}</p><a href="/">Back to the game</a></form>` : `<form method="post" action="/admin/login"><h1>Admin</h1><p>Enter the admin password.</p>${err ? `<p class="err">${err}</p>` : ''}<input type="password" name="key" autocomplete="current-password" autofocus required aria-label="Password"><button>Sign in</button></form>`}</body></html>`;
  }

  function handle(req, res, url) {
    const p = url.pathname.replace(/\/+$/, '') || '/';
    if (p !== '/admin' && !p.startsWith('/admin/')) return false;
    if (!KEY) { page(res, 200, gate('The admin page is off. Set an ADMIN_KEY variable on the server to turn it on.')); return true; }

    if (p === '/admin/login' && req.method === 'POST') {
      const ip = ipOf(req), f = fails.get(ip);
      if (f && f.n >= 8 && f.until > Date.now()) { page(res, 429, gate('', 'Too many tries. Wait 15 minutes.')); return true; }
      let body = '';
      req.on('data', c => { body += c; if (body.length > 4096) req.destroy(); });
      req.on('end', () => {
        const key = new URLSearchParams(body).get('key') || '';
        if (key && sameKey(key)) {
          fails.delete(ip);
          const exp = Math.floor(Date.now() / 1000) + TTL;
          res.writeHead(303, { location: '/admin', 'set-cookie': `${COOKIE}=${exp}.${sign(exp)}; Path=/admin; Max-Age=${TTL}; HttpOnly; SameSite=Strict${secure(req) ? '; Secure' : ''}`, 'cache-control': 'no-store' });
          return res.end();
        }
        const g = fails.get(ip) || { n: 0, until: 0 };
        if (g.until < Date.now()) g.n = 0;
        g.n++; g.until = Date.now() + 15 * 60000; fails.set(ip, g);
        page(res, 401, gate('', 'That password is not right.'));
      });
      return true;
    }
    if (p === '/admin/logout') {
      res.writeHead(303, { location: '/', 'set-cookie': `${COOKIE}=; Path=/admin; Max-Age=0; HttpOnly; SameSite=Strict`, 'cache-control': 'no-store' });
      res.end(); return true;
    }
    if (!authed(req)) {
      if (p === '/admin/api') { res.writeHead(401, { 'content-type': 'application/json', 'cache-control': 'no-store' }); res.end('{"error":"signed_out"}'); }
      else page(res, 200, gate('', ''));
      return true;
    }
    if (p === '/admin/api') {
      res.writeHead(200, { 'content-type': 'application/json', 'cache-control': 'no-store' });
      res.end(JSON.stringify(data())); return true;
    }
    if (p === '/admin') { page(res, 200, PAGE); return true; }
    page(res, 404, 'Not found'); return true;
  }

  return { handle, track, touch, end, flush };
};
