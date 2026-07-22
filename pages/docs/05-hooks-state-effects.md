---
title: "05 hooks state effects"
description: "Documentation: 05 hooks state effects"
---

# 05 — Hooks: useState, useEffect & Friends

Grounded in: `ThemeToggle.tsx`, `search.tsx` (debounce), Query integration.

---

## 1. Rules of Hooks

1. Only call hooks at the **top level** of a React function (not in loops/ifs).
2. Only call hooks from **React functions** or custom hooks.
3. Custom hooks must start with `use`.

Violations break React’s hook call order → subtle bugs.

---

## 2. `useState`

```tsx
const [mode, setMode] = useState<ThemeMode>('auto')
```

- Generic `<ThemeMode>` types the state.
- `setMode(next)` schedules a re-render.
- Functional update when next depends on prev: `setCount(c => c + 1)`.

### Derived state anti-pattern

Don’t store values you can compute:

```ts
// Bad
const [pageCount, setPageCount] = useState(0)
// Good — compute from props/loader
const pageCount = meta?.pagination?.pageCount ?? 0
```

Your Pagination correctly derives `currentPage` from the URL, not local state.

---

## 3. `useEffect`

```tsx
useEffect(() => {
  const initialMode = getInitialMode()
  setMode(initialMode)
  applyThemeMode(initialMode)
}, []) // mount once
```

### Dependency array

| Deps | Runs |
| --- | --- |
| `[]` | Once after mount |
| `[mode]` | When `mode` changes |
| omitted | Every render (almost always wrong) |

### Cleanup

```tsx
useEffect(() => {
  const media = window.matchMedia('(prefers-color-scheme: dark)')
  const onChange = () => applyThemeMode('auto')
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}, [mode])
```

Cleanup runs before re-run and on unmount — prevents leaks.

### SSR guard

```ts
if (typeof window === 'undefined') return 'auto'
```

Effects only run on the client. Initial `useState('auto')` must be safe for SSR.

---

## 4. What not to put in `useEffect`

| Need | Prefer |
| --- | --- |
| Load route data | Route `loader` |
| Sync to URL | `router.navigate` + `useSearch` |
| Cache server data | TanStack Query |
| Transform props | Compute during render |

Fetching articles in `useEffect` on the Strapi page would fight the loader and
hurt SSR. Your app does it the right way.

---

## 5. Related hooks you’ll meet

| Hook | Role |
| --- | --- |
| `useRef` | Mutable box / DOM node without re-render |
| `useContext` | Read React context |
| `useMemo` / `useCallback` | Rare; skip unless profiling or repo uses React Compiler guidance |
| `useRouter` / `useSearch` | TanStack Router |
| `useQuery` | TanStack Query |
| `useUser` | Clerk |
| `useDebouncedCallback` | Debounce (your Search) |

---

## 6. Custom hook pattern

```ts
function useThemeMode() {
  const [mode, setMode] = useState<ThemeMode>('auto')
  useEffect(() => { /* init */ }, [])
  // ...
  return { mode, toggleMode } as const
}
```

Extract when two components share the same state+effect cluster.

---

## Exercises

1. Extract `useThemeMode` from `ThemeToggle.tsx`.
2. Add a `useEffect` that logs whenever `mode` changes (then remove).
3. Explain why Search uses debounce instead of updating URL on every keystroke.
