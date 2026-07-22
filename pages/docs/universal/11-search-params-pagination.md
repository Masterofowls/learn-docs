---
title: "11 search params pagination"
description: "Documentation: 11 search params pagination"
---

# 11 — URL search params & pagination (universal)

## Search params as state

Putting filters in the URL:

```
/products?q=shoes&page=2&sort=price
```

Benefits:

- Shareable links
- Back/forward works
- Refresh keeps state
- Server can read them on first request (SSR)

## Reading search params

Conceptually:

```ts
const page = Number(urlSearchParams.get('page') ?? '1')
const q = urlSearchParams.get('q') ?? ''
```

Framework hooks wrap this (`useSearchParams`, `useSearch`, …).

## Updating without losing other params

Always merge:

```ts
// conceptual
setSearch((prev) => ({ ...prev, page: 3 }))
```

When the query text changes, usually **reset page to 1**.

## Pagination concepts

| Term | Meaning |
| --- | --- |
| `page` | Current page index (often 1-based in UIs) |
| `pageSize` / `limit` | Items per page |
| `pageCount` | Total pages |
| `total` | Total items |
| `offset` | Skip N items (offset = (page-1)*pageSize) |

### UI responsibilities

- Disable Previous on page 1
- Disable Next on last page
- Optionally show ellipses for many pages
- Keep current filters when changing page

### Server responsibilities

- Accept `page` + `pageSize`
- Return items slice + totals/meta
- Validate inputs (reject page < 1, huge pageSize)

## Debouncing search input

Don’t hit the API on every keypress. Wait ~200–400ms after typing stops, then
update the URL / fetch.

## Validation

Parse search params with a schema library (Zod, Yup, Valibot) so `"abc"` can’t
silently become `page=NaN`.
