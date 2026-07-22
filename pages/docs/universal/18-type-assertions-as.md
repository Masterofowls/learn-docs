---
title: "18 type assertions as"
description: "Documentation: 18 type assertions as"
---

# 18 — Type assertions (`as`) explained (universal)

## What `as` does

`as` is a **TypeScript-only assertion**. It tells the compiler how to treat a
value. It does **not** convert the value at runtime.

```ts
const value: unknown = '42'
const n = value as number  // TS thinks number; runtime is still string "42"
n.toFixed(1)               // can crash at runtime
```

## Common forms

```ts
x as string
x as any
x as unknown as T   // double assertion — last resort
```

## Optional chaining with assertions

```ts
Number((search as any)?.page) || 1
```

Breakdown:

1. `as any` — disable checking on `search`
2. `?.page` — safely read `page` if present
3. `Number(...)` — **actual** runtime conversion
4. `|| 1` — fallback if result is falsy/`NaN`

The useful runtime parts are `?.`, `Number`, and `||`. The `as any` is only for
TypeScript.

## Safer alternatives

| Instead of | Prefer |
| --- | --- |
| `as any` | Proper types / generics |
| `as User` | `zod.parse(data)` / type guards |
| Casting search params | Router `validateSearch` / schema parse |
| `as number` | `Number(x)` / `parseInt` + checks |

### Type guard

```ts
function isUser(x: unknown): x is User {
  return typeof x === 'object' && x !== null && 'id' in x
}
```

### Zod

```ts
const UserSchema = z.object({ id: z.number(), name: z.string() })
const user = UserSchema.parse(data) // throws if invalid; typed result
```

## When `as` is acceptable

- Bridging imperfect third-party type definitions
- Narrowing after you genuinely know more than the compiler
- Temporary scaffolding while learning (then remove)

## Rule

If you write `as`, ask: **what runtime check proves this is true?**  
If none, you’re guessing.
