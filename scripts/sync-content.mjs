import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const CONTENT = path.join(ROOT, 'content')
const LEARN_SIBLING = path.resolve(ROOT, '..', 'Learn')
const OUT = path.join(ROOT, 'pages', 'docs')

function titleFromName(name) {
  return name
    .replace(/\.md$/i, '')
    .replace(/TRY-THIS-CHECKLIST/i, 'Try-this checklist')
    .replace(/ACTIVITY_LOG/i, 'Activity log')
    .replace(/CHEATSHEET/i, 'Cheatsheet')
    .replace(/GLOSSARY/i, 'Glossary')
    .replace(/PRACTICE/i, 'Practice')
    .replace(/README/i, 'Index')
    .replace(/-/g, ' ')
}

function slugFromName(name) {
  const base = name.replace(/\.md$/i, '')
  if (/^readme$/i.test(base)) return 'index'
  if (/^glossary$/i.test(base)) return 'glossary'
  if (/^cheatsheet$/i.test(base)) return 'cheatsheet'
  if (/^practice$/i.test(base)) return 'practice'
  if (/^activity_log$/i.test(base)) return 'activity-log'
  if (/^try-this-checklist$/i.test(base)) return 'try-this-checklist'
  return base.toLowerCase()
}

function ensureFrontmatter(source, title, description) {
  if (source.trimStart().startsWith('---')) return source
  return `---\ntitle: ${JSON.stringify(title)}\ndescription: ${JSON.stringify(description)}\n---\n\n${source}`
}

function rewriteInternalLinks(source) {
  return source
    .replace(/\]\(\.\/([^)]+)\.md\)/g, '](./$1/)')
    .replace(/\]\(\.\.\/([^)]+)\.md\)/g, '](../$1/)')
    .replace(/\]\(\.\/README\.md\)/gi, '](./)')
    .replace(/\]\(\.\.\/README\.md\)/gi, '](../)')
}

function copyFile(srcFile, destFile, title, description) {
  let source = fs.readFileSync(srcFile, 'utf8')
  source = ensureFrontmatter(source, title, description)
  source = rewriteInternalLinks(source)
  fs.mkdirSync(path.dirname(destFile), { recursive: true })
  fs.writeFileSync(destFile, source, 'utf8')
}

function syncDir(srcDir, outRel) {
  if (!fs.existsSync(srcDir)) {
    console.warn('Missing source dir:', srcDir)
    return 0
  }
  const files = fs.readdirSync(srcDir).filter((f) => f.endsWith('.md'))
  let n = 0
  for (const file of files) {
    const slug = slugFromName(file)
    const title = titleFromName(file)
    const destName = slug === 'index' ? 'index.md' : `${slug}.md`
    const dest = path.join(OUT, outRel, destName)
    copyFile(path.join(srcDir, file), dest, title, `Documentation: ${title}`)
    n += 1
  }
  return n
}

function mirrorDir(from, to) {
  fs.mkdirSync(to, { recursive: true })
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    const src = path.join(from, entry.name)
    const dest = path.join(to, entry.name)
    if (entry.isDirectory()) mirrorDir(src, dest)
    else if (entry.name.endsWith('.md')) fs.copyFileSync(src, dest)
  }
}

function refreshContentFromSibling() {
  if (!fs.existsSync(LEARN_SIBLING)) {
    if (fs.existsSync(CONTENT)) {
      console.log('Using existing content/ (sibling Learn/ not found)')
      return
    }
    throw new Error('No content/: expected ../Learn or ./content')
  }
  fs.rmSync(CONTENT, { recursive: true, force: true })
  mirrorDir(LEARN_SIBLING, CONTENT)
  console.log('Mirrored ../Learn → content/')
}

function writeHowToRead() {
  const dest = path.join(OUT, 'how-to-read.md')
  fs.writeFileSync(
    dest,
    `---
title: "How to read these docs"
description: "Pick a track: universal, beginner, or advanced."
---

# How to read these docs

This site is generated with [Markdoc](https://markdoc.dev/) from the Learn library.

## Three tracks

1. **Universal** — concepts that work in any React/TypeScript project
2. **Beginner (app)** — plain-language guides tied to my-tanstack-app
3. **Advanced (app)** — deeper patterns using the same codebase

## Suggested path

1. Start with Universal TypeScript + React
2. Skim Beginner guides while running the app
3. Use Advanced modules when you want production detail

Use the sidebar to jump around. Content syncs from \`content/\` on every build.
`,
    'utf8',
  )
}

function main() {
  refreshContentFromSibling()
  fs.mkdirSync(OUT, { recursive: true })
  writeHowToRead()
  const a = syncDir(CONTENT, '')
  const b = syncDir(path.join(CONTENT, 'beginners'), 'beginners')
  const c = syncDir(path.join(CONTENT, 'universal'), 'universal')
  console.log(`Synced ${a + b + c} markdown files into pages/docs (+ how-to-read)`)
}

main()
