---
title: "08 pages and links"
description: "Documentation: 08 pages and links"
---

# 08 — Pages and links (routing)

## What is routing?

Routing = “this URL shows this screen.”

| URL | File |
| --- | --- |
| `/` | `src/routes/index.tsx` |
| `/about` | `src/routes/about.tsx` |
| `/demo/strapi` | `src/routes/demo/strapi.tsx` |
| `/demo/strapi/abc` | `src/routes/demo/strapi.$articleId.tsx` |

The `$articleId` part means: “a changing piece of the URL” (which article).

## This is TanStack Router

People say “React Router” a lot online. Your app uses **TanStack Router**. Same
idea (pages + links), different package and helpers.

## Creating a page (pattern)

```tsx
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/about')({
  component: About,
})

function About() {
  return <main>About text...</main>
}
```

## Links

In `Header.tsx`:

```tsx
<Link to="/about">About</Link>
```

`<Link>` changes the page **without** a full browser refresh (smoother).

Plain `<a href="https://...">` is fine for **external** sites.

## The root layout

`__root.tsx` is the frame around every page:

- HTML shell
- Header
- **children** (current page)
- Footer
- Login provider

## Try this

1. Copy `about.tsx` to `hello.tsx`.
2. Change the route path to `/hello` and the text to “Hello”.
3. Add `<Link to="/hello">Hello</Link>` in the header.
4. Restart or run `pnpm generate-routes` if the new page doesn’t appear.
5. Visit `http://localhost:3000/hello`.

→ Next: [09 — URLs, search, and page numbers](./09-url-search-and-pages/)
