---
title: "00 architecture map"
description: "Documentation: 00 architecture map"
---

# 00 — Architecture Map

## Big picture

```
┌─────────────────────────────────────────────────────────────┐
│  Browser                                                     │
│  React components · Router · Clerk UI · Theme (DOM)          │
└─────────────┬───────────────────────────────▲───────────────┘
              │ navigate / Link / search      │ HTML + RSC/SSR
              │ serverFn calls                │ JSON payloads
┌─────────────▼───────────────────────────────┴───────────────┐
│  TanStack Start (Node / Vite SSR)                            │
│  requestMiddleware: CSRF → Clerk                             │
│  Route loaders · createServerFn handlers                     │
└─────────────┬───────────────────────────────▲───────────────┘
              │ HTTP / SDK                    │
    ┌─────────┼─────────┬─────────────────────┘
    ▼         ▼         ▼
 Strapi    Clerk API   Neon/Prisma
 (CMS)     (auth)      (SQL demos)
```

## File ownership

| Concern | Own it in |
| --- | --- |
| HTML shell, global layout | `src/routes/__root.tsx` |
| Route tree registration | `src/router.tsx` + `routeTree.gen.ts` |
| Start runtime / middleware | `src/start.ts` |
| Page UI | `src/routes/**` |
| Reusable UI | `src/components/**` |
| Server data access | `src/data/**` |
| Shared types | `src/types/**` |
| Third-party wrappers | `src/integrations/**` |
| Build pipeline | `vite.config.ts` |

## Request lifecycle (page with loader)

1. User hits `/demo/strapi?page=2&query=react`.
2. Vite/Start receives HTTP request.
3. `csrfMiddleware` + `clerkMiddleware` run (`start.ts`).
4. Router matches file route `demo/strapi.tsx`.
5. `validateSearch` (Zod) parses search → typed `{ page, query }`.
6. `loader` runs → calls `getArticlesData` server function.
7. Server function queries Strapi → returns collection + meta.
8. Component renders with `Route.useLoaderData()`.
9. Client hydrates; `Search` / `Pagination` sync to URL via `useSearch`.

## Mental rules

1. **URL is state** for filters and pagination (shareable, back-button friendly).
2. **Loaders** load page data; **server functions** are the secure boundary.
3. **Root** wraps every page; put Header/Footer/providers there.
4. **Types** at the edges (API responses, search params) prevent UI bugs.

## Exercises

1. Draw the lifecycle for `/demo/strapi/$articleId` on paper.
2. List every middleware that runs on a `createServerFn` GET.
