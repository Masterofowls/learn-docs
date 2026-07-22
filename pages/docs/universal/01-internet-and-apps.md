---
title: "01 internet and apps"
description: "Documentation: 01 internet and apps"
---

# 01 — Internet & apps overview

## What a web app is

A **web app** is a program people use through a browser (Chrome, Edge, Firefox).

Typical pieces:

```
Browser (UI you see)
    ↕️  network (HTTP)
Server (code + database + APIs)
```

## Client vs server

| Side | Runs where | Examples |
| --- | --- | --- |
| **Client** | User’s device / browser | Buttons, forms, React components |
| **Server** | A computer in a data center (or your laptop in dev) | Databases, secrets, user accounts |

Some modern frameworks blur the line (SSR, server functions), but the security
rule stays: **secrets and trust checks belong on the server**.

## Frontend vs backend

- **Frontend** — what users see and click
- **Backend** — data, rules, storage, auth verification

Full-stack means you work on both.

## Static site vs app

| Static site | App |
| --- | --- |
| Mostly fixed pages | Interactive state, accounts, data |
| Can be only HTML/CSS | Usually JS/TS + APIs |

## Takeaway

Every topic later (React, APIs, auth, ports) is just a detail of this picture:
**UI talks to servers over the network.**
