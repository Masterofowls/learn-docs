---
title: "Try this checklist"
description: "Documentation: Try this checklist"
---

# Try-this checklist

Print or tick these off. Each item is small on purpose.

## Day 1 — See it work

- [ ] Run `pnpm dev` and open `http://localhost:3000`
- [ ] Change the home page `<h1>` text and see it update
- [ ] Change a word in `Footer.tsx`
- [ ] Click Home → About → Home using the header

## Day 2 — Components

- [ ] Find three self-closing tags in `pagination.tsx`
- [ ] Find where `Pagination` receives `pageCount`
- [ ] Find `{children}` in `__root.tsx` and explain it in one sentence
- [ ] Toggle Light / Dark / Auto in the header

## Day 3 — TypeScript comfort

- [ ] Open `types/strapi.ts` and list 5 fields on `TArticle`
- [ ] Explain `cover?:` in your own words
- [ ] Find one `import type` in the project
- [ ] Read `(search as any)?.page` and rewrite it in plain English

## Day 4 — Routing

- [ ] Map 4 route files to their URLs on paper
- [ ] Add a temporary `/hello` page and link it
- [ ] Open an article link from Strapi demo (if data works)
- [ ] Notice `$articleId` in the filename

## Day 5 — Search & pages

- [ ] Type in the Strapi search box; watch the URL `query=`
- [ ] Click page 2 (if available); watch `page=`
- [ ] Manually edit `?page=1` in the address bar
- [ ] Find `router.navigate` in `pagination.tsx`

## Day 6 — Data & auth

- [ ] Trace `getArticlesData` from route → `articles.ts`
- [ ] Open `/demo/clerk` and note signed-out vs signed-in UI
- [ ] Read `start.ts` and explain CSRF `filter` in one sentence
- [ ] Skim `vite.config.ts` plugin names without memorizing

## Weekend bonus

- [ ] Finish beginners guides 01–16
- [ ] Skim advanced module [07 — search params](../07-search-params-pagination/)
- [ ] Do Tier A exercise #1 from [15 — advanced exercises](../15-exercises-advanced/)
  (remove `as any` from Pagination) — only if you feel ready

---

**Rule:** if something breaks and you’re stuck more than 15 minutes, undo your
last change and re-read the matching beginner guide.
