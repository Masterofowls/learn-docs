---
title: "15 middleware csrf filters"
description: "Documentation: 15 middleware csrf filters"
---

# 15 — Middleware, CSRF & filters (universal)

## Middleware

**Middleware** is code that runs around a request before (and sometimes after)
your main handler:

```
Request
  → logging middleware
  → auth middleware
  → CSRF middleware
  → route / API handler
  ← response
```

Used for: auth, CSRF, CORS, rate limits, headers, feature flags, logging.

Order matters. Example: parse cookies → authenticate → authorize → handler.

## Filters / matchers

Many frameworks let middleware run only on some routes:

```ts
// conceptual
filter: (ctx) => ctx.path.startsWith('/api')
// or
matcher: ['/dashboard/:path*', '/api/:path*']
```

Or only for certain handler kinds (e.g. RPC/server functions, not static files).

A **filter** is usually a function returning `true`/`false`: apply or skip.

## CSRF (Cross-Site Request Forgery)

### The problem

You’re logged into `bank.example`. A malicious page causes your browser to
submit a request to `bank.example` **with your cookies**. The bank might think
you intended it.

### The defense idea

Require a secret **CSRF token** (or strict SameSite cookie strategies + other
protections) that the attacker’s site cannot read or forge.

### When it matters most

Cookie-based sessions + state-changing requests (`POST`/`PUT`/`DELETE`).

### Relation to auth

- Auth answers: “who is this?”
- CSRF answers: “did this browser request originate from our app intentionally?”

You often need both.

## Practical checklist

1. Use framework CSRF helpers when available
2. Don’t disable CSRF “to make demos easier” on real mutations
3. Prefer same-site cookies + CSRF tokens for browser cookie auth
4. For bearer tokens in `Authorization` headers (not cookies), CSRF risk differs —
   still follow current OWASP guidance for your setup
