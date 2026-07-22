---
title: "11 folders and imports"
description: "Documentation: 11 folders and imports"
---

# 11 — Folders, `index.ts`, and imports

## Import = borrow code from another file

```ts
import { Pagination } from '@/components/pagination'
```

Means: “From the pagination file, give me `Pagination`.”

## What is `@/`?

A shortcut for the `src` folder.

```ts
import type { TArticle } from '@/types/strapi'
// same idea as: from src/types/strapi
```

## What is `index.ts`?

A folder’s “front desk.”

Open `src/components/blocks/index.ts`:

```ts
export { BlockRenderer } from './block-renderer'
export { Media } from './media'
// ...
```

So other files can write:

```ts
import { BlockRenderer } from '@/components/blocks'
```

instead of the longer path to `block-renderer`.

People call this a **barrel file**.

## Same idea for data

`src/data/loaders/index.ts` exports `strapiApi` — one object with article
helpers grouped together.

## Default export vs named export

```ts
export function Pagination() {}     // named — import { Pagination }
export default function Header() {} // default — import Header from '...'
```

Your project mixes both. Match whatever the file already uses.

## Try this

Open `block-renderer.tsx` and `blocks/index.ts`. See how `BlockRenderer` is
exported from the file, then re-exported from `index.ts`.

→ Next: [12 — Getting data](./12-getting-data/)
