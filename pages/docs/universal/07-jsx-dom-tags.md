---
title: "07 jsx dom tags"
description: "Documentation: 07 jsx dom tags"
---

# 07 — JSX, DOM & self-closing tags (universal)

## JSX

JSX looks like HTML inside JavaScript/TypeScript:

```tsx
const el = <button className="primary">Click</button>
```

It compiles to function calls (historically `React.createElement`, or the modern
JSX transform). Browsers don’t run JSX directly — a build tool transforms it.

## JSX vs HTML differences

| HTML | JSX |
| --- | --- |
| `class` | `className` |
| `for` | `htmlFor` |
| `onclick` | `onClick` |
| style as string | `style={{ marginTop: 8 }}` |
| comments `<!-- -->` | `{/* comment */}` |

Embed JS with curly braces: `{user.name}`.

## Self-closing tags

If an element has **no children**, use `/>`:

```tsx
<img src="/logo.png" alt="Logo" />
<input type="text" />
<br />
<Icon name="search" />
```

With children:

```tsx
<button>Save</button>
<div><span>Hi</span></div>
```

## The DOM

The **DOM** (Document Object Model) is the browser’s live tree of elements.

```js
document.querySelector('h1')
document.documentElement.classList.add('dark')
element.addEventListener('click', handler)
```

React usually updates the DOM for you. Direct DOM access is for special cases
(focus, measurements, third-party widgets, theme on `<html>`).

## Fragments

Group siblings without an extra node:

```tsx
<>
  <h1>Title</h1>
  <p>Body</p>
</>
```

## Events

```tsx
<button onClick={(e) => console.log(e.currentTarget)}>
```

React uses a synthetic event system on top of native browser events.
