// Articles are managed in the CMS (armada-cms, PROJECT_CONTEXT §9). `npm run news:pull`
// (scripts/fetch-news.js) downloads the published ones into articles.json before each build.
import articles from './articles.json'

export const news = articles
