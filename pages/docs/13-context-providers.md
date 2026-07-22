---
title: "13 context providers"
description: "Documentation: 13 context providers"
---

# 13 — Context & Providers

Grounded in: `router.tsx`, `__root.tsx`, `integrations/tanstack-query/root-provider.tsx`,
Clerk provider.

---

## 1. Two different “contexts”

| Kind | Mechanism | Your usage |
| --- | --- | --- |
| **React Context** | `createContext` / Provider components | `ClerkProvider` |
| **Router context** | TanStack Router `context` option | `{ queryClient }` |

Same English word; different systems.

---

## 2. React context (providers)

```tsx
<ClerkProvider>
  {children}
</ClerkProvider>
```

- Put providers high in the tree (`__root` shell).
- Children call hooks (`useUser`) to read.
- Avoid huge “god” contexts; split by domain (auth, theme, query).

Prop drilling alternative:

```
Root → Header → ... → deep child needing user
```

Provider avoids passing `user` through every layer.

---

## 3. Router context

```ts
// integrations/tanstack-query/root-provider.tsx
export function getContext() {
  const queryClient = new QueryClient()
  return { queryClient }
}

// router.tsx
const context = getContext()
createTanStackRouter({ routeTree, context, ... })

// __root.tsx
interface MyRouterContext {
  queryClient: QueryClient
}
createRootRouteWithContext<MyRouterContext>()({ ... })
```

Loaders can use `context.queryClient` for prefetching / dehydrating cache
(with SSR query integration).

### Module augmentation

```ts
declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
```

Locks Link/navigate types to your router instance.

---

## 4. Provider nesting order

Typical:

```tsx
<html>
  <body>
    <ClerkProvider>           {/* auth */}
      <Header />
      {children}              {/* routes — may use Query via router */}
      <Footer />
      <Devtools />
    </ClerkProvider>
    <Scripts />
  </body>
</html>
```

Order matters when providers depend on each other (e.g. query needs auth token).

---

## 5. When not to use context

- Data only needed by one page → loader / props
- Parent↔child communication one level deep → props
- URL state → search params

Context is for **wide, cross-cutting** concerns.

---

## Exercises

1. Diagram provider order in `__root.tsx`.
2. Pass `queryClient` usage: find `setupRouterSsrQueryIntegration` and summarize.
3. Create a tiny `DebugProvider` that exposes `env` label via context.
