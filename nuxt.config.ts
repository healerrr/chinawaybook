import process from 'node:process'
import tailwindcss from '@tailwindcss/vite'

const siteUrl = (process.env.NUXT_PUBLIC_SITE_URL || 'https://chinawaybook.com').replace(/\/+$/, '')
const rawGa4Id = (process.env.NUXT_PUBLIC_GA4_ID || 'G-LMVK9H4864').trim()
const ga4Id = /^G-[A-Z0-9]+$/i.test(rawGa4Id) ? rawGa4Id : ''

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },

  modules: ['@nuxtjs/sitemap'],

  css: [
    '~/assets/css/main.css',
  ],

  vite: {
    plugins: [tailwindcss()],
  },

  runtimeConfig: {
    public: {
      siteUrl,
      siteName: 'ChinaWaybook',
      contactEmail: 'hello@chinawaybook.com',
      ga4Id,
      adsenseClient: process.env.NUXT_PUBLIC_ADSENSE_CLIENT || '',
      tripAllianceId: process.env.NUXT_PUBLIC_TRIP_ALLIANCE_ID || '',
    },
  },

  site: {
    url: siteUrl,
    name: 'ChinaWaybook',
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
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400;1,6..72,500&family=Source+Sans+3:wght@400;600&display=swap',
        },
        { rel: 'icon', href: '/favicon.ico', sizes: '48x48 32x32 16x16' },
        { rel: 'icon', type: 'image/png', sizes: '96x96', href: '/favicon-96x96.png' },
        { rel: 'icon', type: 'image/png', sizes: '48x48', href: '/favicon-48x48.png' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/manifest.webmanifest' },
        { rel: 'alternate', type: 'application/rss+xml', title: 'ChinaWaybook RSS Feed', href: '/rss.xml' },
      ],
      meta: [
        { name: 'theme-color', content: '#F6F3EC' },
        { name: 'robots', content: 'index,follow,max-image-preview:large' },
      ],
      script: [
        ...(ga4Id
          ? [
              {
                async: true,
                src: `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`,
              },
              {
                innerHTML: `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${ga4Id}');`,
              },
            ]
          : []),
        {
          'data-noptimize': '1',
          'data-cfasync': 'false',
          'data-wpfc-render': 'false',
          'data-cmp-ab': '2',
          innerHTML:
            '(function(){var script=document.createElement("script");script.async=1;script.setAttribute("data-cmp-ab","2");script.src="https://emrldco.com/NjI3NjY2.js?t=627666";document.head.appendChild(script);})();',
        },
      ],
    },
  },

  typescript: {
    strict: true,
    typeCheck: false,
  },

  nitro: {
    prerender: {
      crawlLinks: false,
      routes: [
        '/',
        '/itineraries/',
        '/cities/',
        '/cities/underrated-china-cities/',
        '/cities/datong/',
        '/cities/pingyao/',
        '/cities/harbin/',
        '/cities/qingdao/',
        '/cities/jingdezhen/',
        '/cities/shaoxing/',
        '/cities/hangzhou/',
        '/cities/nanjing/',
        '/cities/luoyang/',
        '/cities/huangshan/',
        '/cities/fenghuang/',
        '/cities/zhenyuan/',
        '/cities/chongqing/',
        '/cities/leshan/',
        '/cities/dali/',
        '/cities/lijiang/',
        '/cities/quanzhou/',
        '/cities/xiamen/',
        '/cities/chaozhou/',
        '/cities/dunhuang/',
        '/culture/',
        '/culture/shaolin-wudang-kung-fu-guide/',
        '/exhibits/',
        '/exhibits/forbidden-city-axis/',
        '/exhibits/china-rail-corridor/',
        '/exhibits/terracotta-vaults/',
        '/exhibits/china-climate-calendar/',
        '/exhibits/china-trip-budget-estimator/',
        '/exhibits/chinese-courtyard-anatomy/',
        '/guides/',
        '/first-day/',
        '/airports/',
        '/airports/beijing-capital/',
        '/airports/beijing-daxing/',
        '/airports/shanghai-pudong/',
        '/airports/shanghai-hongqiao/',
        '/airports/hangzhou-xiaoshan/',
        '/airports/guangzhou-baiyun/',
        '/airports/shenzhen-baoan/',
        '/airports/chengdu-tianfu/',
        '/airports/chongqing-jiangbei/',
        '/airports/xian-xianyang/',
        '/airports/kunming-changshui/',
        '/tools/240-hour-visa-free-checker/',
        '/tools/chinese-phrase-cards/',
        '/itineraries/10-day-classic-china/',
        '/itineraries/7-day-beijing-xian-shanghai/',
        '/itineraries/14-day-grand-china/',
        '/landmarks/forbidden-city/',
        '/landmarks/terracotta-army/',
        '/landmarks/zhangjiajie/',
        '/landmarks/li-river/',
        '/landmarks/chengdu-panda-base/',
        '/landmarks/suzhou-classical-gardens/',
        '/landmarks/great-wall-mutianyu/',
        '/stays/beijing-where-to-stay/',
        '/stays/xian-where-to-stay/',
        '/stays/zhangjiajie-where-to-stay/',
        '/stays/guilin-yangshuo-where-to-stay/',
        '/stays/shanghai-where-to-stay/',
        '/stays/chengdu-where-to-stay/',
        '/guides/china-high-speed-rail/',
        '/guides/china-esim-comparison/',
        '/guides/alipay-wechat-pay-setup/',
        '/guides/best-time-to-visit-china/',
        '/guides/china-travel-apps-checklist/',
        '/guides/china-food-dietary-qr-ordering/',
        '/about/',
        '/contact/',
        '/privacy-policy/',
        '/terms/',
        '/editorial-policy/',
        '/affiliate-disclosure/',
        '/rss.xml',
      ],
    },
  },
})
