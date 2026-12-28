<script setup lang="ts">
import { getItineraryBySlug } from '~/utils/content/itineraries'
import { getEditorialPlate } from '~/utils/content/plates'
import { buildBreadcrumbSchema, buildWebPageSchema } from '~/utils/seo'

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const siteName = config.public.siteName

const path = '/itineraries/'
const title = 'China Rail Itineraries — 7-Day, 10-Day & 14-Day Routes'
const description =
  'Curated China high-speed rail itineraries: 7-day urban express, 10-day classic nature corridor, and 14-day grand loop linking Beijing, Chengdu, and Shanghai.'

const classic = getItineraryBySlug('10-day-classic-china')
const express = getItineraryBySlug('7-day-beijing-xian-shanghai')
const grand = getItineraryBySlug('14-day-grand-china')
const corridorPlate = getEditorialPlate(classic.plateId)
const expressPlate = getEditorialPlate(express.plateId)
const suzhouPlate = getEditorialPlate('suzhou-gardens')

const routeMatrix = [
  {
    route: '7-Day Express Triangle',
    to: '/itineraries/7-day-beijing-xian-shanghai/',
    hubs: 'Beijing → Xi’an → Shanghai',
    visaFit: '240h Transit Eligible',
    budget: '$990 – $1,525 pp',
    bestFor: 'One-week urban culture & fast rail',
  },
  {
    route: '10-Day Classic Corridor',
    to: '/itineraries/10-day-classic-china/',
    hubs: 'Beijing → Xi’an → Zhangjiajie → Guilin',
    visaFit: '240h Transit Eligible',
    budget: '$1,450 – $2,150 pp',
    bestFor: 'First-timers wanting peaks & karst rivers',
  },
  {
    route: '14-Day Grand Rail Loop',
    to: '/itineraries/14-day-grand-china/',
    hubs: 'Beijing → Xi’an → Chengdu → Guilin → Shanghai/Suzhou',
    visaFit: '30-Day Visa-Free / L-Visa',
    budget: '$1,795 – $2,710 pp',
    bestFor: 'Two-week deep north-to-south panorama',
  },
]

usePageSeo({
  title,
  description,
  path,
  ogImage: corridorPlate.src,
  ogImageAlt: corridorPlate.alt,
  jsonLd: [
    buildWebPageSchema({
      type: 'CollectionPage',
      siteUrl,
      siteName,
      path,
      title,
      description,
    }),
    buildBreadcrumbSchema(siteUrl, [
      { name: 'Home', path: '/' },
      { name: 'Itineraries', path },
    ]),
  ],
})
</script>

<template>
  <div class="space-y-20 lg:space-y-24">
    <!-- Channel Masthead -->
    <header class="grid gap-8 border-b border-[var(--border-hairline)] pb-12 lg:grid-cols-12 lg:items-end">
      <div class="space-y-4 lg:col-span-8">
        <p class="editorial-eyebrow text-[var(--accent-seal)]">
          CHANNEL 01 · ITINERARIES · 03 RAIL CORRIDORS
        </p>
        <h1 class="font-serif text-4xl font-normal tracking-[-0.025em] text-[var(--ink-primary)] sm:text-5xl">
          China Rail Corridors &amp; Multi-City Itineraries
        </h1>
        <p class="editorial-prose text-[var(--ink-secondary)]">
          Three paced overland blueprints built around China’s 350 km/h Fuxing bullet-train spine—from a lean seven-day
          240-hour visa-free triangle to a fourteen-day loop linking Beijing, Chengdu’s panda basin, Guilin, and Suzhou.
        </p>
      </div>
      <div class="lg:col-span-4 lg:text-right">
        <NuxtLink
          to="/exhibits/china-trip-budget-estimator/"
          class="editorial-link font-mono text-xs tracking-[0.12em] text-[var(--accent-pine)] uppercase"
        >
          Compare Costs in Budget Estimator →
        </NuxtLink>
      </div>
    </header>

    <!-- Route 01: Asymmetric 7/5 Flagship 10-Day Corridor -->
    <section aria-labelledby="flagship-route-heading" class="grid gap-10 lg:grid-cols-12 lg:items-start">
      <figure class="space-y-3 lg:col-span-7">
        <NuxtLink :to="classic.path" class="editorial-plate-frame block aspect-[16/10]">
          <img
            :src="corridorPlate.src"
            :alt="corridorPlate.alt"
            :width="corridorPlate.width"
            :height="corridorPlate.height"
            fetchpriority="high"
            decoding="async"
            class="editorial-plate-img h-full w-full object-cover"
          >
        </NuxtLink>
        <figcaption class="editorial-figure-caption">
          {{ corridorPlate.caption }}
        </figcaption>
      </figure>

      <div class="space-y-6 lg:col-span-5 lg:border-l lg:border-[var(--border-hairline)] lg:pl-8">
        <div class="space-y-3">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            ROUTE 01 · 10 DAYS / 9 NIGHTS · NATURE &amp; HERITAGE
          </p>
          <h2 id="flagship-route-heading" class="font-serif text-3xl font-normal text-[var(--ink-primary)]">
            <NuxtLink :to="classic.path" class="transition-colors hover:text-[var(--accent-seal)]">
              {{ classic.name }}
            </NuxtLink>
          </h2>
          <p class="text-base leading-relaxed text-[var(--ink-secondary)]">
            {{ classic.heroLead }}
          </p>
        </div>

        <ol class="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          <li
            v-for="chapter in classic.chapters"
            :key="chapter.id"
            class="flex items-baseline justify-between gap-4 py-3 text-sm"
          >
            <div>
              <span class="font-mono text-[11px] tracking-[0.1em] text-[var(--accent-seal)] uppercase">
                {{ chapter.dayRange }}
              </span>
              <p class="font-serif text-base font-normal text-[var(--ink-primary)]">
                {{ chapter.region }} — {{ chapter.title }}
              </p>
            </div>
            <NuxtLink :to="chapter.landmarkPath" class="editorial-link shrink-0 text-xs font-semibold text-[var(--accent-pine)]">
              Dossier →
            </NuxtLink>
          </li>
        </ol>

        <div class="flex flex-wrap items-center gap-4">
          <NuxtLink
            :to="classic.path"
            class="inline-flex items-center border border-[var(--accent-seal)] bg-[var(--accent-seal)] px-5 py-2.5 text-sm font-semibold text-[var(--bg-surface)] transition-colors hover:bg-[var(--accent-seal-hover)]"
          >
            Open 10-Day Blueprint →
          </NuxtLink>
          <NuxtLink to="/exhibits/china-rail-corridor/" class="editorial-link text-sm font-semibold text-[var(--ink-primary)]">
            Rail Elevation Profile →
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Route 02: Reversed 5/7 Express 7-Day Urban Triangle -->
    <section aria-labelledby="express-route-heading" class="grid gap-10 border-t border-[var(--border-hairline)] pt-16 lg:grid-cols-12 lg:items-start">
      <div class="space-y-6 lg:col-span-5 lg:border-r lg:border-[var(--border-hairline)] lg:pr-8">
        <div class="space-y-3">
          <p class="editorial-eyebrow text-[var(--accent-seal)]">
            ROUTE 02 · 7 DAYS / 6 NIGHTS · URBAN TRIANGLE
          </p>
          <h2 id="express-route-heading" class="font-serif text-3xl font-normal text-[var(--ink-primary)]">
            <NuxtLink :to="express.path" class="transition-colors hover:text-[var(--accent-seal)]">
              {{ express.name }}
            </NuxtLink>
          </h2>
          <p class="text-base leading-relaxed text-[var(--ink-secondary)]">
            {{ express.heroLead }}
          </p>
        </div>

        <ol class="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          <li
            v-for="chapter in express.chapters"
            :key="chapter.id"
            class="flex items-baseline justify-between gap-4 py-3 text-sm"
          >
            <div>
              <span class="font-mono text-[11px] tracking-[0.1em] text-[var(--accent-pine)] uppercase">
                {{ chapter.dayRange }}
              </span>
              <p class="font-serif text-base font-normal text-[var(--ink-primary)]">
                {{ chapter.region }} — {{ chapter.title }}
              </p>
            </div>
            <NuxtLink :to="chapter.stayPath || chapter.landmarkPath" class="editorial-link shrink-0 text-xs font-semibold text-[var(--accent-seal)]">
              Stays →
            </NuxtLink>
          </li>
        </ol>

        <div class="flex flex-wrap items-center gap-4">
          <NuxtLink
            :to="express.path"
            class="inline-flex items-center border border-[var(--ink-primary)] bg-[var(--ink-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--bg-surface)] transition-colors hover:border-[var(--accent-seal)] hover:bg-[var(--accent-seal)]"
          >
            Open 7-Day Express Route →
          </NuxtLink>
          <NuxtLink to="/stays/shanghai-where-to-stay/" class="editorial-link text-sm font-semibold text-[var(--ink-primary)]">
            Where to Stay in Shanghai
          </NuxtLink>
        </div>
      </div>

      <figure class="space-y-3 lg:col-span-7">
        <NuxtLink :to="express.path" class="editorial-plate-frame block aspect-[16/9]">
          <img
            :src="expressPlate.src"
            :alt="expressPlate.alt"
            :width="expressPlate.width"
            :height="expressPlate.height"
            loading="lazy"
            decoding="async"
            class="editorial-plate-img h-full w-full object-cover"
          >
        </NuxtLink>
        <figcaption class="editorial-figure-caption">
          {{ expressPlate.caption }}
        </figcaption>
      </figure>
    </section>

    <!-- Route 03: Asymmetric 7/5 Grand 14-Day Loop -->
    <section aria-labelledby="grand-route-heading" class="grid gap-10 border-t border-[var(--border-hairline)] pt-16 lg:grid-cols-12 lg:items-start">
      <figure class="space-y-3 lg:col-span-7">
        <NuxtLink :to="grand.path" class="editorial-plate-frame block aspect-[16/9]">
          <img
            :src="suzhouPlate.src"
            :alt="suzhouPlate.alt"
            :width="suzhouPlate.width"
            :height="suzhouPlate.height"
            loading="lazy"
            decoding="async"
            class="editorial-plate-img h-full w-full object-cover"
          >
        </NuxtLink>
        <figcaption class="editorial-figure-caption">
          {{ suzhouPlate.caption }}
        </figcaption>
      </figure>

      <div class="space-y-6 lg:col-span-5 lg:border-l lg:border-[var(--border-hairline)] lg:pl-8">
        <div class="space-y-3">
          <p class="editorial-eyebrow text-[var(--accent-seal)]">
            ROUTE 03 · 14 DAYS / 13 NIGHTS · FIVE-REGION GRAND LOOP
          </p>
          <h2 id="grand-route-heading" class="font-serif text-3xl font-normal text-[var(--ink-primary)]">
            <NuxtLink :to="grand.path" class="transition-colors hover:text-[var(--accent-seal)]">
              {{ grand.shortTitle }}
            </NuxtLink>
          </h2>
          <p class="text-base leading-relaxed text-[var(--ink-secondary)]">
            {{ grand.heroLead }}
          </p>
        </div>

        <ol class="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          <li
            v-for="chapter in grand.chapters"
            :key="chapter.id"
            class="flex items-baseline justify-between gap-4 py-3 text-sm"
          >
            <div>
              <span class="font-mono text-[11px] tracking-[0.1em] text-[var(--accent-seal)] uppercase">
                {{ chapter.dayRange }}
              </span>
              <p class="font-serif text-base font-normal text-[var(--ink-primary)]">
                {{ chapter.region }} — {{ chapter.title }}
              </p>
            </div>
            <NuxtLink :to="chapter.landmarkPath" class="editorial-link shrink-0 text-xs font-semibold text-[var(--accent-pine)]">
              Guide →
            </NuxtLink>
          </li>
        </ol>

        <div class="flex flex-wrap items-center gap-4">
          <NuxtLink
            :to="grand.path"
            class="inline-flex items-center border border-[var(--accent-seal)] bg-[var(--accent-seal)] px-5 py-2.5 text-sm font-semibold text-[var(--bg-surface)] transition-colors hover:bg-[var(--accent-seal-hover)]"
          >
            Open 14-Day Grand Loop →
          </NuxtLink>
          <NuxtLink to="/landmarks/chengdu-panda-base/" class="editorial-link text-sm font-semibold text-[var(--ink-primary)]">
            Chengdu Panda Base Guide
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Route Comparison Matrix (4/8 Split) -->
    <section aria-labelledby="route-comparison-heading" class="grid gap-10 border-t border-[var(--border-hairline)] pt-16 lg:grid-cols-12">
      <div class="space-y-3 lg:col-span-4">
        <p class="editorial-eyebrow text-[var(--accent-pine)]">
          CHOOSING YOUR PACING
        </p>
        <h2 id="route-comparison-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
          Three Rail Corridors Side by Side
        </h2>
        <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
          Match your route to your visa window and seasonal weather. Check monthly rainfall across all hubs in our
          <NuxtLink to="/exhibits/china-climate-calendar/" class="editorial-link font-semibold text-[var(--accent-seal)]">
            Climate &amp; Crowd Exhibit
          </NuxtLink>.
        </p>
      </div>

      <div class="exhibition-card overflow-x-auto lg:col-span-8">
        <table class="w-full min-w-[620px] border-collapse text-left text-sm">
          <thead>
            <tr class="border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] font-mono text-[11px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
              <th scope="col" class="px-4 py-3.5 font-medium">Itinerary</th>
              <th scope="col" class="px-4 py-3.5 font-medium">City Sequence</th>
              <th scope="col" class="px-4 py-3.5 font-medium">Entry Fit</th>
              <th scope="col" class="px-4 py-3.5 font-medium">Mid-Range Est.</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[var(--border-hairline)]">
            <tr v-for="row in routeMatrix" :key="row.route" class="bg-[var(--bg-surface)]">
              <th scope="row" class="bg-[var(--bg-surface)] px-4 py-3.5 font-semibold text-[var(--ink-primary)]">
                <NuxtLink :to="row.to" class="editorial-link text-[var(--accent-seal)]">
                  {{ row.route }}
                </NuxtLink>
              </th>
              <td class="px-4 py-3.5 text-xs text-[var(--ink-secondary)]">{{ row.hubs }}</td>
              <td class="px-4 py-3.5 text-xs font-semibold text-[var(--accent-pine)]">{{ row.visaFit }}</td>
              <td class="px-4 py-3.5 font-mono text-xs text-[var(--ink-primary)]">{{ row.budget }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>
