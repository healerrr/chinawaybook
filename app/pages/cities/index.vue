<script setup lang="ts">
import { getAllDailyCities, getCityGuidePath } from '~/utils/content/daily-cities'
import { getAllLandmarks } from '~/utils/content/landmarks'
import { getEditorialPhotoForStay } from '~/utils/content/photos'
import { getEditorialPlate } from '~/utils/content/plates'
import { getAllStays } from '~/utils/content/stays'
import { buildBreadcrumbSchema, buildWebPageSchema } from '~/utils/seo'

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const siteName = config.public.siteName

const path = '/cities/'
const title = 'Chinese Cities & Neighborhood Stays — 6-Hub Basecamp Index'
const description =
  'Neighborhood basecamp guides for Beijing, Xi’an, Zhangjiajie, Guilin, Shanghai, and Chengdu—comparing metro lines, HSR transfers, and foreign-ready hotels.'

const stays = getAllStays().map(stay => ({
  ...stay,
  photo: getEditorialPhotoForStay(stay.slug),
}))
const cityDossiers = getAllDailyCities().map(city => ({
  ...city,
  path: getCityGuidePath(city.id),
}))
const landmarks = getAllLandmarks().map(item => ({
  ...item,
  plate: getEditorialPlate(item.plateId),
}))

const railDistances = [
  { city: 'Beijing', stations: 'Beijing West (北京西) · PEK / PKX', idealNights: '3 Nights', stayLink: '/stays/beijing-where-to-stay/', landmarkLink: '/landmarks/forbidden-city/' },
  { city: 'Xi’an', stations: 'Xi’an North (西安北) · XIY', idealNights: '2 Nights', stayLink: '/stays/xian-where-to-stay/', landmarkLink: '/landmarks/terracotta-army/' },
  { city: 'Zhangjiajie', stations: 'Zhangjiajie West (张家界西) · DYG', idealNights: '2 Nights', stayLink: '/stays/zhangjiajie-where-to-stay/', landmarkLink: '/landmarks/zhangjiajie/' },
  { city: 'Guilin & Yangshuo', stations: 'Guilin North/West · Yangshuo (Xingping)', idealNights: '2–3 Nights', stayLink: '/stays/guilin-yangshuo-where-to-stay/', landmarkLink: '/landmarks/li-river/' },
  { city: 'Shanghai', stations: 'Shanghai Hongqiao (上海虹桥) · PVG / SHA', idealNights: '2–3 Nights', stayLink: '/stays/shanghai-where-to-stay/', landmarkLink: '/landmarks/suzhou-classical-gardens/' },
  { city: 'Chengdu', stations: 'Chengdu East (成都东) · TFU / CTU', idealNights: '3 Nights', stayLink: '/stays/chengdu-where-to-stay/', landmarkLink: '/landmarks/chengdu-panda-base/' },
]

usePageSeo({
  title,
  description,
  path,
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
      { name: 'Cities', path },
    ]),
  ],
})
</script>

<template>
  <div class="space-y-20 lg:space-y-24">
    <header class="grid gap-8 border-b border-[var(--border-hairline)] pb-12 lg:grid-cols-12 lg:items-end">
      <div class="space-y-4 lg:col-span-8">
        <p class="editorial-eyebrow text-[var(--accent-seal)]">
          CHANNEL 02 · CITIES &amp; NEIGHBORHOODS
        </p>
        <h1 class="font-serif text-4xl font-normal tracking-[-0.025em] text-[var(--ink-primary)] sm:text-5xl">
          Where to Base Yourself Across China
        </h1>
        <p class="editorial-prose text-[var(--ink-secondary)]">
          District selection in Chinese megacities determines how much time you spend walking historic courtyards versus
          changing metro lines with luggage. Compare vetted neighborhoods by rail-station proximity and evening pace.
        </p>
      </div>
      <div class="lg:col-span-4 lg:text-right">
        <NuxtLink
          to="/itineraries/14-day-grand-china/"
          class="editorial-link font-mono text-xs tracking-[0.12em] text-[var(--accent-pine)] uppercase"
        >
          Link 5 Hubs in Our 14-Day Grand Loop →
        </NuxtLink>
      </div>
    </header>

    <!-- Interactive China Corridor Hub Atlas -->
    <ChinaCorridorOverviewMap />

    <!-- Daily City Dispatch: 20 Regional Cities Beyond the Big Six -->
    <section aria-labelledby="cities-daily-dispatch-heading" class="space-y-6 border-t border-[var(--border-hairline)] pt-16">
      <div class="grid gap-4 lg:grid-cols-12 lg:items-end">
        <div class="space-y-2 lg:col-span-8">
          <p class="editorial-eyebrow text-[var(--accent-seal)]">
            DAILY DISPATCH · 20 UNDERRATED REGIONAL CITIES
          </p>
          <h2 id="cities-daily-dispatch-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            Secondary Rail Cities Worth Adding to Your Route
          </h2>
          <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
            Looking beyond China’s six major arrival hubs? Cycle through 20 curated regional stops—from Jingdezhen’s
            porcelain kilns and Quanzhou’s Maritime Silk Road alleys to Datong, Dali, and Chongqing.
          </p>
        </div>
        <div class="lg:col-span-4 lg:text-right">
          <NuxtLink
            to="/cities/underrated-china-cities/"
            class="editorial-link font-mono text-xs tracking-[0.12em] text-[var(--accent-seal)] uppercase"
          >
            Browse All 20 Underrated Cities →
          </NuxtLink>
        </div>
      </div>

      <DailyCityDispatch />

      <div class="exhibition-card space-y-3 p-5 sm:p-6">
        <div class="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            DIRECT LINKS TO ALL 20 REGIONAL CITY GUIDES
          </p>
          <span class="font-mono text-[10px] tracking-[0.1em] text-[var(--ink-secondary)] uppercase">
            2-DAY PLANS · STATIONS · 240H RULES
          </span>
        </div>
        <ul class="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          <li v-for="city in cityDossiers" :key="city.id">
            <NuxtLink
              :to="city.path"
              class="flex items-baseline justify-between gap-2 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-xs transition-colors hover:border-[var(--accent-seal)] hover:text-[var(--accent-seal)]"
            >
              <span class="font-semibold text-[var(--ink-primary)]">{{ city.index }} · {{ city.name }}</span>
              <span class="font-mono text-[10px] text-[var(--ink-secondary)]">{{ city.province }}</span>
            </NuxtLink>
          </li>
        </ul>
      </div>
    </section>

    <!-- Asymmetric 5/7 Neighborhood Stay Guides -->
    <section id="where-to-stay" aria-labelledby="stay-dossiers-heading" class="grid scroll-mt-24 gap-10 lg:grid-cols-12">
      <div class="space-y-3 lg:col-span-4">
        <p class="editorial-eyebrow text-[var(--accent-pine)]">
          01 · NEIGHBORHOOD BASECAMP GUIDES
        </p>
        <h2 id="stay-dossiers-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
          In-Depth District Comparisons
        </h2>
        <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
          Each city stay guide audits four neighborhoods against airport express links, high-speed rail terminals,
          foreign-passport hotel check-in reliability, and nightly rates.
        </p>
      </div>

      <div class="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] lg:col-span-8">
        <article
          v-for="(stay, idx) in stays"
          :key="stay.slug"
          class="grid gap-6 py-8 sm:grid-cols-12 sm:items-start"
        >
          <div class="space-y-3 sm:col-span-5">
            <NuxtLink :to="stay.path" class="editorial-plate-frame block aspect-[16/9]">
              <img
                :src="stay.photo.src"
                :alt="stay.photo.alt"
                :width="stay.photo.width"
                :height="stay.photo.height"
                loading="lazy"
                decoding="async"
                class="editorial-plate-img h-full w-full object-cover"
              >
            </NuxtLink>
            <div class="space-y-1">
              <p class="editorial-eyebrow text-[var(--accent-seal)]">
                CITY {{ String(idx + 1).padStart(2, '0') }} · {{ stay.city }} · {{ stay.neighborhoods.length }} DISTRICTS
              </p>
              <h3 class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
                <NuxtLink :to="stay.path" class="transition-colors hover:text-[var(--accent-seal)]">
                  {{ stay.breadcrumbLabel }}
                </NuxtLink>
              </h3>
            </div>
          </div>

          <div class="space-y-4 sm:col-span-7">
            <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
              {{ stay.heroSummary }}
            </p>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="hood in stay.neighborhoods"
                :key="hood.id"
                class="border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-primary)]"
              >
                {{ hood.name }}
              </span>
            </div>
            <NuxtLink :to="stay.path" class="editorial-link inline-block text-sm font-semibold text-[var(--accent-seal)]">
              Compare {{ stay.city }} Districts →
            </NuxtLink>
          </div>
        </article>
      </div>
    </section>

    <!-- Corridor Cities & Station Matrix -->
    <section aria-labelledby="city-matrix-heading" class="space-y-6 border-t border-[var(--border-hairline)] pt-16">
      <div class="max-w-3xl space-y-2">
        <p class="editorial-eyebrow text-[var(--accent-pine)]">
          02 · RAIL TERMINALS &amp; CORRIDOR HUBS
        </p>
        <h2 id="city-matrix-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
          Six Core Hubs by Station &amp; Recommended Stay Length
        </h2>
      </div>

      <div class="exhibition-card overflow-x-auto">
        <table class="w-full min-w-[640px] border-collapse text-left text-sm">
          <thead>
            <tr class="border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] font-mono text-[11px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
              <th scope="col" class="px-4 py-3.5 font-medium">City Hub</th>
              <th scope="col" class="px-4 py-3.5 font-medium">Primary Rail &amp; Air Gateways</th>
              <th scope="col" class="px-4 py-3.5 font-medium">Recommended Nights</th>
              <th scope="col" class="px-4 py-3.5 font-medium">Basecamp &amp; Landmark</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[var(--border-hairline)]">
            <tr v-for="row in railDistances" :key="row.city" class="bg-[var(--bg-surface)]">
              <th scope="row" class="bg-[var(--bg-surface)] px-4 py-3.5 font-semibold text-[var(--ink-primary)]">
                {{ row.city }}
              </th>
              <td class="px-4 py-3.5 text-[var(--ink-secondary)]">{{ row.stations }}</td>
              <td class="px-4 py-3.5 font-semibold text-[var(--accent-pine)]">{{ row.idealNights }}</td>
              <td class="px-4 py-3.5 text-xs">
                <div class="flex flex-wrap gap-4">
                  <NuxtLink :to="row.stayLink" class="editorial-link font-semibold text-[var(--accent-seal)]">
                    Stay Guide →
                  </NuxtLink>
                  <NuxtLink :to="row.landmarkLink" class="editorial-link font-semibold text-[var(--accent-pine)]">
                    Landmark Dossier →
                  </NuxtLink>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Visual City Plates Strip (Asymmetric 6/6) -->
    <section aria-labelledby="city-plates-heading" class="space-y-8 border-t border-[var(--border-hairline)] pt-16">
      <div class="space-y-1.5">
        <p class="editorial-eyebrow text-[var(--accent-pine)]">
          03 · REGIONAL ANCHORS
        </p>
        <h2 id="city-plates-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
          Explore Each Hub’s Architectural Anchor
        </h2>
      </div>

      <div class="grid gap-8 md:grid-cols-2">
        <article v-for="item in landmarks" :key="item.slug" class="space-y-3">
          <NuxtLink :to="item.path" class="editorial-plate-frame block aspect-[16/9]">
            <img
              :src="item.plate.src"
              :alt="item.plate.alt"
              :width="item.plate.width"
              :height="item.plate.height"
              loading="lazy"
              decoding="async"
              class="editorial-plate-img h-full w-full object-cover"
            >
          </NuxtLink>
          <div class="flex items-baseline justify-between gap-4 border-t border-[var(--border-hairline)] pt-3">
            <div>
              <p class="editorial-eyebrow text-[var(--accent-pine)]">{{ item.region }}</p>
              <h3 class="font-serif text-xl font-normal text-[var(--ink-primary)]">
                <NuxtLink :to="item.path" class="transition-colors hover:text-[var(--accent-seal)]">
                  {{ item.name }}
                </NuxtLink>
              </h3>
            </div>
            <NuxtLink :to="item.path" class="editorial-link shrink-0 text-xs font-semibold text-[var(--accent-seal)]">
              Open →
            </NuxtLink>
          </div>
        </article>
      </div>
    </section>
  </div>
</template>
