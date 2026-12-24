import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';
import {VitePWA} from 'vite-plugin-pwa';

export default defineConfig(() => {
  return {
    // Served from https://vga-games.github.io/midad/ (GitHub Pages, static).
    base: '/midad/',
    build: {
      outDir: '../midad',
      emptyOutDir: true,
    },
    plugins: [
      react(),
      tailwindcss(),
      VitePWA({
        // 'prompt': a new version waits until src/utils/appUpdate.ts applies it at a
        // safe moment, so a reload never cuts off typing or playback.
        registerType: 'prompt',
        injectRegister: false,
        includeAssets: [
          'mishkat-story.ico',
          'mishkat-story-icon.png',
          'mishkat-story-256.png',
          'mishkat-story-apple-180.png',
        ],
        manifest: {
          id: '/midad/',
          name: 'مداد . كلمات — استوديو القراءة وتغيير الصوت',
          short_name: 'مداد كلمات',
          description:
            'تطبيق مداد . كلمات من مشكاة: محرر تشكيل عربي واستوديو لقراءة النصوص بأصوات متعددة وحوار ثنائي مع مغيّر صوت محلي.',
          theme_color: '#05292e',
          background_color: '#042328',
          display: 'standalone',
          start_url: '/midad/',
          scope: '/midad/',
          lang: 'ar',
          dir: 'rtl',
          icons: [
            {
              src: 'mishkat-story-192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: 'mishkat-story-256.png',
              sizes: '256x256',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: 'mishkat-story-512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: 'mishkat-story-maskable-512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          // Take control on first install so later updates are detected in the
          // same session; updates themselves still wait for appUpdate.ts.
          clientsClaim: true,
          globPatterns: ['**/*.{js,css,html,ico,png,svg,jpg,woff,woff2}'],
          runtimeCaching: [
            {
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'gstatic-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
          ],
        },
        devOptions: {
          enabled: true,
          type: 'module',
        },
      }),
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
