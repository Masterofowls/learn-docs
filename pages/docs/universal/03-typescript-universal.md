---
title: "03 typescript universal"
description: "Documentation: 03 typescript universal"
---

# 03 — TypeScript (universal)

## What TypeScript adds

TypeScript = JavaScript + a **type system** checked by the compiler/editor.

```ts
function greet(name: string): string {
  return `Hello ${name}`
}

greet(42) // error in the editor
```

Types are erased when compiled to JavaScript. They protect you while coding;
they are not runtime checks (unless you add Zod/etc.).

## Primitive types

`string`, `number`, `boolean`, `null`, `undefined`, `bigint`, `symbol`

## Object types

```ts
type User = {
  id: number
  name: string
  email?: string  // optional
}
```

## Arrays & tuples

```ts
const tags: string[] = ['a', 'b']
const pair: [string, number] = ['age', 30]
```

## Union types

```ts
type Status = 'idle' | 'loading' | 'error'
type Id = string | number
```

## `any` vs `unknown`

| | `any` | `unknown` |
| --- | --- | --- |
| Safety | Off | On |
| Use | Escape hatch | “I don’t know yet” |

Prefer `unknown` + narrowing over `any`.

## Narrowing

```ts
function printId(id: string | number) {
  if (typeof id === 'string') {
    console.log(id.toUpperCase())
  } else {
    console.log(id.toFixed(0))
  }
}
```

## Files

- `.ts` — TypeScript
- `.tsx` — TypeScript + JSX (React)

## tsconfig

`tsconfig.json` controls strictness and paths. Stricter settings = more help
and more errors up front (usually good).
