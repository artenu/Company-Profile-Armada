// Downloads the published Insights articles from the CMS (armada-cms) into
// src/content/news/articles.json, which src/content/news/index.js reads, and their cover images
// into public/news-images/, so the live site never loads images from the CMS server. Runs before every build
// in CI (.github/workflows/deploy.yml); locally: `npm run news:pull`.
//
// CMS_API_URL: where the CMS runs, e.g. https://cms.armada.co.id (locally http://127.0.0.1:3000).
// It can also come from .env.local.
import { mkdir, rm, writeFile } from 'node:fs/promises'
import { basename } from 'node:path'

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

// The covers become files of the site (copied into dist/ by Vite). The folder is emptied first,
// so the covers of removed or expired articles leave the site too.
const IMAGES_DIR = new URL('../public/news-images/', import.meta.url)
await rm(IMAGES_DIR, { recursive: true, force: true })
await mkdir(IMAGES_DIR, { recursive: true })

for (const article of articles) {
  const url = new URL(article.cover.src)
  const name = basename(url.pathname)
  // The CMS names its uploads <random id>.<ext>: anything else (like "../") is refused.
  if (!/^[\w-]+\.(jpg|png|webp)$/.test(name)) {
    console.error(`Unexpected cover image name: ${url}`)
    process.exit(1)
  }
  const image = await fetch(url, { signal: AbortSignal.timeout(30_000) })
  if (!image.ok) {
    console.error(`The CMS answered ${image.status} for ${url}`)
    process.exit(1)
  }
  await writeFile(new URL(name, IMAGES_DIR), Buffer.from(await image.arrayBuffer()))
  article.cover = { ...article.cover, src: `/news-images/${name}` }
}

const file = new URL('../src/content/news/articles.json', import.meta.url)
await writeFile(file, `${JSON.stringify(articles, null, 2)}\n`)
console.log(`Saved ${articles.length} articles and their cover images from ${api}`)
