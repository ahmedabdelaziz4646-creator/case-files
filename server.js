// Case Files game server: serves the game and keeps shared state for every room.
// Storage: one JSON file (put DATA_DIR on a Railway volume so games survive restarts).
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const { WebSocketServer } = require('ws');

const PORT = process.env.PORT || 3000;
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');
const PUB = path.join(__dirname, 'public');
const MAX_DOC = 64 * 1024, MAX_DOCS = 60000, ROOM_TTL = 45 * 24 * 3600 * 1000;

fs.mkdirSync(DATA_DIR, { recursive: true });
let store = {};
try { store = JSON.parse(fs.readFileSync(DB_FILE, 'utf8')); } catch (e) { store = {}; }
let saveTimer = null;
function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    const tmp = DB_FILE + '.tmp';
    fs.writeFile(tmp, JSON.stringify(store), err => { if (!err) fs.rename(tmp, DB_FILE, () => {}); });
  }, 800);
}
// Drop rooms nobody has touched for 45 days.
function prune() {
  const old = Object.keys(store).filter(k => /^rooms\/[^/]+$/.test(k) && (store[k].created || 0) < Date.now() - ROOM_TTL).map(k => k + '/');
  if (!old.length) return;
  for (const k of Object.keys(store)) if (old.some(p => (k + '/').startsWith(p))) delete store[k];
  save();
}
prune(); setInterval(prune, 6 * 3600 * 1000);

const SEG = /^[A-Za-z0-9_\-.~:@+]{1,200}$/;
const validPath = (p, parity) => typeof p === 'string' && p.length < 1000 && p.split('/').every(s => SEG.test(s) && s !== '.' && s !== '..') && p.split('/').length % 2 === parity;

const clients = new Set();
const admin = require('./admin')({ getStore: () => store, clients, DATA_DIR, PUB });

/* ---------- static files ---------- */
const BUILD = Date.now().toString(36);
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.ico': 'image/x-icon' };
const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://x');
  if (url.pathname === '/health') { res.writeHead(200, { 'content-type': 'text/plain' }); return res.end('ok'); }
  if (admin.handle(req, res, url)) return;
  if (url.pathname === '/rtc-config') {
    // Voice chat connection servers. A relay (TURN) server is used only when the TURN_* variables are set.
    const ice = [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302'] }];
    if (process.env.TURN_URLS) ice.push({ urls: process.env.TURN_URLS.split(',').map(s => s.trim()).filter(Boolean), username: process.env.TURN_USERNAME || '', credential: process.env.TURN_CREDENTIAL || '' });
    res.writeHead(200, { 'content-type': 'application/json', 'cache-control': 'no-store' });
    return res.end(JSON.stringify({ iceServers: ice }));
  }
  let file = url.pathname === '/' ? '/index.html' : url.pathname;
  file = path.normalize(file).replace(/^(\.\.[/\\])+/, '');
  const full = path.join(PUB, file);
  if (!full.startsWith(PUB)) { res.writeHead(403); return res.end(); }
  fs.readFile(full, (err, buf) => {
    if (err) { res.writeHead(404, { 'content-type': 'text/plain' }); return res.end('Not found'); }
    const ext = path.extname(full);
    if (file === '/index.html') buf = Buffer.from(buf.toString().replace('<script src="cases.js"></script>', '<script src="shim.js"></script><script src="cases.js"></script>').replace(/src="([\w/.-]+\.js)"/g, `src="$1?v=${BUILD}"`));
    res.writeHead(200, { 'content-type': TYPES[ext] || 'application/octet-stream', 'cache-control': ext === '.html' ? 'no-cache' : 'public, max-age=300' });
    res.end(buf);
  });
});

/* ---------- realtime ---------- */
const wss = new WebSocketServer({ server, path: '/ws', maxPayload: 256 * 1024 });
let peerN = 0;

function docsIn(col) {
  const n = col.split('/').length + 1, pre = col + '/';
  const out = [];
  for (const k of Object.keys(store)) if (k.startsWith(pre) && k.split('/').length === n) out.push({ id: k.slice(pre.length), data: store[k] });
  return out;
}
function snapFor(sub) {
  if (sub.kind === 'doc') return { exists: sub.path in store, docId: sub.path.split('/').pop(), data: store[sub.path] || null };
  let docs = docsIn(sub.path);
  if (sub.order) { const [f, dir] = sub.order; docs.sort((a, b) => ((a.data[f] ?? 0) - (b.data[f] ?? 0)) * (dir === 'desc' ? -1 : 1)); }
  else docs.sort((a, b) => (a.id < b.id ? -1 : 1));
  if (sub.limit) docs = docs.slice(0, sub.limit);
  return { docs };
}
function send(ws, msg) { if (ws.readyState === 1) ws.send(JSON.stringify(msg)); }
function changed(p) {
  const parent = p.split('/').slice(0, -1).join('/');
  for (const ws of clients) for (const [id, sub] of ws.subs) {
    if ((sub.kind === 'doc' && sub.path === p) || (sub.kind === 'col' && sub.path === parent)) {
      // coalesce bursts per subscription
      if (sub.timer) continue;
      sub.timer = setTimeout(() => { sub.timer = null; send(ws, { t: 'snap', id, ...snapFor(sub) }); }, 25);
    }
  }
}
function peersOf(room) {
  const out = [];
  for (const ws of clients) if (ws.room === room) out.push({ peer: ws.peer, presence: ws.presence });
  return out;
}
function broadcastPeers(room) {
  if (!room) return;
  const list = peersOf(room);
  for (const ws of clients) if (ws.room === room) {
    if (ws.peerTimer) continue;
    ws.peerTimer = setTimeout(() => { ws.peerTimer = null; send(ws, { t: 'peers', peers: peersOf(room), me: ws.peer }); }, 40);
  }
  void list;
}

wss.on('connection', ws => {
  ws.subs = new Map(); ws.peer = 'pr' + (++peerN).toString(36) + Math.random().toString(36).slice(2, 6); ws.presence = {}; ws.room = null;
  ws.tokens = 120; ws.alive = true;
  clients.add(ws);
  send(ws, { t: 'hello', peer: ws.peer });
  ws.on('pong', () => { ws.alive = true; });
  ws.on('message', raw => {
    if (ws.tokens-- <= 0) return; // rate limit
    admin.touch(ws);
    let m; try { m = JSON.parse(raw); } catch (e) { return; }
    if (!m || typeof m !== 'object') return;
    const ack = (ok, err) => m.rid != null && send(ws, { t: 'ack', rid: m.rid, ok, err });
    switch (m.t) {
      case 'sub': {
        if (ws.subs.size > 64) return;
        const kind = m.kind === 'doc' ? 'doc' : 'col';
        if (!validPath(m.path, kind === 'doc' ? 0 : 1)) return;
        const sub = { kind, path: m.path, order: Array.isArray(m.order) ? [String(m.order[0]), m.order[1] === 'desc' ? 'desc' : 'asc'] : null, limit: Math.min(1000, m.limit | 0) || 0 };
        ws.subs.set(m.id, sub);
        send(ws, { t: 'snap', id: m.id, ...snapFor(sub) });
        break;
      }
      case 'unsub': { const s = ws.subs.get(m.id); if (s && s.timer) clearTimeout(s.timer); ws.subs.delete(m.id); break; }
      case 'set': {
        if (!validPath(m.path, 0) || !m.data || typeof m.data !== 'object' || Array.isArray(m.data)) return ack(false, 'invalid_argument');
        const body = JSON.stringify(m.data);
        if (body.length > MAX_DOC) return ack(false, 'invalid_argument');
        if (!(m.path in store) && Object.keys(store).length >= MAX_DOCS) return ack(false, 'quota_exceeded');
        store[m.path] = JSON.parse(body); save(); changed(m.path); ack(true);
        break;
      }
      case 'del': {
        if (!validPath(m.path, 0)) return ack(false, 'invalid_argument');
        if (m.path in store) { delete store[m.path]; save(); changed(m.path); }
        ack(true); break;
      }
      case 'join': {
        const name = String(m.room || '').slice(0, 48);
        if (!/^[a-z0-9][a-z0-9_.-]*$/.test(name)) return;
        const prev = ws.room; ws.room = name; ws.presence = {};
        admin.track(ws); broadcastPeers(prev); broadcastPeers(name); ack(true);
        break;
      }
      case 'leave': { const prev = ws.room; ws.room = null; admin.end(ws); broadcastPeers(prev); break; }
      case 'presence': {
        if (!m.data || typeof m.data !== 'object') return;
        const merged = Object.assign({}, ws.presence, m.data);
        for (const k of Object.keys(merged)) if (merged[k] === null) delete merged[k];
        if (JSON.stringify(merged).length > 4096) return;
        ws.presence = merged; admin.track(ws); broadcastPeers(ws.room);
        break;
      }
      case 'rtc': {
        // Voice chat setup, passed to one other player in the same room. The audio itself goes browser to browser.
        if (!ws.room || typeof m.to !== 'string') return;
        const body = JSON.stringify(m.data ?? null); if (body.length > 24000) return;
        for (const c of clients) if (c.peer === m.to && c.room === ws.room) send(c, { t: 'rtc', from: ws.peer, data: m.data ?? null });
        break;
      }
      case 'emit': {
        if (!ws.room || !/^[a-z][a-z0-9_.-]{0,47}$/.test(String(m.topic))) return;
        const data = JSON.stringify(m.data ?? null); if (data.length > 4096) return;
        for (const c of clients) if (c.room === ws.room) send(c, { t: 'msg', topic: m.topic, data: m.data ?? null, peer: ws.peer });
        break;
      }
    }
  });
  ws.on('close', () => { clients.delete(ws); admin.end(ws); for (const s of ws.subs.values()) if (s.timer) clearTimeout(s.timer); broadcastPeers(ws.room); });
});
// refill rate-limit tokens and drop dead sockets
setInterval(() => { for (const ws of clients) ws.tokens = Math.min(240, ws.tokens + 60); }, 1000);
setInterval(() => { for (const ws of clients) { if (!ws.alive) { ws.terminate(); continue; } ws.alive = false; try { ws.ping(); } catch (e) { /* closed */ } } }, 30000);

server.listen(PORT, () => console.log('Case Files listening on ' + PORT + ', data in ' + DB_FILE));
process.on('SIGTERM', () => { try { fs.writeFileSync(DB_FILE, JSON.stringify(store)); } catch (e) { /* ignore */ } for (const ws of clients) admin.end(ws); admin.flush(); process.exit(0); });
