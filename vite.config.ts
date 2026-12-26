import process from 'node:process'
import { ValidateEnv as validateEnv } from '@julr/vite-plugin-validate-env'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA as pwa } from '@unplugin-pwa/vite'
import vue from '@vitejs/plugin-vue'
import sonda from 'sonda/vite'
import autoImport from 'unplugin-auto-import/vite'
import type { UserConfig } from 'vite'
import { loadEnv } from 'vite'
import { imagetools } from 'vite-imagetools'
import compression from 'vite-plugin-compression'
import { qrcode } from 'vite-plugin-qrcode'
import sitemap from 'vite-plugin-sitemap'
import vueDevTools from 'vite-plugin-vue-devtools'
import webfontDownload from 'vite-plugin-webfont-dl'
import svgLoader from 'vite-svg-loader'
import { defineConfig } from 'vitest/config'
import { z } from 'zod/mini'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd()) as ImportMetaEnv

  return {
    server: {
      port: 5000,
      host: true,
    },

    preview: {
      port: 5000,
      host: true,
    },

    build: {
      sourcemap: true,
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              {
                name: 'vue',
                test: /\/(vue)|(@vue\/).*/,
              },
              {
                name: 'vueuse',
                test: /\/@vueuse.*/,
              },
              {
                name: 'pinia',
                test: /\/pinia.*/,
              },
            ],
          },
        },
      },
    },

    resolve: {
      tsconfigPaths: true,
    },

    test: {
      environment: 'happy-dom',
      passWithNoTests: true,
      coverage: {
        include: ['src/**/*.{ts,tsx,vue}'],
      },
    },

    plugins: [
      // LIB
      [
        vue({
          features: {
            propsDestructure: false,
            vapor: true,
            optionsAPI: false,
          },
        }),

        tailwindcss(),
      ],

      // LOAD
      [
        svgLoader({
          defaultImport: 'component',
        }),

        mode !== 'test' && webfontDownload(
          [
            'https://fonts.googleapis.com/css2?family=Montserrat:wght@100..900&display=swap',
          ],
          {
            subsetsAllowed: [
              'latin',
              'cyrillic',
            ],
          },
        ),
      ],

      // DEV
      [
        mode !== 'test' && vueDevTools({
          launchEditor: 'webstorm',
        }),

        mode !== 'test' && qrcode({
          filter: url => url.startsWith('192.168.'),
        }),

        autoImport({
          imports: [
            'vue',
            'vue-router',
            'vue-i18n',
            'pinia',
            '@vueuse/core',
          ],
          dts: 'imports.d.ts',
        }),

        mode !== 'test' && validateEnv({
          validator: 'standard',
          schema: {
            VITE_DEPLOY_URL: z.url(),
            VITE_PROJECT_NAME: z.string(),
            VITE_REPOSITORY_URL: z.url(),
            VITE_DOCUMENTATION_URL: z.url(),
            VITE_LICENSE_URL: z.url(),
          },
        }),
      ],

      // SEO
      [
        mode !== 'test' && pwa({
          registerType: 'autoUpdate',
          injectRegister: 'script-defer',
          generateSW: {
            globPatterns: [
              '**/*.{js,css,html,svg,png,woff2,ico}',
            ],
          },
          manifest: {
            name: 'vite-tailwind-fsd-template',
            short_name: 'Template',
            description: 'Vue 3 + Vite + Tailwind CSS v4 + Feature-Sliced Design',
            theme_color: '#10b981',
            icons: [
              {
                src: '/pwa/icon-192.png',
                sizes: '192x192',
                type: 'image/png',
                purpose: 'any',
              },
              {
                src: '/pwa/icon-512.png',
                sizes: '512x512',
                type: 'image/png',
                purpose: 'any',
              },
              {
                src: '/pwa/mask-icon.svg',
                sizes: '1000x1000',
                type: 'image/svg+xml',
                purpose: 'maskable',
              },
            ],
            screenshots: [
              {
                src: '/pwa/screen-wide.png',
                sizes: '2560x1166',
                type: 'image/png',
                form_factor: 'wide',
                label: 'Desktop home screen',
              },
              {
                src: '/pwa/screen-narrow.png',
                sizes: '1440x2560',
                type: 'image/png',
                form_factor: 'narrow',
                label: 'Mobile home screen',
              },
            ],
          },
        }),

        mode !== 'test' && sitemap({
          hostname: env.VITE_DEPLOY_URL,
        }),

        mode !== 'test' && compression({
          algorithm: 'gzip',
        }),

        mode !== 'test' && imagetools({
          defaultDirectives: () => new URLSearchParams({
            format: 'webp',
            lossless: 'true',
            quality: '80',
          }),
        }),

        mode !== 'test' && sonda({
          format: ['json', 'html'],
          gzip: true,
          sources: true,
          open: false,
        }),
      ],
    ],
  } satisfies UserConfig
})
