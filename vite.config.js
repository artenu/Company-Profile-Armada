import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The Insights articles (articles.json, downloaded from the CMS) get a chunk of their own with
// a fixed name, assets/news-data.js. Their content then changes only that file and the pages
// that show articles: the main bundle and the other pages keep their names, so a Publish from the
// CMS uploads a handful of files instead of the whole site. public/.htaccess keeps browsers from
// caching that one file for long, since its name does not change.
const NEWS_DATA = 'news-data'

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  // CMS_API_URL (.env.local, or the build environment in CI) is the address of the CMS: the
  // articles come from it and the navbar's Login button opens its admin page
  // (content/shared/company.js). It is public anyway, so it may reach the browser bundle.
  envPrefix: ['VITE_', 'CMS_API_URL'],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: isSsrBuild
    ? {}
    : {
        rolldownOptions: {
          output: {
            codeSplitting: {
              groups: [{ name: NEWS_DATA, test: /[\\/]src[\\/]content[\\/]news[\\/]/ }],
            },
            chunkFileNames: (chunk) =>
              chunk.name === NEWS_DATA ? `assets/${NEWS_DATA}.js` : 'assets/[name]-[hash].js',
          },
        },
      },
}))
