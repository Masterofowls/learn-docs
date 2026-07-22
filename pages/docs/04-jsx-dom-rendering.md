---
title: "04 jsx dom rendering"
description: "Documentation: 04 jsx dom rendering"
---

# 04 — JSX, DOM & Rendering

Grounded in: `ThemeToggle.tsx`, `__root.tsx`, `media.tsx`, `pagination.tsx`.

---

## 1. JSX is not HTML

```tsx
return <button type="button" onClick={toggleMode} className="...">Auto</button>
```

Differences from HTML:

| HTML | JSX |
| --- | --- |
| `class` | `className` |
| `for` | `htmlFor` |
| `onclick` | `onClick` (camelCase) |
| inline styles strings | objects: `style={{ color: 'red' }}` |
| any attribute | mostly, plus React-specific |

JSX compiles to function calls; React then updates the **DOM**.

---

## 2. Self-closing tags

Elements with **no children** use `/>`:

```tsx
{/* Void / leaf elements */}
<img src={url} alt="" />
<input type="text" />
<br />
<ChevronLeft className="w-4 h-4" />
<StrapiImage src={file.url} alt="" className="rounded-lg w-full" />

{/* With children — cannot self-close */}
<button>Next</button>
<figure>
  <StrapiImage ... />
  <figcaption>...</figcaption>
</figure>
```

Rule: if you write `<Foo></Foo>` with nothing inside, write `<Foo />` instead.

---

## 3. The DOM

**DOM** = Document Object Model — the live tree the browser keeps for the page.

```ts
document.documentElement          // <html>
document.body                     // <body>
element.classList.add('dark')
element.setAttribute('data-theme', mode)
window.localStorage.setItem(...)
window.matchMedia('(prefers-color-scheme: dark)')
```

Your `ThemeToggle` and the inline theme script in `__root.tsx` manipulate the DOM
**outside** React’s usual declarative flow. That’s intentional for theme FOUC
prevention (flash of wrong theme).

### When DOM APIs are OK

- Theme / `documentElement` class before paint
- Focus management, measuring layout
- Third-party widgets

### When to prefer React

- Showing/hiding UI
- Lists and forms
- Almost everything else

---

## 4. `dangerouslySetInnerHTML`

```tsx
<script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
```

Injects raw HTML/JS. Named “dangerous” because XSS risk if content is user-controlled.
Your theme script is a **trusted constant** — acceptable.

Never pipe CMS/user strings into `dangerouslySetInnerHTML` without sanitization.

---

## 5. Hydration

SSR flow for TanStack Start:

1. Server renders HTML string.
2. Browser shows HTML immediately.
3. React **hydrates**: attaches event listeners to existing DOM.
4. `suppressHydrationWarning` on `<html>` allows theme class mismatch between
   server HTML and first client pass.

Mismatch symptoms: console warnings, flicker, broken event handlers.

---

## 6. Fragments

```tsx
{status === 'success' && (
  <>
    <div className="grid">...</div>
    <Pagination ... />
  </>
)}
```

`<>...</>` = Fragment — group siblings without an extra DOM node.

---

## 7. Events & synthetic events

```tsx
onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleSearch(e.target.value)}
onClick={() => handlePageChange(page)}
```

React wraps native events. Type the event for good autocomplete:

- `React.ChangeEvent<HTMLInputElement>`
- `React.MouseEvent<HTMLButtonElement>`
- `React.FormEvent<HTMLFormElement>`

---

## Exercises

1. Find every self-closing component in `pagination.tsx` and explain why.
2. Explain why theme init runs as a raw `<script>` before React.
3. Replace a Fragment `<>` with `<div>` and observe layout change (then revert).
