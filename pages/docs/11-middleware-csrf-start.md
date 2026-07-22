---
title: "11 middleware csrf start"
description: "Documentation: 11 middleware csrf start"
---

# 11 — Middleware, CSRF & `start.ts`

Grounded in: `src/start.ts` (your focused lines 5–7).

---

## 1. Full file

```ts
import { createCsrfMiddleware, createStart } from '@tanstack/react-start'
import { clerkMiddleware } from '@clerk/tanstack-react-start/server'

const csrfMiddleware = createCsrfMiddleware({
  filter: (context) => context.handlerType === 'serverFn',
})

export const startInstance = createStart(() => ({
  requestMiddleware: [csrfMiddleware, clerkMiddleware()],
}))
```

This is the **Start runtime entry** for cross-cutting request behavior.

---

## 2. What middleware is

Middleware = functions that wrap each request:

```
Request
  → middleware 1
    → middleware 2
      → route loader / serverFn / document
    ← response
  ← response
Response
```

Use for: auth, CSRF, logging, headers, feature flags.

Order in your app:

1. **CSRF** — validate anti-forgery tokens where applicable
2. **Clerk** — establish user session

---

## 3. CSRF explained

**Cross-Site Request Forgery:** attacker site causes the browser to call your
origin with the user’s cookies.

Defense: require a secret **CSRF token** that the attacker’s site cannot read
(SameSite cookies + token header/cookie patterns).

`createCsrfMiddleware` implements that for TanStack Start.

---

## 4. The `filter` option (lines 5–7)

```ts
filter: (context) => context.handlerType === 'serverFn'
```

| Concept | Meaning |
| --- | --- |
| `filter` | Predicate: `true` → run CSRF for this request |
| `context` | Metadata about the current handler |
| `handlerType` | Kind of handler Start is invoking |
| `'serverFn'` | A `createServerFn` call |

So CSRF protection applies to **server functions**, not necessarily every
document navigation.

### Why filter?

- Page GETs for HTML may not need the same CSRF rules.
- Server functions are the RPC surface that mutate or expose privileged data.
- Filtering reduces false positives and overhead.

### Other filter ideas (ADVANCED)

```ts
filter: (ctx) =>
  ctx.handlerType === 'serverFn' && ctx.method !== 'GET'

// or combine with path prefixes when API available in context
```

Always verify against current `@tanstack/react-start` docs for exact `context`
fields — they evolve.

---

## 5. `createStart`

```ts
export const startInstance = createStart(() => ({
  requestMiddleware: [csrfMiddleware, clerkMiddleware()],
}))
```

Factory returns config consumed by the Start/Vite plugin. Export name
`startInstance` is the convention expected by the framework wiring.

---

## 6. Debugging middleware

1. Temporarily log inside a custom middleware (first in the array).
2. Reproduce with a serverFn call from the UI.
3. Confirm Clerk session headers/cookies present when signed in.
4. Confirm CSRF failures return 403-like errors on bad tokens.

---

## Exercises

1. Write in your own words what happens if `filter` always returns `false`.
2. Reorder middleware (Clerk before CSRF) and note any behavior change.
3. Sketch a logging middleware and where you’d insert it in the array.
