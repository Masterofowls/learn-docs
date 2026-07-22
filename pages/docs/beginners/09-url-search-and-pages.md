---
title: "09 url search and pages"
description: "Documentation: 09 url search and pages"
---

# 09 — URLs, search, and page numbers

## Two parts of a web address

```
http://localhost:3000/demo/strapi?query=react&page=2
                      └─ path ─┘  └─ search (query string) ─┘
```

- **Path** — which page (`/demo/strapi`)
- **Search** — extra options (`query`, `page`)

Search is perfect for filters and pagination because:

- You can copy the link to a friend
- Back button works
- Refresh keeps your place

## useSearch — read the URL options

In `pagination.tsx` / `search.tsx`:

```ts
const search = useSearch({ strict: false })
const currentPage = Number((search as any)?.page) || 1
```

Friendly translation:

1. Read the search object from the URL.
2. Look for `.page`.
3. Turn it into a number.
4. If missing/broken, use `1`.

`as any` is a shortcut that turns off TypeScript checking for that bit. It’s
OK while learning; later you’ll use a typed version.

## Changing the page number

When you click “Next”, the app does something like:

```ts
router.navigate({
  to: '.',
  search: (prev) => ({ ...prev, page }),
  replace: true,
})
```

Friendly translation:

- Stay on this page path (`.`)
- Keep old search options (`...prev`)
- Set `page` to the new number
- Don’t spam the browser history (`replace`)

Then the **loader** fetches the right articles for that page.

## Search box

Typing in Search waits 300ms (debounce), then updates `query` in the URL and
resets to page 1.

## Try this

1. Run the app and open `/demo/strapi` (Strapi may need to be running for data).
2. Manually change the address bar to `?page=2` and press Enter.
3. Watch whether the pager highlights page 2.

→ Next: [10 — Types and interfaces](./10-types-simple/)
