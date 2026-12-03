import { PageLayout } from '@/components/layout'
import { LOCALES, localizePath } from '@/lib/i18n'
import { HomePage } from '@/pages/HomePage'
import { NotFoundPage } from '@/pages/NotFoundPage'

// Every page except Home is code-split: its chunk loads when the route is first visited.
// `name` is the page's named export.
function lazyPage(load, name) {
  return {
    lazy: async () => {
      const module = await load()
      return { Component: module[name] }
    },
  }
}

function createPageRoutes() {
  return [
    { index: true, element: <HomePage /> },
    { path: 'about', ...lazyPage(() => import('@/pages/AboutPage'), 'AboutPage') },
    { path: 'services', ...lazyPage(() => import('@/pages/ServicesPage'), 'ServicesPage') },
    {
      path: 'services/:slug',
      ...lazyPage(() => import('@/pages/ServiceDetailPage'), 'ServiceDetailPage'),
    },
    { path: 'network', ...lazyPage(() => import('@/pages/NetworkPage'), 'NetworkPage') },
    { path: 'news', ...lazyPage(() => import('@/pages/NewsPage'), 'NewsPage') },
    {
      path: 'news/:slug',
      ...lazyPage(() => import('@/pages/NewsDetailPage'), 'NewsDetailPage'),
    },
    { path: 'credential', ...lazyPage(() => import('@/pages/CredentialsPage'), 'CredentialsPage') },
    { path: 'contact', ...lazyPage(() => import('@/pages/ContactPage'), 'ContactPage') },
    { path: 'careers', ...lazyPage(() => import('@/pages/CareersPage'), 'CareersPage') },
    { path: '*', element: <NotFoundPage /> },
  ]
}

// Each locale gets the same page tree under its own prefix (see lib/i18n.js).
export const routes = LOCALES.map((locale) => ({
  path: localizePath('/', locale),
  element: <PageLayout />,
  children: createPageRoutes(),
}))
