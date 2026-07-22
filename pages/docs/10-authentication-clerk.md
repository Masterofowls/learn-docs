---
title: "10 authentication clerk"
description: "Documentation: 10 authentication clerk"
---

# 10 — Authentication with Clerk

Grounded in: `integrations/clerk/*`, `routes/demo/clerk.tsx`, `start.ts`,
`__root.tsx`.

---

## 1. Auth responsibilities

| Layer | Job |
| --- | --- |
| Clerk hosted UI | Sign-in/up, OAuth, sessions |
| `ClerkProvider` | React context for auth state |
| `clerkMiddleware` | Validate session on server requests |
| Your UI | Show/hide content (`Show`, `useUser`) |
| Your serverFns | Authorize sensitive actions |

Never trust the client alone for authorization.

---

## 2. Provider wiring

```tsx
// integrations/clerk/provider.tsx
export default function AppClerkProvider({
  children,
}: {
  children: React.ReactNode
}) {
  return <ClerkProvider>{children}</ClerkProvider>
}

// __root.tsx
<ClerkProvider>
  <Header />
  {children}
  <Footer />
</ClerkProvider>
```

Everything under the provider can call Clerk hooks.

---

## 3. UI patterns

```tsx
<Show when="signed-out">
  <SignIn routing="hash" />
</Show>

<Show when="signed-in">
  <SignedInGreeting />
</Show>
```

```tsx
const { user } = useUser()
const email = user.primaryEmailAddress?.emailAddress
```

Header uses `ClerkHeader` for account menu / avatar.

`routing="hash"` keeps Clerk’s internal screens on hash routes — useful inside
a demo page without fighting the file router.

---

## 4. Server middleware

```ts
export const startInstance = createStart(() => ({
  requestMiddleware: [csrfMiddleware, clerkMiddleware()],
}))
```

`clerkMiddleware()` attaches auth to the Start request context so server code
can read the session.

---

## 5. Protecting server functions (ADVANCED pattern)

Conceptual pattern (adapt to Clerk’s Start helpers as you version-pin):

```ts
export const deleteArticle = createServerFn({ method: 'POST' })
  .handler(async () => {
    // 1. Read auth from server context / auth() helper
    // 2. If no user → throw redirect or 401
    // 3. If user lacks role → 403
    // 4. Perform mutation
  })
```

UI hiding a button is UX; server check is security.

---

## 6. Env & secrets

Typical Clerk vars (names may vary by setup):

- Publishable key → client OK
- Secret key → **server only** (never commit)

Use `.env.local` + `.env.example` (no secrets in git).

---

## 7. Auth vs CSRF

- **Auth:** who is the user?
- **CSRF:** is this request intentionally from our app?

You need both for cookie-based sessions on mutating requests.

---

## Exercises

1. Hide the Strapi “create” instructions unless signed in (UI only).
2. Gate a demo serverFn behind “must be signed in.”
3. Read Clerk docs for organization roles; sketch how you’d add `admin` checks.
