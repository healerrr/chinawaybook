<script setup lang="ts">
import { getDioramaAsset } from '~/utils/diorama/assets'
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

const macroDiorama = getDioramaAsset('china-macro')

const exhibitionModules = [
  {
    code: '01 · Spatial Atlas',
    name: 'Interactive 3D China & Landmark Dioramas',
    detail:
      'Explore museum-style relief terrain and architectural models for the Forbidden City, Terracotta Army, Zhangjiajie, and the Li River with zero mobile bloat.',
    status: '5 Compressed 3D Models Ready',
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
        :title="macroDiorama.title"
        :caption="macroDiorama.caption"
        :model-url="macroDiorama.modelPath"
        :poster-src="macroDiorama.posterPath"
        :poster-alt="macroDiorama.posterAlt"
        fetch-priority="high"
        :initial-camera="macroDiorama.initialCamera"
        :hotspots="macroDiorama.hotspots"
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
