---
title: "16 context and providers"
description: "Documentation: 16 context and providers"
---

# 16 — Context & providers (universal)

## The problem context solves

Prop drilling:

```
App → Layout → Page → Sidebar → UserMenu → Avatar
```

If only `Avatar` needs `user`, passing `user` through every layer is noisy.

## React context

```tsx
const UserContext = createContext<User | null>(null)

function UserProvider({ children }: { children: React.ReactNode }) {
  const user = useCurrentUser() // whatever loads the user
  return <UserContext.Provider value={user}>{children}</UserContext.Provider>
}

function Avatar() {
  const user = useContext(UserContext)
  if (!user) return null
  return <img src={user.avatarUrl} alt="" />
}
```

**Provider** supplies a value. **Consumers** read it via `useContext` or a
custom hook.

## When to use context

Good fits: theme, auth session, locale, dependency injection of services.

Avoid for: high-frequency values that change every keystroke (can re-render
large trees) — prefer local state, or split contexts carefully.

## Provider nesting

```tsx
<AuthProvider>
  <ThemeProvider>
    <QueryProvider>
      <App />
    </QueryProvider>
  </ThemeProvider>
</AuthProvider>
```

Order matters when one provider depends on another.

## Not only React

Other “context” ideas:

- **Request context** on servers (user id, request id, locale)
- **Router context** (shared services for route loaders)

Same English word; different mechanisms. Always check which one docs mean.

## Alternatives

| Need | Option |
| --- | --- |
| Deep prop avoid | Context |
| Server/async cache | React Query / SWR |
| URL state | Search params |
| Complex global client state | Zustand / Redux / Jotai (when justified) |
