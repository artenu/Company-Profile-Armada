import { Outlet, ScrollRestoration } from 'react-router'
import { content } from '@/content'
import { useLocale } from '@/hooks/useLocale'
import { forgetScrollOnFreshVisit, getScrollKey, SCROLL_STORAGE_KEY } from '@/lib/scrollRestoration'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

const MAIN_ID = 'main-content'

// Runs once when the app loads, before <ScrollRestoration> reads the remembered positions.
forgetScrollOnFreshVisit()

export function PageLayout() {
  const locale = useLocale()
  const { navigation } = content[locale]

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href={`#${MAIN_ID}`}
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-surface"
      >
        {navigation.skipToContent}
      </a>
      <Navbar />
      <main id={MAIN_ID} tabIndex={-1} className="flex-1 focus:outline-none">
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration getKey={getScrollKey} storageKey={SCROLL_STORAGE_KEY} />
    </div>
  )
}
