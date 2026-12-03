import { news } from '@/content/news'

// Valid publication dates sort newest first. Undated articles keep their file order after them.
function byNewest(a, b) {
  const aDate = /^\d{4}-\d{2}-\d{2}$/.test(a.date) ? a.date : ''
  const bDate = /^\d{4}-\d{2}-\d{2}$/.test(b.date) ? b.date : ''
  return bDate.localeCompare(aDate)
}

export function getLatestNews(items, limit) {
  return [...items].sort(byNewest).slice(0, limit)
}

// Flattens one article to the fields of a single language. `hasBody` is false while the full
// text is not written yet: such an article is shown as a summary only, without a "read more"
// link, and its own page is kept out of search engines (pages/NewsDetailPage.jsx).
export function localizeArticle(article, locale) {
  const text = article[locale]
  return {
    slug: article.slug,
    date: article.date,
    cover: article.cover,
    featured: Boolean(article.featured),
    ...text,
    hasBody: text.body.length > 0,
  }
}

// The lead story for /news: the newest article marked `featured`, else simply the newest.
// `rest` is everything else, newest first.
export function getInsightListing(locale) {
  const sorted = [...news].sort(byNewest)
  const featured = sorted.find((article) => article.featured) ?? sorted[0]
  return {
    featured: featured && localizeArticle(featured, locale),
    rest: sorted.filter((article) => article !== featured).map((a) => localizeArticle(a, locale)),
  }
}

// Returns undefined for an unknown slug so the page can render its not-found state.
export function findArticle(slug, locale) {
  const article = news.find((item) => item.slug === slug)
  return article && localizeArticle(article, locale)
}

// Other articles to read after this one, newest first.
export function getRelatedArticles(slug, locale, limit) {
  return getLatestNews(
    news.filter((item) => item.slug !== slug),
    limit,
  ).map((article) => localizeArticle(article, locale))
}
