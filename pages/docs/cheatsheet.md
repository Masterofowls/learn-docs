---
title: "Cheatsheet"
description: "Documentation: Cheatsheet"
---

# Cheatsheet

## TypeScript

```ts
type T = { id: number; name?: string }
interface Props { pageCount: number; className?: string }
value as Type          // assertion (no runtime effect)
(obj as any)?.page     // escape hatch — prefer typed useSearch
T | null               // nullish from APIs
Array<T> / T[]
Partial<T> Pick<T,K> Omit<T,K> Record<K,V>
import type { TArticle } from '@/types/strapi'
```

## React

```tsx
function Cmp({ a, children }: PropsWithChildren<{ a: string }>) {
  const [x, setX] = useState(0)
  useEffect(() => { /* side effect */; return () => {} }, [x])
  return <div className="">{children}<Img /></div>
}
```

## TanStack Router

```ts
createFileRoute('/path')({ component, validateSearch, loader, loaderDeps })
useSearch({ from: '/demo/strapi' })
useRouter().navigate({ to: '.', search: (p) => ({ ...p, page }), replace: true })
<Link to="/demo/strapi/$articleId" params={{ articleId }} />
```

## Server

```ts
createServerFn({ method: 'GET' })
  .inputValidator(schema.parse)
  .handler(async ({ data }) => { ... })
```

## start.ts

```ts
createCsrfMiddleware({
  filter: (ctx) => ctx.handlerType === 'serverFn',
})
createStart(() => ({ requestMiddleware: [csrf, clerkMiddleware()] }))
```

## Commands

```bash
pnpm dev                 # :3000
pnpm build
pnpm generate-routes
pnpm check               # biome
```

## Project map

```
routes/__root.tsx     shell + providers
routes/*.tsx          pages
components/           UI
data/loaders/         server functions
types/                DTOs
integrations/         Clerk, Query
start.ts              middleware
router.tsx            router factory
vite.config.ts        build plugins
```
