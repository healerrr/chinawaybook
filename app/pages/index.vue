<script setup lang="ts">
import type { DioramaCameraPose, DioramaHotspot } from '~/utils/diorama/types'
import { buildOrganizationSchema, buildWebPageSchema, normalizeCanonicalUrl } from '~/utils/seo'

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const siteName = config.public.siteName

const title = 'China 3D Travel Guide — Interactive Diorama Atlas & Visa-Free Trip Planner'
const description =
  'Plan an unforgettable China trip with museum-grade 3D landmark dioramas, a 240-hour visa-free transit calculator, high-speed rail guides, and curated stays.'

usePageSeo({
  title,
  description,
  path: '/',
  exactTitle: true,
  jsonLd: [
    buildOrganizationSchema(siteUrl, siteName, config.public.contactEmail),
    buildWebPageSchema({
      siteUrl,
      siteName,
      path: '/',
      title,
      description,
    }),
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: siteName,
      url: normalizeCanonicalUrl(siteUrl, '/'),
      inLanguage: 'en',
      description,
    },
  ],
})

const demoCamera: DioramaCameraPose = {
  position: [6.8, 6.2, 8.4],
  target: [0.2, 0.45, 0.15],
}

const demoHotspots: DioramaHotspot[] = [
  {
    id: 'beijing-forbidden-city',
    index: 1,
    badge: 'Imperial Axis',
    label: 'Forbidden City Central Axis',
    region: 'Beijing · North China',
    summary:
      'Enter strictly from the South Meridian Gate and walk north across three ceremonial marble halls toward Jingshan Park’s panoramic hilltop.',
    practicalTip:
      'Reserve passport-linked tickets 7 days in advance at 20:00 Beijing time; the museum is closed on Mondays.',
    position: [2.2, 1.48, -1.85],
    camera: {
      position: [4.8, 3.6, 1.5],
      target: [2.2, 0.95, -1.85],
    },
  },
  {
    id: 'xian-terracotta-army',
    index: 2,
    badge: 'Excavation Pits',
    label: 'Terracotta Army Vaults',
    region: 'Xi’an · Shaanxi',
    summary:
      'Three subterranean vaults housing life-sized Qin Dynasty infantry, archers, and command chariots, linked to Beijing via a 4.5-hour bullet train.',
    practicalTip:
      'Visit Pit 1 right at 08:30 opening or after 15:00 to avoid peak tour buses; allow 45 minutes by metro and shuttle from Xi’an North.',
    position: [-1.75, 1.45, -0.35],
    camera: {
      position: [-4.6, 3.5, 3.2],
      target: [-1.75, 0.95, -0.35],
    },
  },
  {
    id: 'guilin-li-river-karst',
    index: 3,
    badge: 'Karst Corridor',
    label: 'Li River Karst Peaks',
    region: 'Guilin & Yangshuo · Guangxi',
    summary:
      'Towering limestone spires flank the 83 km river route from Guilin to Yangshuo, showcasing China’s iconic southern ink-painting landscape.',
    practicalTip:
      'Book a 4-star morning river cruise from Zhujiang Pier or take the high-speed train to Yangshuo Station (Xingping) for sunset viewpoints.',
    position: [0.55, 1.42, 1.95],
    camera: {
      position: [3.2, 3.2, 5.6],
      target: [0.55, 0.75, 1.95],
    },
  },
]

const exhibitionModules = [
  {
    code: '01 · Spatial Atlas',
    name: 'Interactive 3D China & Landmark Dioramas',
    detail:
      'Explore museum-style relief terrain and architectural models for the Forbidden City, Terracotta Army, Zhangjiajie, and the Li River with zero mobile bloat.',
    status: 'Engine Active · GLB Assets Phase 3',
    to: null as string | null,
  },
  {
    code: '02 · Entry Compliance',
    name: '240-Hour Visa-Free Transit Calculator',
    detail:
      'Check 57 eligible nationalities, 65 open ports of entry, and exact departure deadlines counted from 00:00 the day after arrival.',
    status: 'Launch 240-Hour Calculator →',
    to: '/tools/240-hour-visa-free-checker/',
  },
  {
    code: '03 · Field Logistics',
    name: '10-Day Classic Route, Rail, eSIM & Stays',
    detail:
      'Compare high-speed bullet train transfers, vetted Beijing and Xi’an hotel neighborhoods, and foreign-card setup for Alipay and WeChat Pay.',
    status: 'Scheduled Phase 4',
    to: null as string | null,
  },
]
</script>

<template>
  <div class="space-y-14">
    <section class="space-y-8">
      <div class="max-w-3xl space-y-4">
        <p class="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-teal uppercase">
          <span class="inline-block h-2 w-2 rounded-full bg-cinnabar" aria-hidden="true" />
          Museum Diorama Edition · English Overseas Guide
        </p>

        <h1 class="text-3xl font-bold tracking-tight text-ink sm:text-5xl">
          Understand China’s Geography, Landmarks &amp; Rail Routes in 3D
        </h1>

        <p class="text-lg leading-relaxed text-muted">
          China 3D Guide replaces flat wall-of-text travel blogs with architectural dioramas, spatial itineraries, and
          practical English logistics built specifically for first-time international visitors.
        </p>
      </div>

      <DioramaStage
        title="China Classic Corridor — 3D Relief Diorama Preview"
        caption="Procedural low-poly exhibition relief · Beijing → Xi’an → Guilin high-speed rail corridor"
        poster-src="/posters/china-macro-demo.webp"
        poster-alt="Isometric museum diorama relief map of China showing Beijing’s Forbidden City, Xi’an’s Terracotta Army, and Guilin’s Li River karst peaks connected by a teal rail line"
        fetch-priority="high"
        :initial-camera="demoCamera"
        :hotspots="demoHotspots"
      />
    </section>

    <section aria-labelledby="pillars-heading" class="space-y-6">
      <div class="space-y-1">
        <p class="text-xs font-bold tracking-widest text-teal uppercase">
          Exhibition Architecture
        </p>
        <h2 id="pillars-heading" class="text-2xl font-bold text-ink">
          Core Planning Pillars
        </h2>
      </div>

      <div class="grid gap-6 md:grid-cols-3">
        <article v-for="item in exhibitionModules" :key="item.code" class="exhibition-card flex flex-col justify-between p-6">
          <div class="space-y-3">
            <p class="text-xs font-bold tracking-wider text-cinnabar uppercase">
              {{ item.code }}
            </p>
            <h3 class="text-lg font-bold text-ink">
              {{ item.name }}
            </h3>
            <p class="text-sm leading-relaxed text-muted">
              {{ item.detail }}
            </p>
          </div>
          <div class="mt-5 border-t border-border pt-3 text-xs font-semibold">
            <NuxtLink
              v-if="item.to"
              :to="item.to"
              class="text-cinnabar underline decoration-border-strong underline-offset-4 transition-colors hover:text-cinnabar-hover"
            >
              {{ item.status }}
            </NuxtLink>
            <span v-else class="text-teal">
              {{ item.status }}
            </span>
          </div>
        </article>
      </div>
    </section>

    <section aria-labelledby="essentials-heading" class="space-y-5">
      <div class="space-y-1">
        <p class="text-xs font-bold tracking-widest text-teal uppercase">
          Pre-Departure Readiness
        </p>
        <h2 id="essentials-heading" class="text-2xl font-bold text-ink">
          Essential Connectivity Before You Land
        </h2>
      </div>

      <AffiliateCard placement-id="home-esim-airalo" page-slug="home" />
    </section>
  </div>
</template>
