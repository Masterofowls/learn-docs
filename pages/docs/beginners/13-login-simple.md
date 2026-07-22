---
title: "13 login simple"
description: "Documentation: 13 login simple"
---

# 13 — Login (Clerk) — simple view

## What Clerk does for you

Clerk handles:

- Sign up / sign in screens
- “Who is the current user?”
- Session cookies / tokens
- Account menu in the header

You don’t build password forms from scratch in the demo.

## Where it shows up

| Piece | File |
| --- | --- |
| Wrap the app | `integrations/clerk/provider.tsx` + `__root.tsx` |
| Header button | `integrations/clerk/header-user.tsx` |
| Demo page | `routes/demo/clerk.tsx` |
| Server check | `clerkMiddleware()` in `start.ts` |

## UI pattern you’ll see

```tsx
<Show when="signed-out">
  <SignIn />
</Show>

<Show when="signed-in">
  <SignedInGreeting />
</Show>
```

Plain English: show sign-in **or** welcome — depending on login state.

```tsx
const { user } = useUser()
```

Gives you the signed-in user’s info (name, email, image).

## Security in one sentence

Hiding a button in the UI is nice. **Checking on the server** is what actually
protects data.

## Try this

1. Open `/demo/clerk`.
2. Sign in (if Clerk keys are configured in your `.env.local`).
3. Watch the header avatar / menu change.

If Clerk isn’t configured yet, the page may error — that’s an env setup issue,
not your React skills.

→ Next: [14 — What start.ts does](./14-start-ts-simple/)
