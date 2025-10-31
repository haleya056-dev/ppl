Local run instructions for the PP project

This file contains step-by-step instructions to run the app locally (without Docker) and troubleshooting notes.

Prerequisites
- Node.js (>=16 recommended)
- npm
- A terminal (WSL preferred on Windows since some scripts assume Unix-like paths)

1) Install dependencies at repo root and for the `phishing-operations` package

```bash
# from repo root
npm install --no-audit --no-fund

# install deps inside phishing-operations
cd phishing-operations
npm install --no-audit --no-fund
cd -
```

2) Run the main static/websocket server (phishing-operations)

The `phishing-operations` package contains the websocket/static server and the dashboard server.

Open two terminals (or use a multiplexer) and run:

Terminal A: Websocket/static server

```bash
# from repo root
npm --prefix phishing-operations start
# This runs: node backend/websocket-server/server.js
# Default port: 4500 (or set PORT env var)
```

Terminal B: Dashboard server

```bash
# from repo root
npm --prefix phishing-operations run start:dashboard
# This runs: node hacker-dashboard/dashboard-server.js
# Default port: 3000 (or set DASHBOARD_PORT env var)
```

Terminal C (optional): Root app (serves other static pages)

```bash
npm start
# runs node index.js (root)
```

3) Expected local endpoints
- Webpages / static (phishing pages): http://localhost:4500/ (or the port printed when starting)
- Dashboard: http://localhost:3000/
- WebSocket (victim/dashboard): ws://localhost:4500/ (or 8080 if WS_PORT env var set)

4) Common issues and fixes
- "docker: The term 'docker' is not recognized": Docker Desktop is not installed or not in PATH. Install Docker Desktop for Windows and enable WSL 2 integration.
- Port conflicts: If a port is already in use, set different env vars before starting, e.g. `PORT=4600 npm --prefix phishing-operations start` or on Windows PowerShell `set PORT=4600; npm --prefix phishing-operations start`.
- Missing directories: The servers attempt to create needed `data` and `logs` directories automatically. If they fail due to permissions, create them manually:

```bash
mkdir -p phishing-operations/data phishing-operations/logs
```

5) Next steps I can do for you
- Add a `concurrently` or `pm2` dev script to start both servers in one command.
- Create small smoke-test scripts that verify endpoints (health checks / simple websocket connection).
- Help you install Docker Desktop (walkthrough) and validate `docker compose` afterwards.

If you run the two `npm --prefix ...` commands above and paste the terminal output (startup logs or errors), I will continue: fix issues, add small scripts, or open/patch files directly to make the app run smoothly.

---
Notes about this debugging session
- I analyzed the key entry scripts: `phishing-operations/backend/websocket-server/server.js` (static file + API saving to JSON) and `phishing-operations/hacker-dashboard/dashboard-server.js` (WebSocket-based dashboard). They create their own data/logs folders and expose health endpoints.
- I could not keep long-running processes alive in this environment; please run the start commands locally and paste the startup logs if something fails.
