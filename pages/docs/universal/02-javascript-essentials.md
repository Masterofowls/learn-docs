---
title: "02 javascript essentials"
description: "Documentation: 02 javascript essentials"
---

# 02 — JavaScript essentials (for React/TS learners)

You don’t need to master all of JS first, but these ideas show up constantly.

## Variables

```js
const name = 'Ada'   // cannot reassign the binding
let count = 0        // can reassign
count = 1
```

Prefer `const` unless you must reassign.

## Functions

```js
function add(a, b) {
  return a + b
}

const add2 = (a, b) => a + b  // arrow function
```

## Objects and arrays

```js
const user = { id: 1, name: 'Ada' }
user.name

const ids = [1, 2, 3]
ids.map((id) => id * 2)
```

## Destructuring

```js
const { name } = user
const [first, second] = ids
```

Common in React props: `function Button({ label }) { ... }`

## Spread

```js
const next = { ...user, name: 'Grace' }
const more = [...ids, 4]
```

Copy + override. Used a lot when updating URL search params or state objects.

## Optional chaining & nullish coalescing

```js
user.profile?.email     // undefined if profile missing (no crash)
const page = raw ?? 1     // use 1 if raw is null/undefined
```

`||` also falls back, but treats `0` and `''` as missing too — know the difference.

## Promises & async/await

```js
async function load() {
  const res = await fetch('/api/items')
  const data = await res.json()
  return data
}
```

Almost all data loading is async.

## Modules

```js
import { add } from './math.js'
export function add(a, b) { return a + b }
```

See also: [09 — Modules & paths](./09-modules-paths-index/).
