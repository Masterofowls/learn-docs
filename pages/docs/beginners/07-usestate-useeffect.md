---
title: "07 usestate useeffect"
description: "Documentation: 07 usestate useeffect"
---

# 07 — Remembering things: useState & useEffect

## useState — memory for a component

Analogy: a light switch remembers on/off.

```tsx
const [mode, setMode] = useState('auto')
```

| Piece | Meaning |
| --- | --- |
| `mode` | Current value |
| `setMode` | Function to change it |
| `'auto'` | Starting value |

When you call `setMode('dark')`, React **re-draws** the component with the new
value.

Your theme button uses this in `ThemeToggle.tsx`.

## useEffect — “after the screen draws, also do this”

Some work is not “draw UI” — it’s “talk to the browser,” “read localStorage,”
“listen for system theme.”

That’s a **side effect**. You put it in `useEffect`:

```tsx
useEffect(() => {
  // runs after render
}, [])
```

The `[]` means: “Run once when this component first appears.”

If you return a function from `useEffect`, that function runs when the component
goes away (cleanup) — like removing an event listener.

## When NOT to use useEffect

| Want to… | Better tool in this app |
| --- | --- |
| Load articles for a page | Route **loader** |
| Know `?page=2` from the URL | **useSearch** |
| Toggle a button label | **useState** |

Beginners often fetch data in `useEffect`. Your Strapi page already loads data
the “pro” way with a loader — copy that pattern later.

## Try this

In `ThemeToggle.tsx`, find the button label (`Auto` / `Dark` / `Light`). Click
it and confirm `mode` drives the label. Read the `toggleMode` function slowly —
it’s just cycling three values.

→ Next: [08 — Pages and links](./08-pages-and-links/)
