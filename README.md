# Case Files

A co-op detective game for friends: shared evidence, suspect interviews, puzzles, a live corkboard, team chat, and two-team races.

- `server.js`: Node server (static files + WebSocket sync). Saves games to `DATA_DIR/db.json`.
- `public/`: the game (`index.html`, `cases.js` case data, `app.js` engine, `shim.js` server connector).

Run locally: `npm install && npm start`, then open http://localhost:3000.

On Railway, mount a volume and set `DATA_DIR` to its mount path (e.g. `/data`) so saved games survive redeploys.
