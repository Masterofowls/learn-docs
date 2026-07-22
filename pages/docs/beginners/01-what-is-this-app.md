---
title: "01 what is this app"
description: "Documentation: 01 what is this app"
---

# 01 — What is this app?

## In one sentence

You have a **website project** built with **React** (for the screens) and
**TypeScript** (for safer code), plus tools for pages, login, and blog articles.

## The restaurant analogy

Think of a restaurant:

| Restaurant | Your app |
| --- | --- |
| Menu / rooms | **Pages** (`/`, `/about`, `/demo/strapi`) |
| Waiter taking orders | **Router** (decides which page to show) |
| Kitchen | **Server** (fetches articles, checks login) |
| Recipe cards | **Components** (Header, Pagination, buttons) |
| Ingredients list | **Types** (what an “article” looks like) |
| Front door lock | **Clerk** (who is signed in) |
| Blog fridge in the back | **Strapi** (stores articles) |

You don’t need to understand the whole kitchen on day one. Start with the dining
room (pages you can see).

## Where the important files live

Open the folder `my-tanstack-app`, then `src`:

```
src/
  routes/          ← pages (URLs)
  components/      ← reusable UI pieces
  data/            ← how we fetch articles
  types/           ← shapes of data
  integrations/    ← Clerk login, React Query
  start.ts         ← security / login setup for the server
  router.tsx       ← wires all pages together
```

## What you will learn next

How to **run** the app and see it in the browser.

→ Next: [02 — Open and run](./02-open-and-run/)
