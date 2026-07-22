---
title: "06 routing tanstack"
description: "Documentation: 06 routing tanstack"
---

# 06 — Routing with TanStack Router

Grounded in: `src/routes/**`, `router.tsx`, `Header.tsx`, `routeTree.gen.ts`.

> Note: classic **React Router** (`react-router-dom`) shares concepts (routes,
> links, params) but **this project uses TanStack Router**. Learn TanStack’s
> APIs for this codebase.

---

## 1. File-based routing

| File | URL |
| --- | --- |
| `routes/index.tsx` | `/` |
| `routes/about.tsx` | `/about` |
| `routes/demo/strapi.tsx` | `/demo/strapi` |
| `routes/demo/strapi.$articleId.tsx` | `/demo/strapi/:articleId` |
| `routes/__root.tsx` | layout root (no extra segment) |

`$articleId` → path param `articleId`.

Generate/update tree:

```bash
pnpm generate-routes
# or: tsr generate
```

`routeTree.gen.ts` is generated — do not hand-edit.

---

## 2. Defining a route

```tsx
export const Route = createFileRoute('/demo/strapi')({
  component: RouteComponent,
  validateSearch: searchSchema,
  loaderDeps: ({ search }) => ({ search }),
  loader: async ({ deps }) => { /* ... */ },
})
```

| Option | Purpose |
| --- | --- |
| `component` | Page UI |
| `validateSearch` | Parse/type URL search |
| `loader` | Async data before render |
| `loaderDeps` | Which inputs re-run the loader |
| `pendingComponent` | Loading UI (optional) |
| `errorComponent` | Error UI (optional) |

Root:

```tsx
createRootRouteWithContext<MyRouterContext>()({
  head: () => ({ meta, links }),
  shellComponent: RootDocument,
})
```

---

## 3. Navigation

```tsx
import { Link, useRouter } from '@tanstack/react-router'

<Link to="/about" activeProps={{ className: 'nav-link is-active' }}>
  About
</Link>

<Link
  to="/demo/strapi/$articleId"
  params={{ articleId: article.documentId }}
>
```

Imperative:

```ts
router.navigate({
  to: '.',
  search: (prev) => ({ ...prev, page }),
  replace: true,
})
```

| Prop | Meaning |
| --- | --- |
| `to: '.'` | Current path |
| `search` fn | Merge previous search |
| `replace` | Replace history entry |
| `params` | Fill `$param` segments |

`<a href>` still does full document navigations — use for external URLs.

---

## 4. Path params vs search params

```
/demo/strapi/abc123?page=2&query=hooks
         └─ path param        └─ search params
```

- Path: identity of a resource (`articleId`).
- Search: view options (page, filters, sort).

---

## 5. Router factory

```ts
// router.tsx
export function getRouter() {
  const context = getContext()
  const router = createTanStackRouter({
    routeTree,
    context,
    scrollRestoration: true,
    defaultPreload: 'intent',
    defaultPreloadStaleTime: 0,
  })
  setupRouterSsrQueryIntegration({ router, queryClient: context.queryClient })
  return router
}
```

| Option | Effect |
| --- | --- |
| `scrollRestoration` | Restore scroll on back/forward |
| `defaultPreload: 'intent'` | Prefetch on hover/focus |
| SSR Query integration | Share cache between loader & useQuery |

---

## 6. Preloading & performance

`intent` preload + typed routes = snappy SPA navigations after first load.
Server still does first paint via Start SSR.

---

## Exercises

1. Add `src/routes/contact.tsx` and link it in `Header`.
2. Add a path param route `/demo/strapi/category/$slug`.
3. Use `Link` `preload="intent"` explicitly on article cards.
