---
title: "10 types simple"
description: "Documentation: 10 types simple"
---

# 10 — Types and interfaces (simple)

## Why bother?

Without types, a typo like `article.tittle` might fail only when someone clicks.
With types, the editor warns you immediately.

## `type` — name a shape

```ts
export type TArticle = {
  id: number
  title: string
  description: string
}
```

Read it as: “An article is an object with these fields.”

## `interface` — also a shape (often for props)

```ts
interface PaginationProps {
  pageCount: number
  className?: string
}
```

For beginners: **`type` and `interface` are both “describe an object.”**  
In your app, data models often use `type`, component props often use `interface`.

## Optional fields

```ts
cover?: TImage
```

The `?` means “cover might not be there.” So you write:

```tsx
article.cover?.url
```

(the `?.` avoids crashing if cover is missing)

## Lists

```ts
articles: TArticle[]
// or
articles: Array<TArticle>
```

Means “a list of articles.”

## Union = one of several

```ts
type Block = IRichText | IQuote | IMedia | ISlider
```

A block is **one** of those kinds. The app checks `__component` to decide which
React piece to draw (`block-renderer.tsx`).

## Try this

Open `src/components/blocks/media.tsx`. Read `IMedia`. Notice
`__component: 'shared.media'` — that fixed text tells the app “this is a media
block.”

→ Next: [11 — Folders and imports](./11-folders-and-imports/)
