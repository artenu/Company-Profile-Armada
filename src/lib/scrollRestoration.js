// Settings for React Router's <ScrollRestoration> (components/layout/PageLayout.jsx).
//
// Scroll positions are remembered per history entry (location.key), so Back and Forward return to
// where the visitor was and a link to a new page starts at the top. A page opened directly (typed
// URL, bookmark, reload) always gets the key "default", which made every such page share one
// remembered position. Adding the path keeps those pages apart.

export const SCROLL_STORAGE_KEY = 'armada-scroll-positions'

const DIRECT_KEY = 'default'

function directKey(pathname) {
  return `${DIRECT_KEY}:${pathname}`
}

export function getScrollKey(location) {
  return location.key === DIRECT_KEY ? directKey(location.pathname) : location.key
}

// A reload or a Back/Forward step should restore the position; opening the URL afresh should
// start at the top, like any new page. So on a fresh visit the position remembered for this path
// is dropped before the router reads it.
export function forgetScrollOnFreshVisit() {
  if (typeof window === 'undefined') return
  const [navigation] = performance.getEntriesByType('navigation')
  if (navigation?.type !== 'navigate') return
  try {
    const saved = JSON.parse(sessionStorage.getItem(SCROLL_STORAGE_KEY) ?? '{}')
    delete saved[directKey(window.location.pathname)]
    sessionStorage.setItem(SCROLL_STORAGE_KEY, JSON.stringify(saved))
  } catch {
    // Storage is unavailable (private mode, blocked): there is nothing to forget.
  }
}
