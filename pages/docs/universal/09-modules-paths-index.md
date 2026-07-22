---
title: "09 modules paths index"
description: "Documentation: 09 modules paths index"
---

# 09 — Modules, paths & `index.ts` (universal)

## Why modules exist

Split code into files so projects stay maintainable.

```ts
// math.ts
export function add(a: number, b: number) {
  return a + b
}

// app.ts
import { add } from './math'
```

## Named vs default exports

```ts
export function Button() {}
export default function Page() {}

import { Button } from './Button'
import Page from './Page'
```

Many teams prefer **named exports** for easier refactors and grepping.

## Type-only imports

```ts
import type { User } from './types'
```

Makes it clear nothing runtime is imported; helps bundlers.

## Relative vs absolute paths

```ts
import { add } from './math'           // relative
import { add } from '@/utils/math'     // alias (project-configured)
import { useState } from 'react'       // package
```

Aliases (`@/`, `#/`, `~/`) are configured in `tsconfig` / bundler settings.

## Barrel files (`index.ts`)

A folder can expose a public API:

```ts
// components/ui/index.ts
export { Button } from './Button'
export { Input } from './Input'
```

```ts
import { Button, Input } from '@/components/ui'
```

Pros: clean imports.  
Cons: circular dependencies if overused; sometimes worse tree-shaking.

## `.ts` vs `.tsx`

Use `.tsx` only when the file contains JSX.
