---
title: "06 jsx and tags"
description: "Documentation: 06 jsx and tags"
---

# 06 — JSX, tags, and the page (DOM)

## Two layers (keep it simple)

1. **What you write** — JSX in `.tsx` files  
2. **What the browser shows** — the real page (called the **DOM**)

React’s job: take your JSX and keep the real page in sync.

## Common JSX tags you’ll see

| Tag | Everyday meaning |
| --- | --- |
| `<div>` | Generic box |
| `<main>` | Main content area |
| `<nav>` | Navigation |
| `<button>` | Clickable button |
| `<a>` / `<Link>` | Link |
| `<img>` | Image |
| `<input>` | Text field |

## Self-closing again

No content inside → `/>`

```tsx
<input type="text" placeholder="Search articles..." />
```

## When code touches the DOM directly

Open `src/components/ThemeToggle.tsx`. You’ll see things like:

```ts
document.documentElement.classList.add('dark')
```

That means: “Talk to the real `<html>` element and add a CSS class.”

Most of the time React handles the page for you. Theme code is a special case
so the light/dark mode applies cleanly.

## `{ }` curly braces

Inside JSX, `{ }` means “run JavaScript here”:

```tsx
<button>{page}</button>
{article.description && <p>{article.description}</p>}
```

The second line means: “Only show the paragraph if description exists.”

## Try this

In `ThemeToggle`, click the theme button in the header a few times. Watch the
page colors change. That’s state + DOM classes working together.

→ Next: [07 — useState & useEffect](./07-usestate-useeffect/)
