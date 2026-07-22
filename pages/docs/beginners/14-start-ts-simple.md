---
title: "14 start ts simple"
description: "Documentation: 14 start ts simple"
---

# 14 — What `start.ts` does (beginner)

Open `src/start.ts` — it’s short on purpose.

```ts
const csrfMiddleware = createCsrfMiddleware({
  filter: (context) => context.handlerType === 'serverFn',
})

export const startInstance = createStart(() => ({
  requestMiddleware: [csrfMiddleware, clerkMiddleware()],
}))
```

## Plain English

Before your app handles certain requests, it runs **checkpoints** (middleware):

1. **CSRF check** — “Is this request really from our site, not a sneaky other site?”
2. **Clerk check** — “Is someone logged in? Who?”

## What is `filter`?

```ts
filter: (context) => context.handlerType === 'serverFn'
```

Means:

> Only use the CSRF checkpoint when the request is for a **server function**.

Other kinds of requests can skip that particular check.

`serverFn` = those `createServerFn` helpers in `articles.ts`.

## Do I need to edit this file often?

No. Beginners rarely change `start.ts`. Know that it exists and that it’s about
**security + auth on the server**.

## Try this

Read the file out loud in your own words. If you can explain it to a friend in
two sentences, you understand enough for now.

→ Next: [15 — Server, ports, and build](./15-server-and-ports/)
