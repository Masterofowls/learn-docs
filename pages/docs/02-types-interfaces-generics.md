---
title: "02 types interfaces generics"
description: "Documentation: 02 types interfaces generics"
---

# 02 — Types, Interfaces & Generics

Grounded in: `src/types/strapi.ts`, `src/components/blocks/*`.

---

## 1. When to use `type` vs `interface`

| Prefer `type` | Prefer `interface` |
| --- | --- |
| Unions / intersections | Object props for components |
| Mapped / conditional types | Declaration merging (rare in apps) |
| API DTOs (`TArticle`) | Public component contracts |

Your convention:

```ts
// types/strapi.ts — data models as type
export type TArticle = { id: number; title: string; /* ... */ }

// pagination.tsx — props as interface
interface PaginationProps {
  pageCount: number
  className?: string
}
```

Both are fine. **Consistency inside a domain beats purity.**

---

## 2. Naming conventions in your app

| Prefix | Used for | Example |
| --- | --- | --- |
| `T` | Domain / API types | `TArticle`, `TImage` |
| `I` | Block component shapes | `IMedia`, `IQuote` |
| No prefix | Props / local | `PaginationProps`, `LoaderResult` |

---

## 3. Modeling API responses

```ts
export type TStrapiResponseCollection<T> = {
  data: Array<T>
  meta?: {
    pagination?: TStrapiPagination
  }
}

export type TStrapiPagination = {
  page: number
  pageSize: number
  pageCount: number
  total: number
}
```

**Pattern:** wrap payloads in generic envelopes so one helper types every
collection.

---

## 4. Discriminated unions (blocks)

```ts
export interface IMedia {
  __component: 'shared.media'  // literal type — discriminant
  id: number
  file?: TImage
}

export type Block = IRichText | IQuote | IMedia | ISlider
```

### Exhaustiveness check (ADVANCED)

```ts
function assertNever(x: never): never {
  throw new Error(`Unexpected: ${JSON.stringify(x)}`)
}

function renderBlock(block: Block) {
  switch (block.__component) {
    case 'shared.rich-text':
      return <RichText {...block} />
    case 'shared.quote':
      return <Quote {...block} />
    case 'shared.media':
      return <Media {...block} />
    case 'shared.slider':
      return <Slider {...block} />
    default:
      return assertNever(block) // compile error if a case is missing
  }
}
```

Your current code uses `console.warn` + `(block as any)` — fine for demos;
`assertNever` is the production upgrade.

---

## 5. Readonly props

```ts
export function Media({ file }: Readonly<IMedia>) { /* ... */ }
export function BlockRenderer({ blocks }: Readonly<BlockRendererProps>) {}
```

`Readonly<T>` makes props shallow-readonly. Signals “don’t mutate props.”
Deep freeze needs libraries or `ReadonlyDeep` patterns.

---

## 6. Index signatures & records

```ts
const filterConditions: Array<Record<string, unknown>> = []
```

`Record<string, unknown>` = object with string keys and unknown values — good
for building Strapi filter JSON dynamically.

---

## 7. Module augmentation (router Register)

```ts
// router.tsx
declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
```

This **augments** the library’s `Register` interface so `Link`, `useRouter`,
etc. know *your* route tree types. Advanced TypeScript feature used by TanStack.

---

## Exercises

1. Add a new block type `ICode` and extend `Block` + `BlockRenderer`.
2. Create `type TArticleListItem = Omit<TArticle, 'blocks'>`.
3. Add `assertNever` to `block-renderer.tsx` and confirm TS errors if you omit a case.
