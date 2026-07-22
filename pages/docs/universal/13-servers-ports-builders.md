---
title: "13 servers ports builders"
description: "Documentation: 13 servers ports builders"
---

# 13 — Servers, ports & builders (universal)

## What “server” can mean

1. **Process** listening for HTTP on your machine (`npm run dev`)
2. **Backend application** handling APIs/auth/DB
3. **Hosting environment** (Vercel, Netlify, a VPS)

## Ports

A **port** is a number identifying a network service on a host.

```
http://localhost:3000
         └ host    └ port
```

Common local ports (examples, not rules):

| Port | Often used by |
| --- | --- |
| 3000 | Many React/Node apps |
| 5173 | Vite default (sometimes) |
| 8000 / 8080 | Various backends |
| 5432 | PostgreSQL |

Only one process can listen on a given host:port. If the port is busy, change
port or stop the other process.

## Listening

When a server “listens,” it waits for connections:

```
App starts → bind 0.0.0.0:PORT → accept requests → respond
```

In cloud hosts, the platform often sets `PORT` via environment variable. Bind
to that port (and often `0.0.0.0`, not only `127.0.0.1`).

## Dev server vs production server

| Dev | Production |
| --- | --- |
| Hot reload, source maps | Optimized bundles |
| Convenient defaults | Caching, compression, process managers |
| Local secrets in `.env` | Secrets in host env vars |

## Builders / bundlers

A **builder** (Vite, Webpack, esbuild, Turbopack, …) transforms your source:

- TypeScript → JavaScript
- JSX → JS
- CSS bundling / Tailwind
- Code splitting & minification

```
Source (.tsx)  →  build tool  →  output (browser + maybe server bundles)
```

## Environment variables

```
DATABASE_URL=...        # server only
VITE_PUBLIC_API=...     # example of a public client var (tool-specific prefix)
```

Rule: anything shipped to the browser is public. Never put private keys in
client-exposed env vars.
