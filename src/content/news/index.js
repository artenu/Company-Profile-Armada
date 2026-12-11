// Articles are managed in the CMS (armada-cms, PROJECT_CONTEXT §9). `npm run news:pull`
// (scripts/fetch-news.js) downloads the published ones into articles.json before each build.
//
// Empty until loadNews() is done (main.jsx and entry-server.jsx wait for it before rendering), so
// read `news` inside functions and components, never at the top level of a module.
export let news = []

// The live site reads the articles from /news-data.json (written by scripts/prerender.js) instead
// of having them in its JavaScript, so an article change leaves the bundles untouched. `no-cache`
// makes the browser ask the server whether the file changed on every visit: the hosting ignores
// the cache rules in public/.htaccess, and an old copy would make new articles disappear again
// as soon as React renders over the prerendered page.
export async function loadNews() {
  if (import.meta.env.SSR || import.meta.env.DEV) {
    news = (await import('./articles.json')).default
    return
  }
  const response = await fetch('/news-data.json', { cache: 'no-cache' })
  if (!response.ok) throw new Error(`/news-data.json answered ${response.status}`)
  news = await response.json()
}
