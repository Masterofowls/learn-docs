---
title: "17 react fc and prop types"
description: "Documentation: 17 react fc and prop types"
---

# 17 — React.FC & prop typing styles (universal)

## Modern recommended style

```tsx
type Props = {
  title: string
  children?: React.ReactNode
}

export function Panel({ title, children }: Props) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  )
}
```

Clear, works well with TypeScript inference, matches most current docs.

## `React.FC` / `React.FunctionComponent`

```tsx
const Panel: React.FC<Props> = ({ title, children }) => {
  return ...
}
```

Historically popular. Downsides people cite:

- Implicit `children` in older typings (confusing)
- Weaker/awkward generics in some cases
- Extra noise

You will still see it in older codebases. You don’t need it for new code.

## `PropsWithChildren`

```tsx
import type { PropsWithChildren } from 'react'

type PanelProps = PropsWithChildren<{ title: string }>
```

Equivalent to adding `children?: React.ReactNode` yourself.

## `ComponentProps` helpers

```tsx
import type { ComponentProps } from 'react'

type ButtonProps = ComponentProps<'button'> & { loading?: boolean }

function Button({ loading, ...rest }: ButtonProps) {
  return <button {...rest} disabled={loading || rest.disabled} />
}
```

Reuse native element prop types instead of reinventing them.

## Default export typing

```tsx
export default function Page() {}
```

Defaults are fine for pages; named exports are often nicer for shared UI.

## Practical rule

Prefer **explicit props types on function parameters**. Use `FC` only when
matching an existing codebase convention.
