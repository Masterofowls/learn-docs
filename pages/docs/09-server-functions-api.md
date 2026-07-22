---
title: "09 server functions api"
description: "Documentation: 09 server functions api"
---

# 09 — Server Functions & APIs

Grounded in: `data/loaders/articles.ts`, `data/loaders/index.ts`,
`data/strapi-sdk.ts`, `demo/strapi.tsx`.

---

## 1. What “API” means here

Three APIs stack:

```
UI / loader
  → TanStack server functions (your boundary)
    → Strapi HTTP API (CMS)
    → Clerk HTTP API (auth)
    → Neon/Prisma (SQL demos)
```

You rarely write Express-style `/api/articles` routes; `createServerFn` replaces
much of that boilerplate.

---

## 2. `createServerFn`

```ts
export const getArticlesData = createServerFn({ method: 'GET' })
  .inputValidator(
    (input?: { page?: number; category?: string; query?: string }) => input,
  )
  .handler(async ({ data }): Promise<TStrapiResponseCollection<TArticle>> => {
    const response = await getArticles(data?.page, data?.category, data?.query)
    return response
  })
```

| Piece | Role |
| --- | --- |
| `method: 'GET'` | HTTP semantics for the RPC |
| `inputValidator` | Runtime check / coerce input (upgrade to Zod) |
| `handler` | Server-only code |
| `data` | Validated input |

### Calling from a loader

```ts
const response = await strapiApi.articles.getArticlesData({
  data: { query, page },
})
```

Secrets (API tokens) stay on the server inside handler / SDK setup.

---

## 3. Building Strapi filters

```ts
const filterConditions: Array<Record<string, unknown>> = []

if (query) {
  filterConditions.push({
    $or: [
      { title: { $containsi: query } },
      { description: { $containsi: query } },
    ],
  })
}

if (category) {
  filterConditions.push({
    category: { slug: { $eq: category } },
  })
}

const filters =
  filterConditions.length === 0
    ? undefined
    : filterConditions.length === 1
      ? filterConditions[0]
      : { $and: filterConditions }
```

This is dynamic query construction — keep it server-side.

---

## 4. Populate (joins / relations)

```ts
populate: ['cover', 'author', 'category', 'blocks.file', 'blocks.files']
```

Without `populate`, relations are missing or ids-only. Match Strapi schema.

---

## 5. Loader error handling pattern

Your route returns a **result object** instead of throwing for expected failures:

```ts
type LoaderResult = {
  status: 'success' | 'empty' | 'error'
  articles: TArticle[]
  meta?: ...
  error?: string
  query?: string
}
```

UI switches on `status`. Reserve thrown errors for unexpected failures +
`errorComponent`.

---

## 6. Facade: `strapiApi`

```ts
export const strapiApi = {
  articles: {
    getArticlesData,
    getArticleByIdData,
    getArticleBySlugData,
  },
}
```

Facades:

- Give a stable import surface
- Group by domain
- Make swapping SDK easier later

---

## 7. GET vs mutations

| Concern | Guidance |
| --- | --- |
| Reads | `method: 'GET'`, CSRF may still apply per filter |
| Writes | POST/PUT/DELETE serverFn + CSRF + auth checks |
| Idempotency | GETs should not mutate |

Your CSRF filter specifically targets `serverFn` (see module 11).

---

## 8. ADVANCED: Zod validators on serverFn

```ts
const inputSchema = z.object({
  page: z.number().int().positive().default(1),
  query: z.string().trim().min(1).optional(),
  category: z.string().optional(),
})

export const getArticlesData = createServerFn({ method: 'GET' })
  .inputValidator((input) => inputSchema.parse(input ?? {}))
  .handler(async ({ data }) => getArticles(data.page, data.category, data.query))
```

Same schema family as `validateSearch` → one source of truth.

---

## Exercises

1. Add Zod to `getArticlesData` inputValidator.
2. Add `getArticlesByCategory` server function.
3. Log timing around Strapi `find` (server only) and remove before commit.
