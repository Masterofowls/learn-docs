---
title: "04 types interfaces generics"
description: "Documentation: 04 types interfaces generics"
---

# 04 — Types, interfaces & generics (universal)

## `type` vs `interface`

Both describe object shapes:

```ts
type User = { id: number; name: string }
interface UserI { id: number; name: string }
```

Practical guidance:

- Use **`type`** for unions, mapped types, and many DTOs
- Use **`interface`** for object contracts you may extend
- Be consistent in a codebase

## Extending

```ts
interface Animal { name: string }
interface Dog extends Animal { breed: string }

type Cat = Animal & { lives: number }
```

## Generics

Generics are “type parameters”:

```ts
type ApiResponse<T> = {
  data: T
  error?: string
}

type UserResponse = ApiResponse<User>
```

```ts
function first<T>(items: T[]): T | undefined {
  return items[0]
}
```

## Utility types (learn these)

```ts
Partial<User>              // all fields optional
Required<User>             // all required
Pick<User, 'id' | 'name'>  // keep some keys
Omit<User, 'email'>        // drop keys
Record<string, number>     // map of keys → values
```

## Discriminated unions

```ts
type Shape =
  | { kind: 'circle'; radius: number }
  | { kind: 'square'; size: number }

function area(s: Shape) {
  switch (s.kind) {
    case 'circle':
      return Math.PI * s.radius ** 2
    case 'square':
      return s.size ** 2
  }
}
```

The `kind` field lets TypeScript narrow automatically.
