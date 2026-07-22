---
title: "12 getting data"
description: "Documentation: 12 getting data"
---

# 12 — Getting data from the server

## The simple story

1. The page needs articles.
2. A **loader** (in the route file) asks for them.
3. A **server function** runs safely on the server.
4. It talks to **Strapi** (the CMS that stores articles).
5. The page receives the list and draws cards.

```
Page loader → getArticlesData (server) → Strapi → articles → UI
```

## Where to look

| Step | File |
| --- | --- |
| Page + loader | `src/routes/demo/strapi.tsx` |
| Server functions | `src/data/loaders/articles.ts` |
| Nice grouped API | `src/data/loaders/index.ts` |
| Types | `src/types/strapi.ts` |

## What is an API?

API = “a menu of requests you can make.”

- “Give me page 2 of articles matching react”
- Strapi answers with JSON data
- Your types describe that JSON

## Server function (idea only)

```ts
export const getArticlesData = createServerFn({ method: 'GET' })
  .handler(async ({ data }) => {
    // runs on the server — good place for secrets & DB/CMS calls
    return getArticles(data?.page, data?.category, data?.query)
  })
```

You call it from the loader almost like a normal async function.

## Success / empty / error

The Strapi page doesn’t always assume success. It uses a `status`:

- `success` → show cards
- `empty` → “no articles” message
- `error` → “can’t connect — is Strapi running?”

That’s beginner-friendly UI design: plan for failure.

## Try this

Read the top of `demo/strapi.tsx` (`loader` function) and match each `return`
to the three statuses above.

→ Next: [13 — Login simple](./13-login-simple/)
