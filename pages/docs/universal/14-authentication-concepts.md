---
title: "14 authentication concepts"
description: "Documentation: 14 authentication concepts"
---

# 14 — Authentication concepts (universal)

## Auth vs authZ

| Term | Question |
| --- | --- |
| **Authentication** | Who are you? |
| **Authorization** | What are you allowed to do? |

Login proves identity. Permissions decide access.

## Common approaches

| Approach | Idea |
| --- | --- |
| Session cookies | Server stores session; browser sends cookie |
| JWT / bearer tokens | Client sends token each request |
| OAuth / social login | “Sign in with Google” etc. via a provider |
| Magic links / OTP | Email/SMS codes |

Products like **Clerk**, Auth0, Supabase Auth, NextAuth/Auth.js wrap these.

## Typical login flow (cookie session)

```
1. User submits credentials / OAuth
2. Auth service verifies
3. Browser receives session cookie
4. Later requests include cookie automatically
5. Server middleware reads session → user id
6. UI shows signed-in state
```

## Frontend vs backend checks

- Frontend: hide buttons, redirect to login (**UX only**)
- Backend: reject unauthorized API calls (**real security**)

Never rely on “the button isn’t visible” as protection.

## Protecting APIs

```
Request
  → extract session/token
  → if missing/invalid → 401
  → if user lacks role/permission → 403
  → otherwise handle request
```

## User object (conceptual)

```ts
type AuthUser = {
  id: string
  email: string
  roles?: string[]
}
```

UI may read `user` from a hook/provider; server must re-verify.

## Secrets

- Publishable/public keys may ship to the client
- Secret keys stay on the server
- Rotate keys if leaked
