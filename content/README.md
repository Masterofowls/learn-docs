# Learn — Documentation Library

Three tracks for the same topics. Pick based on how you want to learn.

---

## 1. Universal fundamentals (any project)

### [`universal/`](./universal/README.md)

Framework-neutral docs: TypeScript, React, props, hooks, routing, APIs, auth,
middleware/CSRF, servers/ports, context, `as` assertions, and more.

**Start here if you want concepts that transfer everywhere.**

---

## 2. Beginner + your app

### [`beginners/`](./beginners/README.md)

Plain language, analogies, Try-this steps — examples from `my-tanstack-app`.

---

## 3. Advanced + your app

Modules **00–15** in this folder (architecture through capstone exercises),
plus [GLOSSARY](./GLOSSARY.md) and [CHEATSHEET](./CHEATSHEET.md).

| # | Module |
| --- | --- |
| 00 | [Architecture map](./00-architecture-map.md) |
| 01 | [TypeScript advanced](./01-typescript-advanced.md) |
| 02 | [Types & interfaces](./02-types-interfaces-generics.md) |
| 03 | [React components & props](./03-react-components-props.md) |
| 04 | [JSX, DOM & rendering](./04-jsx-dom-rendering.md) |
| 05 | [Hooks](./05-hooks-state-effects.md) |
| 06 | [Routing (TanStack)](./06-routing-tanstack.md) |
| 07 | [Search & pagination](./07-search-params-pagination.md) |
| 08 | [Modules & paths](./08-modules-barrels-paths.md) |
| 09 | [Server functions & APIs](./09-server-functions-api.md) |
| 10 | [Authentication (Clerk)](./10-authentication-clerk.md) |
| 11 | [Middleware & CSRF](./11-middleware-csrf-start.md) |
| 12 | [Vite, ports & build](./12-vite-build-ports.md) |
| 13 | [Context & providers](./13-context-providers.md) |
| 14 | [Data flow deep dive](./14-data-flow-deep-dive.md) |
| 15 | [Advanced exercises](./15-exercises-advanced.md) |

---

## Suggested path for most people

1. [`universal/`](./universal/README.md) — learn the ideas  
2. [`beginners/`](./beginners/README.md) — see them in your app  
3. Advanced modules 00–15 — go deeper  
4. Also: `my-tanstack-app/docs/LEARNING_GUIDE.md`

---

## Topic bridge (universal ↔ app)

| Topic | Universal | Beginner (app) | Advanced (app) |
| --- | --- | --- | --- |
| TypeScript | [u/03](./universal/03-typescript-universal.md) | [b/03](./beginners/03-typescript-for-beginners.md) | [01](./01-typescript-advanced.md) |
| React | [u/05](./universal/05-react-universal.md) | [b/04](./beginners/04-react-for-beginners.md) | [03](./03-react-components-props.md) |
| Props/children | [u/06](./universal/06-props-children-composition.md) | [b/05](./beginners/05-props-and-children.md) | [03](./03-react-components-props.md) |
| JSX/DOM | [u/07](./universal/07-jsx-dom-tags.md) | [b/06](./beginners/06-jsx-and-tags.md) | [04](./04-jsx-dom-rendering.md) |
| Hooks | [u/08](./universal/08-hooks-usestate-useeffect.md) | [b/07](./beginners/07-usestate-useeffect.md) | [05](./05-hooks-state-effects.md) |
| Routing | [u/10](./universal/10-routing-universal.md) | [b/08](./beginners/08-pages-and-links.md) | [06](./06-routing-tanstack.md) |
| Search/pagination | [u/11](./universal/11-search-params-pagination.md) | [b/09](./beginners/09-url-search-and-pages.md) | [07](./07-search-params-pagination.md) |
| APIs | [u/12](./universal/12-apis-and-http.md) | [b/12](./beginners/12-getting-data.md) | [09](./09-server-functions-api.md) |
| Auth | [u/14](./universal/14-authentication-concepts.md) | [b/13](./beginners/13-login-simple.md) | [10](./10-authentication-clerk.md) |
| Middleware/CSRF | [u/15](./universal/15-middleware-csrf-filters.md) | [b/14](./beginners/14-start-ts-simple.md) | [11](./11-middleware-csrf-start.md) |
| Servers/ports | [u/13](./universal/13-servers-ports-builders.md) | [b/15](./beginners/15-server-and-ports.md) | [12](./12-vite-build-ports.md) |
| Context | [u/16](./universal/16-context-and-providers.md) | — | [13](./13-context-providers.md) |
| `as` assertions | [u/18](./universal/18-type-assertions-as.md) | [b/16](./beginners/16-common-confusions.md) | [01](./01-typescript-advanced.md) |
