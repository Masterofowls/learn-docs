---
title: "03 react components props"
description: "Documentation: 03 react components props"
---

# 03 — React Components, Props & Children

Grounded in: `Header.tsx`, `__root.tsx`, `pagination.tsx`, Clerk provider,
`block-renderer.tsx`.

---

## 1. Component = function returning UI

```tsx
export function Pagination({ pageCount, className = '' }: PaginationProps) {
  // hooks + logic
  return <nav>...</nav>
}
```

Rules:

- Name in `PascalCase`.
- One primary responsibility per component.
- Prefer **named exports** for reusable UI (`Pagination`); default export is OK
  for route-level or integration wrappers (`Header`, Clerk provider).

---

## 2. Props deep dive

```ts
interface PaginationProps {
  pageCount: number      // required
  className?: string     // optional
}

export function Pagination({ pageCount, className = '' }: PaginationProps) {
```

### Destructuring + defaults

`className = ''` is a **default parameter**. If caller omits it, you get `''`.

### Spreading

```tsx
return <RichText {...block} />
```

Equivalent to passing every key of `block` as a prop. Only spread when the
target’s props match the object shape.

### Callback props

```tsx
<button onClick={() => handlePageChange(page)}>
```

Pass functions as props for “tell parent something happened” patterns.
Your pagination keeps navigation inside the child (URL-driven) — also valid.

---

## 3. `children` and composition

```tsx
function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <body>
      <ClerkProvider>
        <Header />
        {children}
        <Footer />
      </ClerkProvider>
    </body>
  )
}
```

**Composition > configuration:** wrap children instead of adding 20 boolean props.

```tsx
// Composition
<Show when="signed-in">
  <SignedInGreeting />
</Show>
```

`React.ReactNode` accepts elements, strings, numbers, arrays, `null`, `undefined`,
booleans (ignored).

### `PropsWithChildren`

```ts
import type { PropsWithChildren } from 'react'

type PanelProps = PropsWithChildren<{ title: string }>

function Panel({ title, children }: PanelProps) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  )
}
```

---

## 4. `React.FC` — why your app avoids it

```tsx
// Older style — avoid for new code
const Foo: React.FC<{ title: string }> = ({ title }) => <h1>{title}</h1>
```

Problems historically:

- Implicit `children` (confusing).
- Weaker generic inference with some patterns.
- Extra noise.

**Modern style (your project):**

```tsx
export function Foo({ title }: { title: string }) {
  return <h1>{title}</h1>
}
```

---

## 5. Keys in lists

```tsx
{articles.map((article: TArticle) => (
  <Link key={article.id} to="..." params={{ articleId: article.documentId }}>
```

- `key` must be stable and unique among siblings.
- Prefer domain ids over array index (index OK only for static lists).
- Your blocks use composite keys: `` `${block.__component}-${block.id}-${index}` ``.

---

## 6. Conditional rendering

```tsx
{status === 'error' && <ConnectionError error={error} />}
{status === 'empty' && <NoArticlesFound query={query} />}
{status === 'success' && (<>...</>)}
{pageCount <= 1 ? null : <nav>...</nav>}
```

Return `null` from a component to render nothing (`Pagination` when one page).

---

## 7. Controlled vs uncontrolled inputs

Your `Search` is **uncontrolled** with `defaultValue` from URL:

```tsx
<input
  defaultValue={(search as any)?.query || ''}
  onChange={(e) => handleSearch(e.target.value)}
/>
```

| Mode | Value source | Use when |
| --- | --- | --- |
| Controlled | `value={state}` + `onChange` | Live validation, React is source of truth |
| Uncontrolled | `defaultValue` + refs/events | URL/debounced search (your case) |

---

## Exercises

1. Extract an `ArticleCard` component from `demo/strapi.tsx`.
2. Add an optional `onPageChange?: (page: number) => void` to Pagination and
   call it after navigate.
3. Rewrite Clerk provider props using `PropsWithChildren`.
