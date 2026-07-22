---
title: "07 search params pagination"
description: "Documentation: 07 search params pagination"
---

# 07 — Search Params & Pagination

Grounded in: `demo/strapi.tsx`, `search.tsx`, `pagination.tsx`, `articles.ts`.

---

## 1. URL as application state

```
/demo/strapi?query=react&page=2
```

Benefits:

- Shareable links
- Browser back/forward works
- Reload keeps filters
- SSR can load the right page on the server

---

## 2. Validating search with Zod

```ts
const searchSchema = z.object({
  query: z.string().optional(),
  page: z.number().default(1),
})

export const Route = createFileRoute('/demo/strapi')({
  validateSearch: searchSchema,
  loaderDeps: ({ search }) => ({ search }),
  loader: async ({ deps }) => {
    const { query, page } = deps.search
    // typed!
  },
})
```

`loaderDeps` tells the router: “re-run loader when search changes.”

---

## 3. `useSearch` explained

```ts
const search = useSearch({ strict: false })
const currentPage = Number((search as any)?.page) || 1
```

### Piece by piece

1. `useSearch` — subscribe to current search object.
2. `strict: false` — don’t require a specific route’s search type (loose).
3. `search` — plain object from URL (after validation when configured).
4. `as any` — TypeScript escape hatch (see module 01).
5. `?.page` — optional chaining.
6. `Number(...)` — coerce string/number to number.
7. `|| 1` — fallback when `NaN` / `0` / `undefined`.

### ADVANCED typed version

```ts
// Inside /demo/strapi components, or:
const { page = 1, query } = useSearch({ from: '/demo/strapi' })
```

Or pass `page` as a prop from the route component that already has typed search.

---

## 4. Updating search

```ts
router.navigate({
  to: '.',
  search: (prev) => ({
    ...prev,
    page: 1,
    query: term || undefined,
  }),
  replace: true,
})
```

Patterns:

- Spread `prev` so you don’t wipe other params.
- Set `query: undefined` to **remove** the key from the URL.
- Reset `page: 1` when the query changes (your Search does this).
- Debounce typing (300ms) to avoid loader thrash.

---

## 5. Pagination algorithm (UI)

Your `getPageNumbers`:

- If `pageCount <= 7` → show all pages.
- Else → first, last, window around current, ellipses.

Disabled states:

```tsx
disabled={currentPage <= 1}
disabled={currentPage >= pageCount}
```

Return `null` when `pageCount <= 1`.

---

## 6. Server-side pagination

```ts
pagination: {
  page: page || 1,
  pageSize: PAGE_SIZE, // 3
}
```

API returns:

```ts
meta.pagination = { page, pageSize, pageCount, total }
```

UI uses `pageCount`; server uses `page` + `pageSize`.

---

## 7. End-to-end sequence

```
User clicks page 3
  → navigate({ search: prev => ({...prev, page: 3}) })
  → URL updates
  → loaderDeps change
  → loader calls getArticlesData({ data: { page: 3, query } })
  → Strapi returns slice + meta
  → list re-renders; Pagination highlights 3
```

---

## Exercises

1. Remove `as any` from Pagination using `from: '/demo/strapi'`.
2. Add `pageSize` to search schema and wire it to `PAGE_SIZE`.
3. Show “Showing X–Y of Z” using `meta.pagination`.
