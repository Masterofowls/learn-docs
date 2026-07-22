---
title: "06 props children composition"
description: "Documentation: 06 props children composition"
---

# 06 — Props, children & composition (universal)

## Props

Props are **inputs** to a component (like function arguments).

```tsx
type ButtonProps = {
  label: string
  disabled?: boolean
  onClick?: () => void
}

function Button({ label, disabled = false, onClick }: ButtonProps) {
  return (
    <button disabled={disabled} onClick={onClick}>
      {label}
    </button>
  )
}

<Button label="Save" onClick={() => console.log('saved')} />
```

- Required vs optional (`?`)
- Default values in the parameter list
- Callback props for events (`onClick`, `onChange`)

## Children

`children` is the content nested between tags:

```tsx
function Card({ children }: { children: React.ReactNode }) {
  return <div className="card">{children}</div>
}

<Card>
  <h2>Title</h2>
  <p>Body</p>
</Card>
```

`React.ReactNode` = almost anything React can render.

## Composition over configuration

Prefer nesting components over huge prop bags:

```tsx
// Flexible
<Modal>
  <Modal.Header>Delete?</Modal.Header>
  <Modal.Body>This cannot be undone.</Modal.Body>
  <Modal.Footer>
    <Button label="Cancel" />
    <Button label="Delete" />
  </Modal.Footer>
</Modal>
```

## Spreading props

```tsx
function PrimaryButton(props: ButtonProps) {
  return <Button {...props} />
}
```

Useful, but don’t spread unknown objects blindly.

## One-way data flow

Data flows **down** via props. Events flow **up** via callbacks.
Shared state lifts to a common parent, or moves to URL/context/store.
