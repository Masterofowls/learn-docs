---
title: "14 data flow deep dive"
description: "Documentation: 14 data flow deep dive"
---

# 14 — Data Flow Deep Dive (Articles)

Trace one feature end-to-end: **Strapi article list with search + pagination**.

---

## 1. Actors

| Actor | File |
| --- | --- |
| Route | `src/routes/demo/strapi.tsx` |
| Search UI | `src/components/search.tsx` |
| Pagination UI | `src/components/pagination.tsx` |
| Facade | `src/data/loaders/index.ts` |
| Server functions | `src/data/loaders/articles.ts` |
| Types | `src/types/strapi.ts` |
| Image | `src/components/strapi-image.tsx` |

---

## 2. Sequence (happy path)

```
1. Browser: GET /demo/strapi?query=react&page=2
2. Start middleware: CSRF (if serverFn later) + Clerk
3. Router matches /demo/strapi
4. Zod validateSearch → { query: 'react', page: 2 }
5. loaderDeps → { search }
6. loader:
     strapiApi.articles.getArticlesData({ data: { query, page } })
7. createServerFn handler → getArticles(2, undefined, 'react')
8. Strapi SDK find({ filters, pagination, populate })
9. Return { data: TArticle[], meta: { pagination } }
10. loader maps to LoaderResult { status: 'success', articles, meta }
11. RouteComponent renders grid + Pagination
12. Client hydrates; Search shows defaultValue from URL
```

---

## 3. User types in Search

```
onChange → debounced 300ms
  → navigate({ search: prev => ({ ...prev, page: 1, query }) })
  → URL updates
  → loader re-runs
  → new articles
```

Why reset page to 1? Page 5 of old query may not exist for new query.

---

## 4. User clicks page 3

```
Pagination handlePageChange(3)
  → navigate({ search: prev => ({ ...prev, page: 3 }), replace: true })
  → loader re-runs with page 3
  → currentPage from useSearch highlights button 3
```

`replace: true` avoids flooding history with every page click (trade-off vs
back-through-pages).

---

## 5. Empty & error branches

| Condition | status | UI |
| --- | --- | --- |
| No `response.data` | `empty` | NoArticlesFound / instructions |
| `data.length === 0` | `empty` | “No results” if query set |
| `catch` | `error` | ConnectionError + Strapi start steps |

---

## 6. Detail page handoff

```tsx
<Link
  to="/demo/strapi/$articleId"
  params={{ articleId: article.documentId }}
>
```

Detail route loads one article via `getArticleByIdData` / slug helpers and
renders `BlockRenderer` for dynamic zones.

---

## 7. Performance notes

- `PAGE_SIZE = 3` keeps payloads small for demos.
- `populate` increases payload — only request needed relations.
- Debounce search to cut Strapi QPS.
- Prefetch on `Link` intent for detail pages.

---

## 8. Security notes

- Server functions are the trust boundary.
- Don’t expose Strapi admin tokens to the client.
- CSRF middleware covers serverFn surface.
- Auth checks belong in mutating handlers.

---

## Exercises

1. Add category filter chips that set `search.category`.
2. Prefetch article detail on card hover.
3. Add skeleton `pendingComponent` on the Strapi route.
