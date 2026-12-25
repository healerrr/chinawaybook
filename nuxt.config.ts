import process from 'node:process'
import tailwindcss from '@tailwindcss/vite'

const siteUrl = (process.env.NUXT_PUBLIC_SITE_URL || 'https://china3dguide.com').replace(/\/+$/, '')

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },

  modules: ['@nuxtjs/sitemap'],

  css: [
    '@fontsource/source-sans-3/400.css',
    '@fontsource/source-sans-3/600.css',
    '@fontsource/source-sans-3/700.css',
    '~/assets/css/main.css',
  ],

  vite: {
    plugins: [tailwindcss()],
  },

  runtimeConfig: {
    public: {
      siteUrl,
      siteName: 'China 3D Guide',
      contactEmail: 'hello@china3dguide.com',
      ga4Id: process.env.NUXT_PUBLIC_GA4_ID || '',
      assetsBaseUrl: (process.env.NUXT_PUBLIC_ASSETS_BASE_URL || '').replace(/\/+$/, ''),
    },
  },

  site: {
    url: siteUrl,
    name: 'China 3D Guide',
    trailingSlash: true,
  },

  sitemap: {
    autoLastmod: true,
    xsl: false,
  },

  app: {
    head: {
      htmlAttrs: {
        lang: 'en',
      },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', href: '/favicon.ico', sizes: '32x32' },
      ],
      meta: [
        { name: 'theme-color', content: '#F7F5F0' },
      ],
    },
  },

  typescript: {
    strict: true,
    typeCheck: false,
  },

  hooks: {
    'build:manifest': (manifest) => {
      for (const [key, entry] of Object.entries(manifest)) {
        if (
          key.includes('map/runtime')
          || key.includes('maplibre-gl')
          || key.includes('diorama/runtime')
          || key.includes('three')
        ) {
          entry.prefetch = false
          entry.preload = false
        }
      }
    },
  },

  nitro: {
    prerender: {
      crawlLinks: false,
      routes: [
        '/',
        '/tools/240-hour-visa-free-checker/',
        '/itineraries/10-day-classic-china/',
        '/landmarks/forbidden-city/',
        '/landmarks/terracotta-army/',
        '/landmarks/zhangjiajie/',
        '/landmarks/li-river/',
        '/stays/beijing-where-to-stay/',
        '/stays/xian-where-to-stay/',
        '/guides/china-high-speed-rail/',
        '/guides/china-esim-comparison/',
        '/guides/alipay-wechat-pay-setup/',
        '/about/',
        '/contact/',
        '/privacy-policy/',
        '/terms/',
        '/affiliate-disclosure/',
      ],
    },
  },
})
