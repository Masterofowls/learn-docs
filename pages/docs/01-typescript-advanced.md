---
title: "01 typescript advanced"
description: "Documentation: 01 typescript advanced"
---

# 01 — TypeScript Advanced

Grounded in: `src/types/strapi.ts`, `src/components/pagination.tsx`,
`src/data/loaders/articles.ts`.

---

## 1. Values vs types

```ts
const page = 1           // value (exists at runtime)
type Page = number       // type (erased at compile time)

import type { TArticle } from '@/types/strapi'  // type-only import
```

`import type` never emits a require/import in the bundle. Prefer it for types.

---

## 2. Narrowing

TypeScript narrows unions with control flow:

```ts
function handle(status: 'success' | 'empty' | 'error', error?: string) {
  if (status === 'error') {
    // error is still optional — check it
    console.error(error ?? 'unknown')
    return
  }
  // status is 'success' | 'empty' here
}
```

**Discriminated unions** (your blocks):

```ts
type Block = IRichText | IQuote | IMedia | ISlider

switch (block.__component) {
  case 'shared.media':
    // block is IMedia
    return block.file
}
```

The field `__component` is the **discriminant**.

---

## 3. Generics

A generic is a type variable:

```ts
// YOUR APP pattern
export type TStrapiResponseCollection<T> = {
  data: Array<T>
  meta?: { pagination?: TStrapiPagination }
}

// Usage
type ArticlesResponse = TStrapiResponseCollection<TArticle>
```

Rules:

- Name generics `T`, `TData`, `TError`, or domain names (`TArticle`).
- Constrain when needed: `function id<T extends { id: number }>(x: T)`.
- Don’t invent generics until you copy-paste the same shape twice.

---

## 4. `as` assertions (casts)

```ts
// YOUR APP — pagination.tsx / search.tsx
const currentPage = Number((search as any)?.page) || 1
```

| Form | Strength | Risk |
| --- | --- | --- |
| `as Type` | Medium | Lies to compiler if wrong |
| `as any` | Maximum | Disables checking entirely |
| `as unknown as T` | Double lie | Only for bridging bad libs |
| Type guard / Zod | Safe | Preferred |

**Runtime reality:** `as` does nothing at runtime. It does not convert `"2"` to `2`.
That’s why `Number(...)` is still required.

### ADVANCED replacement

On a route with `validateSearch`:

```ts
// Prefer
const { page, query } = Route.useSearch()
// or
const search = useSearch({ from: '/demo/strapi' })
```

---

## 5. Utility types you will use constantly

| Utility | Meaning | Example |
| --- | --- | --- |
| `Partial<T>` | All props optional | Draft forms |
| `Required<T>` | All props required | After validation |
| `Pick<T, K>` | Keep keys | `Pick<TArticle, 'title' \| 'slug'>` |
| `Omit<T, K>` | Drop keys | `Omit<TArticle, 'blocks'>` |
| `Record<K, V>` | Map of keys → values | `Record<string, unknown>` |
| `NonNullable<T>` | Remove null/undefined | `NonNullable<TArticle['cover']>` |
| `ReturnType<F>` | Function return type | Infer loader result |
| `Awaited<T>` | Unwrap Promise | `Awaited<ReturnType<typeof getArticles>>` |

---

## 6. `unknown` vs `any`

- `any`: opt out of the type system.
- `unknown`: “I don’t know yet — must narrow before use.”

```ts
function logError(err: unknown) {
  if (err instanceof Error) console.error(err.message)
  else console.error(String(err))
}
```

Your Strapi loader already does this:

```ts
error instanceof Error ? error.message : 'Failed to connect to Strapi'
```

---

## 7. Const assertions & literal types

```ts
type ThemeMode = 'light' | 'dark' | 'auto'  // ThemeToggle.tsx

const modes = ['light', 'dark', 'auto'] as const
type Mode = (typeof modes)[number]  // 'light' | 'dark' | 'auto'
```

---

## 8. Optional (`?`) vs `| undefined` vs `| null`

| Syntax | Meaning |
| --- | --- |
| `cover?: TImage` | Key may be absent |
| `cover: TImage \| undefined` | Key present, value may be undefined |
| `alternativeText: string \| null` | Explicit null from API (Strapi) |

Match the API. Don’t casually mix `null` and `undefined`.

---

## 9. Satisfies (modern TS)

```ts
const searchSchema = z.object({
  query: z.string().optional(),
  page: z.number().default(1),
}) satisfies z.ZodType<{ query?: string; page: number }>
```

`satisfies` checks compatibility **without widening** the inferred type.

---

## Exercises

1. Replace one `as any` in Pagination with typed `useSearch`.
2. Write `type ArticleCard = Pick<TArticle, 'id' | 'title' | 'cover' | 'slug'>`.
3. Convert a `catch (error: any)` to `unknown` + narrowing.
