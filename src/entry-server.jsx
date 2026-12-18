import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router'
import { routes } from '@/app/router'
import { company, content } from '@/content'
import { loadNews, news } from '@/content/news'
import { DEFAULT_LOCALE, getLocaleFromPath, LOCALES, localizePath, stripLocale } from '@/lib/i18n'

// Server entry used only by scripts/prerender.js at build time (PROJECT_CONTEXT §10: SPA +
// prerender). It is never shipped to the browser.

const STATIC_PAGES = [
  '/',
  '/about',
  '/services',
  '/network',
  '/news',
  '/credential',
  '/contact',
  '/careers',
]

await loadNews()

// For sitemap.xml (scripts/prerender.js): the site's address and how URLs map between languages.
export const SITE_URL = company.siteUrl
export { DEFAULT_LOCALE, LOCALES, localizePath, stripLocale }

// Every URL to write as a static HTML file, in both languages.
export function getPrerenderPaths() {
  const services = content[DEFAULT_LOCALE].services.items.map((item) => `/services/${item.slug}`)
  const articles = news.map((article) => `/news/${article.slug}`)
  const paths = [...STATIC_PAGES, ...services, ...articles]
  return LOCALES.flatMap((locale) => paths.map((path) => localizePath(path, locale)))
}

// <title> and <meta> rendered by the Seo component end up in the body markup; they are moved
// into <head> by the prerender script.
const HEAD_TAGS = /<title>[\s\S]*?<\/title>|<meta\b[^>]*>/g

export async function render(url) {
  const handler = createStaticHandler(routes)
  const context = await handler.query(new Request(new URL(url, 'http://localhost')))
  if (context instanceof Response) {
    throw new Error(`Unexpected redirect while prerendering ${url}`)
  }

  const router = createStaticRouter(handler.dataRoutes, context)
  const markup = renderToString(
    <StrictMode>
      <StaticRouterProvider router={router} context={context} hydrate={false} />
    </StrictMode>,
  )

  return {
    html: markup.replace(HEAD_TAGS, ''),
    head: (markup.match(HEAD_TAGS) ?? []).join(''),
    lang: getLocaleFromPath(url),
    status: context.statusCode,
  }
}
