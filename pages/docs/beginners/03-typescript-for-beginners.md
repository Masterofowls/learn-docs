---
title: "03 typescript for beginners"
description: "Documentation: 03 typescript for beginners"
---

# 03 — TypeScript for beginners

## What is TypeScript?

**JavaScript** makes the page work.  
**TypeScript** is JavaScript with **name tags** for data, so the editor can warn
you before the site breaks.

Analogy: labeling boxes “plates” and “cups” so you don’t put soup in a cup by
mistake.

## A tiny example

```ts
let page = 1          // TypeScript knows this is a number
page = 'hello'        // ❌ editor error — you can’t put text in a number box
```

```ts
type Article = {
  title: string
  id: number
}

const a: Article = {
  title: 'Hello',
  id: 1,
}
```

## Files you’ll see

| Ending | Meaning |
| --- | --- |
| `.ts` | TypeScript code (no HTML-like markup) |
| `.tsx` | TypeScript **plus** React markup (JSX) |

## Words you’ll meet

| Word | Friendly meaning |
| --- | --- |
| `string` | Text |
| `number` | A number |
| `boolean` | true / false |
| `?` | Optional — might be missing |
| `\|` | Or — e.g. `string \| null` |
| `type` / `interface` | A recipe describing an object |
| `as` | “Trust me, treat this as that type” (can be risky) |

## Look in your project

Open `src/types/strapi.ts`. You’ll see:

```ts
export type TArticle = {
  id: number
  title: string
  description: string
  // ...
}
```

That means: “An article always has an id, title, and description shaped like this.”

## What about `(search as any)?.page`?

You’ll see this in pagination. In plain English:

> “Look at the URL’s search info, pretend TypeScript shouldn’t worry about the
> exact type (`as any`), carefully read `.page` if it exists (`?.`), turn it
> into a number, and if that fails use page 1.”

Later you’ll learn a safer way. For now, knowing **what it means** is enough.

## Try this

In `src/types/strapi.ts`, add a fake required field to `TArticle`:

```ts
mood: string
```

Save. Your editor will show errors where articles are built/used — that’s
TypeScript helping. Then **undo** the change.

→ Next: [04 — React for beginners](./04-react-for-beginners/)
