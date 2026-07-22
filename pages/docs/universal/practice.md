---
title: "Practice"
description: "Documentation: Practice"
---

# Universal practice prompts

No specific repo required. Use any sandbox (CodeSandbox, StackBlitz, local Vite
app, or pen and paper for conceptual ones).

---

## TypeScript

1. Write `type Product = { id: number; name: string; price: number }` and a
   function `formatPrice(p: Product): string`.
2. Write a generic `ApiResponse<T>` and use it with `Product`.
3. Parse `unknown` JSON with a type guard or Zod into `Product`.
4. Replace an `as any` in a sample with proper typing.

## React

5. Build a `Counter` with `useState`.
6. Build a `Card` that takes `title` and `children`.
7. Render a list of products with stable `key`s.
8. Make a controlled text input (`value` + `onChange`).

## Hooks

9. `useEffect` that sets `document.title` from state.
10. `useEffect` with an event listener and proper cleanup.
11. Extract `useDocumentTitle(title: string)` custom hook.

## Routing concepts

12. On paper, map 5 URLs to page names and mark path vs search params.
13. Design search params for a product list: `q`, `page`, `sort`.
14. Explain when you’d reset `page` to `1`.

## Pagination

15. Write a pure function `getPageNumbers(current, total)` returning numbers and
    `'ellipsis'`.
16. Given `total=95`, `pageSize=10`, compute `pageCount` and the item range for
    page 3.

## API / server

17. Write `fetchProducts(page: number)` using `fetch` + error handling.
18. List which env vars would be public vs secret for a pretend app.
19. Explain the difference between 401 and 403 with examples.

## Auth / CSRF / middleware

20. Diagram login → cookie → later API call.
21. Explain CSRF in your own words to a non-developer.
22. Propose a middleware order for: logging, auth, CSRF, handler.

## Context

23. Implement a tiny `ThemeProvider` with `light`/`dark` toggle.
24. Decide: would “current search text” belong in context, URL, or local state?
    Justify.

---

## Self-check

After a practice item, ask:

- Can I explain it without reading the doc?
- What breaks if I remove the type/check/cleanup?
- Would this still make sense in Next.js *or* Vite *or* TanStack?
