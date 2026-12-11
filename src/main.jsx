import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App, createAppRouter, waitForRouter } from '@/app/App'
import { loadNews } from '@/content/news'
import '@/styles/index.css'

// The HTML from scripts/prerender.js is for crawlers and the first paint; React renders the same
// page over it (createRoot, not hydrateRoot), so small server/client differences such as the
// reduced-motion preference never cause hydration errors.
const router = createAppRouter()

// If the articles can't be loaded, the prerendered page stays on screen, still readable.
Promise.all([waitForRouter(router), loadNews()]).then(() => {
  // React renders its own <title>/<meta> (Seo component); remove the prerendered copies.
  document.head.querySelectorAll('[data-prerender]').forEach((tag) => tag.remove())
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <App router={router} />
    </StrictMode>,
  )
})
