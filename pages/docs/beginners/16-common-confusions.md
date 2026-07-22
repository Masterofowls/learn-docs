---
title: "16 common confusions"
description: "Documentation: 16 common confusions"
---

# 16 — Common confusions (beginner FAQ)

## “Is this React Router or TanStack?”

Your app uses **TanStack Router**. Tutorials for `react-router-dom` are similar
in ideas, but copy-paste may not match. Prefer your project’s files as examples.

## “What is `as`?”

`as` talks to TypeScript only. It does **not** convert data.

```ts
Number((search as any)?.page)
```

`as any` = “TypeScript, please don’t argue.”  
`Number(...)` = actually convert to a number at runtime.

## “Props vs state?”

| | Props | State |
| --- | --- | --- |
| Comes from | Parent (outside) | Inside the component |
| Who changes it? | Parent | The component (`setState`) |
| Example | `pageCount={5}` | theme `mode` in ThemeToggle |

## “Children vs props?”

`children` **is** a prop — the special one for nested JSX between tags.

## “Why `className` not `class`?”

In JavaScript, `class` is a reserved word. React uses `className` for CSS classes.

## “Why do some files use `index.ts`?”

So a folder can be imported by folder name. It’s organization — not magic.

## “Why is there `__root.tsx`?”

It’s the shared layout (header/footer/providers) around every page.

## “My Strapi page is empty / errors”

Usually Strapi isn’t running, or env URL/token is wrong. The page even shows
setup instructions when connection fails — read them on screen.

## “Should I memorize everything?”

No. Memorize:

1. Component + props
2. Route file → URL
3. `pnpm dev`
4. Where Header / home page live

Look the rest up in these guides.

## Where to go next

- Practice: [Try-this checklist](./TRY-THIS-CHECKLIST/)
- Deeper: [../README.md](../README/) advanced modules
- Overview: `my-tanstack-app/docs/LEARNING_GUIDE.md`
