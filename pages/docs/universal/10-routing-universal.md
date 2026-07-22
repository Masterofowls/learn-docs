---
title: "10 routing universal"
description: "Documentation: 10 routing universal"
---

# 10 — Routing (universal)

## What routing is

**Routing** maps URLs to screens.

```
/           → Home page
/about      → About page
/users/42   → User detail (id = 42)
```

## Common router libraries (React world)

| Library | Notes |
| --- | --- |
| **React Router** | Very common SPA router |
| **TanStack Router** | Type-safe routes, search params first-class |
| **Next.js / Remix / etc.** | File-based routing + more framework features |

Concepts transfer: routes, links, params, nested layouts, loaders.

## Path params vs search params

```
/users/42?tab=posts
   └ path param     └ search/query param
```

- **Path params** — which resource (`42`)
- **Search params** — view options (`tab`, `page`, `q`)

## Nested layouts / root layout

Many apps have a shell:

```
Root layout (nav, footer)
  └── child page content
```

The shell stays mounted while child routes change.

## Links vs anchors

- Framework `<Link>` — client navigation (no full reload) inside the app
- `<a href="https://...">` — fine for external sites; full navigation

## Programmatic navigation

```ts
// conceptual
navigate('/users/42')
navigate({ pathname: '/search', search: { q: 'react' } })
```

Used after form submit, login, pagination clicks, etc.

## Data routers / loaders

Modern routers often load data **before** rendering a page (loaders). That
beats ad-hoc `useEffect` fetching for page-level data.
