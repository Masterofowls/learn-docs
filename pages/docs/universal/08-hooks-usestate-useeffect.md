---
title: "08 hooks usestate useeffect"
description: "Documentation: 08 hooks usestate useeffect"
---

# 08 — Hooks: useState & useEffect (universal)

## What hooks are

Hooks are functions starting with `use` that let function components tap into
React features (state, effects, context, …).

## Rules of hooks

1. Only call hooks at the **top level** (not inside loops/conditions)
2. Only call hooks from **React components** or **custom hooks**

## useState

```tsx
const [count, setCount] = useState(0)

setCount(1)
setCount((c) => c + 1) // functional update
```

- Changing state schedules a re-render
- State belongs to that component instance
- Don’t put values in state if you can compute them from props/state

### Typing state

```tsx
const [mode, setMode] = useState<'light' | 'dark'>('light')
```

## useEffect

Run side effects after paint:

```tsx
useEffect(() => {
  document.title = `Count ${count}`
}, [count])
```

### Dependency array

| Deps | Behavior |
| --- | --- |
| `[]` | Once after mount |
| `[a, b]` | When `a` or `b` change |
| omitted | Every render (usually a mistake) |

### Cleanup

```tsx
useEffect(() => {
  const id = setInterval(() => {}, 1000)
  return () => clearInterval(id)
}, [])
```

## What effects are for

Good: syncing with external systems (network subscriptions, DOM, timers).  
Often better elsewhere: deriving UI, responding to user events (use handlers),
loading route data (framework loaders / query libraries).

## Custom hooks

```tsx
function useWindowWidth() {
  const [w, setW] = useState(window.innerWidth)
  useEffect(() => {
    const onResize = () => setW(window.innerWidth)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return w
}
```

Extract shared stateful logic; keep the `use` prefix.
