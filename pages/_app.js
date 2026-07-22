import React from 'react'
import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { SIDEBAR } from '../lib/nav'
import '../styles/globals.css'

function NavLink({ href, children }) {
  const router = useRouter()
  let path = (router.asPath || '/').split('?')[0]
  const base = router.basePath || ''
  if (base && path.startsWith(base)) path = path.slice(base.length) || '/'
  path = path.replace(/\/$/, '') || '/'
  const target = href.replace(/\/$/, '') || '/'
  const active = path === target
  return (
    <Link href={href} className={active ? 'nav-link is-active' : 'nav-link'}>
      {children}
    </Link>
  )
}

export default function App({ Component, pageProps }) {
  const fm = pageProps?.markdoc?.frontmatter || {}
  const title = fm.title ? `${fm.title} · Learn Docs` : 'Learn Docs'
  const description =
    fm.description ||
    'Universal and project-grounded guides for TypeScript, React, routing, APIs, and more.'

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div className="shell">
        <header className="topbar">
          <Link href="/" className="brand">
            Learn Docs
          </Link>
          <p className="topbar-note">
            Built with{' '}
            <a href="https://markdoc.dev/" target="_blank" rel="noreferrer">
              Markdoc
            </a>
          </p>
        </header>
        <div className="body">
          <aside className="sidebar">
            {SIDEBAR.map((section) => (
              <div key={section.title} className="nav-section">
                <p className="nav-section-title">{section.title}</p>
                <ul>
                  {section.items.map((item) => (
                    <li key={item.href}>
                      <NavLink href={item.href}>{item.label}</NavLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </aside>
          <main className="content">
            {fm.title ? <h1 className="page-title">{fm.title}</h1> : null}
            {fm.description ? (
              <p className="page-desc">{fm.description}</p>
            ) : null}
            <article className="prose">
              <Component {...pageProps} />
            </article>
          </main>
        </div>
      </div>
    </>
  )
}
