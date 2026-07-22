---
title: "17 picture guide click to screen"
description: "Documentation: 17 picture guide click to screen"
---

# Picture guide — how a click becomes a screen

Beginner-friendly walkthrough with almost no jargon.

---

## 1. You open a link

You click **About** in the header.

```
Browser asks: “Please show /about”
```

## 2. The router picks a file

TanStack Router sees `/about` and opens:

```
src/routes/about.tsx
```

## 3. The root frame wraps it

`__root.tsx` still draws:

```
[ Header ]
[ About page content ]   ← this part swapped
[ Footer ]
```

## 4. React draws the page

The `About` function returns JSX → React updates what you see.

---

## Same idea for articles (a bit more)

1. You visit `/demo/strapi?page=2`
2. Router opens `demo/strapi.tsx`
3. **Loader** asks the **server function** for page 2
4. Server asks **Strapi**
5. Articles come back
6. Page maps them into cards
7. **Pagination** reads `page` from the URL to highlight button “2”

You don’t need to memorize the chain — just know **URL → route file → (optional
data load) → components on screen**.

---

## Where context / providers fit

Some tools need to wrap the whole app:

```
ClerkProvider  →  so any page can know “who is logged in?”
```

That’s why login lives near the root, not only on the Clerk demo page.

---

Back to: [Beginners home](./README/)
