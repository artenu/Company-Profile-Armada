// Writes a static HTML file for every route after `vite build` (see the "build" script).
// Each file is dist/index.html with the page's markup in #root and its <title>/<meta> in <head>,
// so crawlers and link previews get real content without running JavaScript.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const distDir = join(root, 'dist')
const serverDir = join(root, 'dist-ssr')

const template = await readFile(join(distDir, 'index.html'), 'utf8')
const { render, getPrerenderPaths, SITE_URL, DEFAULT_LOCALE, LOCALES, localizePath, stripLocale } =
  await import(pathToFileURL(join(serverDir, 'entry-server.js')).href)

// Head tags are marked so src/main.jsx can drop them once React renders its own (otherwise
// every page would end up with two <title> elements).
const HEAD_TAG_START = /<(title|meta)(?=[\s>])/g

function fillTemplate({ html, head, lang }) {
  const markedHead = head.replace(HEAD_TAG_START, '<$1 data-prerender')
  return template
    .replace(/<html lang="[^"]*">/, `<html lang="${lang}">`)
    .replace('</head>', `${markedHead}</head>`)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`)
}

// "/" → dist/index.html, "/id/about" → dist/id/about/index.html
function outputFile(url) {
  return join(distDir, ...url.split('/').filter(Boolean), 'index.html')
}

const paths = getPrerenderPaths()
// Pages marked noindex (an article whose text is not written yet) stay out of sitemap.xml.
const noIndexPaths = new Set()
for (const url of paths) {
  const page = await render(url)
  if (page.status !== 200) throw new Error(`${url} rendered with status ${page.status}`)
  if (/<meta[^>]*name="robots"[^>]*noindex/.test(page.head)) noIndexPaths.add(url)
  const file = outputFile(url)
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, fillTemplate(page))
}

// A static host can serve this for unknown URLs (it renders the not-found page).
await writeFile(join(distDir, '404.html'), fillTemplate(await render('/404')))

// The articles for the browser: src/content/news/index.js fetches this file on every visit.
const articles = await readFile(join(root, 'src/content/news/articles.json'), 'utf8')
await writeFile(join(distDir, 'news-data.json'), JSON.stringify(JSON.parse(articles)))

// sitemap.xml for search engines (robots.txt points to it): every page in both languages, each
// listing its other-language version (hreflang). URLs end in "/" because the host redirects
// /about to /about/ (each page is a folder with an index.html).
const absoluteUrl = (url) => `${SITE_URL}${url === '/' ? '/' : `${url}/`}`
const sitemapPaths = paths.filter((url) => !noIndexPaths.has(url))
const entries = sitemapPaths.map((url) => {
  const path = stripLocale(url)
  const alternates = [...LOCALES, 'x-default']
    .map((locale) => {
      const href = absoluteUrl(localizePath(path, locale === 'x-default' ? DEFAULT_LOCALE : locale))
      return `    <xhtml:link rel="alternate" hreflang="${locale}" href="${href}"/>`
    })
    .join('\n')
  return `  <url>\n    <loc>${absoluteUrl(url)}</loc>\n${alternates}\n  </url>`
})
await writeFile(
  join(distDir, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`,
)

await rm(serverDir, { recursive: true, force: true })
console.log(
  `Prerendered ${paths.length} pages + 404.html; sitemap.xml lists ${sitemapPaths.length}`,
)
