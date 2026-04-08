import { fileURLToPath, URL } from 'node:url'

import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig(({ command }) => {
  const repositoryName = process.env.GITHUB_REPOSITORY?.split('/')[1] ?? 'Soundboard'
  const pagesBasePath = process.env.PAGES_BASE_PATH?.trim()
  const base =
    command === 'serve'
      ? '/'
      : pagesBasePath !== undefined
        ? pagesBasePath === ''
          ? '/'
          : pagesBasePath.endsWith('/')
            ? pagesBasePath
            : `${pagesBasePath}/`
        : `/${repositoryName}/`

  return {
    base,
    publicDir: 'src/assets/icons',
    plugins: [
      react(),
      tailwindcss(),
      VitePWA({
        injectRegister: false,
        registerType: 'autoUpdate',
        includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
        manifest: {
          name: 'Soundboard',
          short_name: 'Soundboard',
          description: '',
          theme_color: '#04070d',
          background_color: '#04070d',
          display: 'standalone',
          orientation: 'portrait',
          scope: base,
          start_url: base,
          icons: [
            {
              src: 'pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png',
            },
            {
              src: 'pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
            },
            {
              src: 'pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          cleanupOutdatedCaches: true,
          globPatterns: ['**/*.{js,css,html,png,svg,json}'],
        },
      }),
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    build: {
      outDir: 'dist',
      emptyOutDir: true,
      modulePreload: {
        polyfill: false,
      },
    },
  }
})
