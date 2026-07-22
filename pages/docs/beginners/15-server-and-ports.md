---
title: "15 server and ports"
description: "Documentation: 15 server and ports"
---

# 15 — Server, ports, and “build”

## Dev vs build

| Command | What you get |
| --- | --- |
| `pnpm dev` | Friendly development mode, auto-refresh, port 3000 |
| `pnpm build` | Production-ready packaged site |
| `pnpm preview` | Try the production package locally |

**Vite** is the tool that runs/builds your project (`vite.config.ts`).

## Port again

```
pnpm dev  →  listens on port 3000
```

Browser: `http://localhost:3000`

Strapi (articles CMS), when you run it separately, often uses port **1337**.

## What “the server” means (three uses of the word)

People say “server” for different things:

1. **Dev server** — Vite process on your PC (`pnpm dev`)
2. **Server functions** — code that must not run in the browser
3. **Hosting server** — Netlify/etc. when you deploy online

Context tells you which one.

## Plugins (quick peek)

`vite.config.ts` lists plugins: React, Tailwind, TanStack Start, Netlify, etc.
They’re add-ons that teach Vite how to handle this kind of app.

## Try this

With the app running, open the terminal where `pnpm dev` is running. Notice log
lines when you refresh the browser. That’s the dev server talking.

→ Next: [16 — Common confusions](./16-common-confusions/)
