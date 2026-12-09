// Downloads the published Insights articles from the CMS (armada-cms) into
// src/content/news/articles.json, which src/content/news/index.js reads. Runs before every build
// in CI (.github/workflows/deploy.yml); locally: `npm run news:pull`.
//
// CMS_API_URL: where the CMS runs, e.g. https://cms.armada.co.id (locally http://127.0.0.1:3000).
// It can also come from .env.local.
import { writeFile } from 'node:fs/promises'

try {
  process.loadEnvFile('.env.local')
} catch {
  // No .env.local: CMS_API_URL comes from the environment (GitHub Actions sets it).
}

const api = process.env.CMS_API_URL?.replace(/\/+$/, '')
if (!api) {
  console.error(
    'CMS_API_URL is not set, e.g. CMS_API_URL=https://cms.armada.co.id npm run news:pull',
  )
  process.exit(1)
}

const response = await fetch(`${api}/api/articles`, { signal: AbortSignal.timeout(30_000) })
if (!response.ok) {
  console.error(`The CMS answered ${response.status} for ${api}/api/articles`)
  process.exit(1)
}

const articles = await response.json()
if (!Array.isArray(articles)) {
  console.error('The CMS did not return a list of articles')
  process.exit(1)
}

const file = new URL('../src/content/news/articles.json', import.meta.url)
await writeFile(file, `${JSON.stringify(articles, null, 2)}\n`)
console.log(`Saved ${articles.length} articles from ${api}`)
