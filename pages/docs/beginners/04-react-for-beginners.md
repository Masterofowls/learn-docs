---
title: "04 react for beginners"
description: "Documentation: 04 react for beginners"
---

# 04 — React for beginners

## What is React?

React lets you build the screen from small building blocks called
**components**.

A component is usually a **function** that **returns** markup (how it should
look).

```tsx
function Hello() {
  return <h1>Hello</h1>
}
```

## Your home page is a component

Open `src/routes/index.tsx`.

You’ll see something like:

```tsx
function App() {
  return (
    <main>
      <h1>Start simple, ship quickly.</h1>
      ...
    </main>
  )
}
```

That function **is** the home page UI.

## JSX = HTML-looking code inside JavaScript

It looks like HTML, but:

- Use `className` instead of `class`
- Use `onClick` instead of `onclick`
- You can embed JavaScript with `{...}`

```tsx
const name = 'Alex'
return <p>Hello {name}</p>
```

## Components call other components

```tsx
<Header />
{children}
<Footer />
```

The root layout (`src/routes/__root.tsx`) wraps every page with Header and Footer.
So you don’t copy the header into every page.

## Self-closing tags

If a tag has nothing inside, close it with `/>`:

```tsx
<img src="photo.jpg" alt="" />
<ChevronLeft className="w-4 h-4" />
```

If it has content inside, use open + close:

```tsx
<button>Next</button>
```

## Try this

1. Open `src/components/Footer.tsx`.
2. Change one visible word of text.
3. Save and check the browser (footer appears on every page).

→ Next: [05 — Props and children](./05-props-and-children/)
