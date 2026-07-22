---
title: "12 apis and http"
description: "Documentation: 12 apis and http"
---

# 12 — APIs & HTTP (universal)

## What an API is

An **API** is a contract: how one program asks another for work or data.

On the web, that often means **HTTP**:

```
Client  --GET /api/articles?page=2-->  Server
Client  <--200 JSON { data: [...] }--  Server
```

## Common HTTP methods

| Method | Typical use |
| --- | --- |
| `GET` | Read data (should not change server state) |
| `POST` | Create / run an action |
| `PUT` / `PATCH` | Replace / update |
| `DELETE` | Remove |

## Status codes (know these)

| Code | Meaning |
| --- | --- |
| 200 | OK |
| 201 | Created |
| 400 | Bad request (client mistake) |
| 401 | Unauthenticated |
| 403 | Forbidden |
| 404 | Not found |
| 500 | Server error |

## JSON

Most APIs send JSON:

```json
{ "id": 1, "title": "Hello" }
```

TypeScript types document the shape; runtime validation (Zod) proves it.

## fetch example

```ts
const res = await fetch('/api/articles?page=2')
if (!res.ok) throw new Error(`HTTP ${res.status}`)
const data = await res.json()
```

## REST vs “server functions” vs GraphQL

| Style | Idea |
| --- | --- |
| REST | URLs + HTTP methods as resources |
| RPC / server functions | Call server procedures from the client |
| GraphQL | Client asks for exact fields in a query language |

Same fundamentals: request, auth, validation, errors.

## Public vs private APIs

- Public endpoints still need rate limits and abuse controls
- Private endpoints need authentication **and** authorization
- Never put secret API keys in frontend code
