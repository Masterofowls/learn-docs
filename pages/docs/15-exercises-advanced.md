---
title: "15 exercises advanced"
description: "Documentation: 15 exercises advanced"
---

# 15 — Advanced Exercises (Capstone)

Complete these in `my-tanstack-app`. Prefer small commits locally when you are
ready (`feat:`, `fix:`, etc.).

---

## Tier A — Type safety

1. Remove every `(search as any)` in `search.tsx` and `pagination.tsx`.
2. Add Zod to `getArticlesData` `.inputValidator`.
3. Add `assertNever` to `block-renderer.tsx`.

## Tier B — Features

4. Add `/demo/strapi/category/$slug` with filtered loader.
5. Show “Showing X–Y of total” under the article grid.
6. Add `pageSize` search param (3 | 6 | 9).
7. Extract `ArticleCard` component + unit-agnostic props typing.

## Tier C — Auth & server

8. Create a POST serverFn stub `bookmarkArticle` that requires Clerk sign-in.
9. Write a logging middleware and register it in `start.ts` (dev only).
10. Document CSRF filter behavior in a code comment above `createCsrfMiddleware`.

## Tier D — Quality

11. Add a Vitest unit test for `getPageNumbers` logic (extract pure function).
12. Add Playwright e2e: search → paginate → open article (against mock or local Strapi).
13. Ensure `pnpm check` / biome passes on touched files.

## Tier E — Architecture writeup

14. Update this Learn library with a short `NOTES.md` of what surprised you.
15. Draw your own sequence diagram for bookmarks + auth.

---

## Definition of done (per exercise)

- [ ] Types compile (`tsc` / IDE clean)
- [ ] Behavior verified in browser
- [ ] No secrets committed
- [ ] Prefer typed APIs over `any`
