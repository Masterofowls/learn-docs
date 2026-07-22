const withMarkdoc = require('@markdoc/next.js')

/** GitHub Pages project site: https://<user>.github.io/learn-docs/ */
const repo = process.env.GITHUB_REPOSITORY_NAME || 'learn-docs'
const isPages = process.env.GITHUB_PAGES === 'true'

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  pageExtensions: ['js', 'jsx', 'md', 'mdoc'],
  basePath: isPages ? `/${repo}` : '',
  assetPrefix: isPages ? `/${repo}/` : undefined,
}

module.exports = withMarkdoc({ mode: 'static' })(nextConfig)
