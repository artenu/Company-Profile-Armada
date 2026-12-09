import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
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
})
