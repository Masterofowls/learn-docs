---
title: "08 modules barrels paths"
description: "Documentation: 08 modules barrels paths"
---

# 08 — Modules, Barrels & Paths

Grounded in: `components/blocks/index.ts`, `data/loaders/index.ts`,
`package.json` imports, `tsconfig.json`.

---

## 1. ES modules

```ts
import { Pagination } from '@/components/pagination'
export function Media() { /* ... */ }
export type { Block }
```

| Keyword | Meaning |
| --- | --- |
| `import` | Bring binding in |
| `export` | Make binding public |
| `export type` | Type-only export |
| `import type` | Type-only import |
| `default export` | One unnamed main export per module |

Your `package.json` has `"type": "module"` → native ESM.

---

## 2. Barrel files (`index.ts`)

```ts
// components/blocks/index.ts
export { BlockRenderer } from './block-renderer'
export type { Block } from './block-renderer'
export { Media } from './media'
export type { IMedia } from './media'
```

```ts
// data/loaders/index.ts
export const strapiApi = {
  articles: { getArticlesData, getArticleByIdData, getArticleBySlugData },
}
```

### Pros

- Clean public API for a folder
- Hide internal file layout

### Cons

- Circular imports if barrels re-export carelessly
- Can hurt tree-shaking if overused (usually fine for app code)

**Rule:** barrels at feature boundaries (`blocks/`, `loaders/`), not every folder.

---

## 3. Path aliases

```json
// package.json
"imports": {
  "#/*": "./src/*"
}
```

In code you also see `@/`:

```ts
import type { TArticle } from '@/types/strapi'
```

Configured via Vite `resolve.tsconfigPaths` + `tsconfig` paths. `@/` → `src/`.

| Style | Example |
| --- | --- |
| Relative | `import { RichText } from './rich-text'` |
| Alias | `import { strapiApi } from '@/data/loaders'` |
| Package | `import { createFileRoute } from '@tanstack/react-router'` |

Prefer alias for cross-folder imports; relative for siblings.

---

## 4. `.ts` vs `.tsx`

| Extension | Contents |
| --- | --- |
| `.ts` | Logic, types, no JSX |
| `.tsx` | Contains JSX |

`articles.ts` is `.ts` (no JSX). `pagination.tsx` is `.tsx`.

---

## 5. Side-effect imports

```ts
import appCss from '../styles.css?url'
```

`?url` is a Vite feature: import asset as URL string for `<link href>`.

---

## Exercises

1. Add a barrel `src/components/index.ts` exporting Header/Footer/Pagination.
2. Convert one deep relative import to `@/`.
3. Intentionally create a circular import and observe the runtime error — then fix.
