---
title: "02 open and run"
description: "Documentation: 02 open and run"
---

# 02 — Open and run the project

## Goal

See your site at `http://localhost:3000`.

## Steps

1. Open a terminal in `C:\New folder\my-tanstack-app`.
2. Install packages (first time only):

```bash
pnpm install
```

If you use npm instead:

```bash
npm install
```

3. Start the dev server:

```bash
pnpm dev
```

4. Open a browser to:

```
http://localhost:3000
```

You should see the home page (“Start simple, ship quickly.”).

## What is a “port”?

Your computer has many numbered doors for network programs. This app uses door
**3000**.

- Address: `localhost` = this computer
- Port: `3000` = which door

If something else already uses 3000, the terminal will show an error. Then you
can try another port (advanced docs explain that).

## Useful clicks once it’s running

| Link in the header | What it is |
| --- | --- |
| Home | Main landing page |
| About | Second simple page |
| Demos → Strapi Articles | Blog list (needs Strapi running for real data) |
| Demos → Clerk | Login demo |

## Try this

1. Open `src/routes/index.tsx`.
2. Change the big title text (the words inside `<h1>...</h1>`).
3. Save the file.
4. Watch the browser update by itself (hot reload).

If nothing changes: make sure `pnpm dev` is still running and you saved the file.

## If it fails

- “command not found: pnpm” → install pnpm, or use `npm run dev`.
- Red errors in the terminal → read the **first** error line; often a missing
  package or wrong folder.
- Blank page → open DevTools (F12) → Console tab; copy the red message.

→ Next: [03 — TypeScript for beginners](./03-typescript-for-beginners/)
