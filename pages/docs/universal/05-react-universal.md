---
title: "05 react universal"
description: "Documentation: 05 react universal"
---

# 05 — React (universal)

## Core idea

**UI = function of state.**

A **component** is a function that returns a description of UI (JSX). When
state/props change, React re-renders that component and updates the page.

```tsx
function Hello({ name }: { name: string }) {
  return <h1>Hello {name}</h1>
}
```

## Why components

- Reuse UI
- Split complexity
- Isolate state and logic

## Rendering mental model

1. You call `setState` or receive new props
2. React calls your function again
3. React compares the new tree to the old one
4. React updates only what changed in the DOM

## Rules of components

- Name with `PascalCase`: `UserCard`
- Return one root (or a Fragment `<>...</>`)
- Keep them focused (one job)
- Don’t mutate props

## Lists need keys

```tsx
{users.map((u) => (
  <li key={u.id}>{u.name}</li>
))}
```

Keys help React match items across renders. Prefer stable ids over array index
when the list can reorder.

## Conditional UI

```tsx
{isLoading && <Spinner />}
{error ? <Error /> : <Content />}
{items.length === 0 ? <Empty /> : <List items={items} />}
```

Returning `null` renders nothing.

## Ecosystem note

React is the library. **Routing, data fetching, styling, auth** are usually
other libraries (React Router, TanStack Router, Next.js, Clerk, etc.).
