---
title: "05 props and children"
description: "Documentation: 05 props and children"
---

# 05 — Props and children

## Props = settings you pass in

Analogy: a toaster has a dial (how dark). The dial is a **prop**. The toaster is
the **component**.

```tsx
<Pagination pageCount={5} />
```

Here:

- Component: `Pagination`
- Prop name: `pageCount`
- Prop value: `5`

## Looking at real code

Open `src/components/pagination.tsx`:

```tsx
interface PaginationProps {
  pageCount: number
  className?: string
}

export function Pagination({ pageCount, className = '' }: PaginationProps) {
```

In plain English:

- This component expects `pageCount` (a number).
- `className` is optional (`?`).
- If you don’t pass `className`, it becomes `''` (empty text).

## Children = what’s nested inside

```tsx
<ClerkProvider>
  <Header />
  {children}
</ClerkProvider>
```

Whatever you put **between** the tags becomes `children`.

Open `src/routes/__root.tsx` and find:

```tsx
function RootDocument({ children }: { children: React.ReactNode }) {
```

`children` here is **the current page**. Header and Footer stay; the middle
changes when you navigate.

## Do I need `React.FC`?

You’ll see older tutorials write:

```tsx
const Button: React.FC<Props> = (props) => ...
```

Your project mostly uses the simpler style:

```tsx
export function Button(props: Props) { ... }
```

Both can work. Prefer the style already in your files.

## Try this

In `demo/strapi.tsx`, find:

```tsx
<Pagination pageCount={meta.pagination.pageCount} />
```

Temporarily change it to:

```tsx
<Pagination pageCount={3} />
```

See how the pager always thinks there are 3 pages. Then undo.

→ Next: [06 — JSX, tags, and the page](./06-jsx-and-tags/)
