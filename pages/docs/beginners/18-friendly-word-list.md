---
title: "18 friendly word list"
description: "Documentation: 18 friendly word list"
---

# Words you’ll hear — with friendly examples

Use this when someone (or an error message) says a scary word.

| Word | Friendly meaning | Example in your app |
| --- | --- | --- |
| Component | A UI building block | `Header`, `Pagination` |
| Props | Settings passed in | `pageCount={5}` |
| Children | Stuff nested inside tags | Page content inside root layout |
| State | Values a component remembers | Theme `mode` |
| Hook | Special `use...` function | `useState`, `useSearch` |
| JSX | HTML-like code in JS | `return <main>...</main>` |
| DOM | The real page in the browser | `document.documentElement` |
| Route | URL ↔ page pairing | `/about` → `about.tsx` |
| Loader | Load data before showing page | Strapi articles loader |
| Server function | Code that runs on the server | `getArticlesData` |
| Middleware | Checkpoint before handling a request | CSRF + Clerk in `start.ts` |
| CSRF | Protection against forged requests | `createCsrfMiddleware` |
| Search params | The `?page=2&query=` part | Pagination / Search |
| Path params | The changing bit in the path | `$articleId` |
| Type / interface | Description of data shape | `TArticle`, `PaginationProps` |
| Import | Use code from another file | `import { Link } from '...'` |
| Barrel | `index.ts` that re-exports a folder | `components/blocks/index.ts` |
| Port | Door number for the app | `3000` |
| Build | Package the app for production | `pnpm build` |
| Provider | Wrapper that shares data | `ClerkProvider` |
| Hydration | React “waking up” server HTML | Start SSR apps |
| Cast / `as` | Tell TypeScript to treat a value as a type | `search as any` |

Full list: [../GLOSSARY.md](../GLOSSARY/)
