# Learn Docs

Static documentation site powered by [Markdoc](https://markdoc.dev/) and Next.js.

Content is synced from `../Learn` on every `dev` / `build`.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:9000](http://localhost:9000).

## Build static site

```bash
npm run build
```

Output lands in `out/` (GitHub Pages artifact).

## GitHub Pages

Workflow: `.github/workflows/pages.yml`

- Sets `GITHUB_PAGES=true` and `basePath=/learn-docs`
- Uploads `out/` via GitHub Actions Pages

Site URL (after deploy):

`https://masterofowls.github.io/learn-docs/`
