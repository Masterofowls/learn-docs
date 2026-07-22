---
title: "12 vite build ports"
description: "Documentation: 12 vite build ports"
---

# 12 — Vite, Ports & Build

Grounded in: `package.json`, `vite.config.ts`, Netlify plugin.

---

## 1. Scripts

```json
"dev": "vite dev --port 3000",
"build": "vite build",
"preview": "vite preview",
"generate-routes": "tsr generate"
```

| Command | Role |
| --- | --- |
| `pnpm dev` | Dev server with HMR on port **3000** |
| `pnpm build` | Production bundle (client + server output) |
| `pnpm preview` | Serve production build locally |
| `pnpm generate-routes` | Regenerate `routeTree.gen.ts` |

---

## 2. Ports & listening

A **port** is a number identifying a TCP endpoint on your machine.

```
http://localhost:3000
         └─ host    └─ port
```

- `vite dev --port 3000` → process **listens** on 3000.
- Only one listener per port.
- If busy, change port or kill the other process.
- Strapi demo often uses **1337** (`http://localhost:1337/admin`).

User rule preference for new services: prefer **9000+** when choosing fresh
ports; this template already standardized on 3000.

---

## 3. Vite as builder

Vite is the **dev server + bundler**:

1. Dev: native ESM, fast transforms, HMR.
2. Build: Rollup-based production output, code splitting, minification.

### Plugins in your config

```ts
plugins: [
  devtools(),
  netlify(),
  neon,
  tailwindcss(),
  tanstackStart(),
  viteReact(),
]
```

| Plugin | Job |
| --- | --- |
| `tanstackStart()` | SSR, server functions, Start integration |
| `viteReact()` | JSX / React Refresh |
| `tailwindcss()` | Tailwind 4 pipeline |
| `netlify()` | Netlify adapter for Start |
| `neon` | Neon helper plugin |
| `devtools()` | TanStack / Vite devtools |

`resolve: { tsconfigPaths: true }` enables `@/` path mapping.

---

## 4. Environments

| File | Purpose |
| --- | --- |
| `.env.local` | Secrets (gitignored) |
| `.env.example` | Document required keys |
| `import.meta.env.VITE_*` | Client-exposed Vite vars |

Never put secret keys in `VITE_` prefixed vars (they ship to the browser).

---

## 5. Deploy mental model (Netlify)

1. `pnpm build` produces deployable artifacts.
2. Netlify plugin knows how to run Start on Netlify’s infrastructure.
3. Env vars set in Netlify UI / CLI — not in the repo.
4. Preview deploys per branch; production on main.

Filesystem on many hosts is ephemeral — persist in DB/Blob, not local disk.

---

## Exercises

1. Run dev on port `9000` and confirm the app loads.
2. Run `pnpm build` and open the output directory structure.
3. List which env vars your Strapi + Clerk setup needs in `.env.example`.
