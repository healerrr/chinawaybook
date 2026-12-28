<script setup lang="ts">
import { getItineraryBySlug } from '~/utils/content/itineraries'
import { getEditorialPlate } from '~/utils/content/plates'
import { buildBreadcrumbSchema, buildWebPageSchema } from '~/utils/seo'

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const siteName = config.public.siteName

const path = '/itineraries/'
const title = 'China Rail Itineraries — 7-Day & 10-Day Corridors'
const description =
  'Curated English China travel itineraries built around high-speed rail corridors: 10-day Beijing-to-Guilin nature loop and 7-day Beijing-Xi’an-Shanghai express.'

const classic = getItineraryBySlug('10-day-classic-china')
const express = getItineraryBySlug('7-day-beijing-xian-shanghai')
const corridorPlate = getEditorialPlate(classic.plateId)
const expressPlate = getEditorialPlate(express.plateId)

const seasonalCalendar = [
  {
    window: 'Mid-April – Late May',
    climate: 'Crisp north, lush south',
    visibility: 'High mountain & river clarity',
    crowdNote: 'Avoid May 1–5 Labor Day holiday peak',
  },
  {
    window: 'Mid-September – Early November',
    climate: 'Mild across all regions',
    visibility: 'Best Great Wall & Zhangjiajie clarity',
    crowdNote: 'Avoid Oct 1–7 National Day Golden Week',
  },
  {
    window: 'June – August',
    climate: 'Warm & humid; afternoon showers',
    visibility: 'Cloud-sea mist in Hunan & Guangxi',
    crowdNote: 'School summer peak; book rail 15 days out',
  },
  {
    window: 'December – February',
    climate: 'Cold dry north; cool south',
    visibility: 'Clear winter light in Beijing, Xi’an & Shanghai',
    crowdNote: 'Quiet museums except Lunar New Year week',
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
          CHANNEL 01 · ITINERARIES · 02 RAIL CORRIDORS
        </p>
        <h1 class="font-serif text-4xl font-normal tracking-[-0.025em] text-[var(--ink-primary)] sm:text-5xl">
          China Rail Corridors &amp; Multi-City Itineraries
        </h1>
        <p class="editorial-prose text-[var(--ink-secondary)]">
          Two paced blueprints built around China’s 350 km/h high-speed rail spine and 240-hour visa-free transit
          windows—whether you have seven days for the urban triangle or ten days for mountains and karst rivers.
        </p>
      </div>
      <div class="lg:col-span-4 lg:text-right">
        <NuxtLink
          to="/tools/240-hour-visa-free-checker/"
          class="editorial-link font-mono text-xs tracking-[0.12em] text-[var(--accent-pine)] uppercase"
        >
          Check 240-Hour Transit Eligibility →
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

    <!-- Seasonal Pacing Calendar Table (4/8 Split) -->
    <section aria-labelledby="seasonal-calendar-heading" class="grid gap-10 border-t border-[var(--border-hairline)] pt-16 lg:grid-cols-12">
      <div class="space-y-3 lg:col-span-4">
        <p class="editorial-eyebrow text-[var(--accent-pine)]">
          TIMING YOUR CORRIDOR
        </p>
        <h2 id="seasonal-calendar-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
          Seasonal Weather &amp; Holiday Windows
        </h2>
        <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
          Shoulder seasons balance northern walking weather with clear mountain visibility. Explore all twelve months
          interactively in our
          <NuxtLink to="/exhibits/china-climate-calendar/" class="editorial-link font-semibold text-[var(--accent-seal)]">
            Climate &amp; Crowd Exhibit
          </NuxtLink>.
        </p>
      </div>

      <div class="exhibition-card overflow-x-auto lg:col-span-8">
        <table class="w-full min-w-[600px] border-collapse text-left text-sm">
          <thead>
            <tr class="border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] font-mono text-[11px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
              <th scope="col" class="px-4 py-3.5 font-medium">Season</th>
              <th scope="col" class="px-4 py-3.5 font-medium">Climate</th>
              <th scope="col" class="px-4 py-3.5 font-medium">Sightlines</th>
              <th scope="col" class="px-4 py-3.5 font-medium">Crowd Planning</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[var(--border-hairline)]">
            <tr v-for="row in seasonalCalendar" :key="row.window" class="bg-[var(--bg-surface)]">
              <th scope="row" class="bg-[var(--bg-surface)] px-4 py-3.5 font-semibold text-[var(--ink-primary)]">
                {{ row.window }}
              </th>
              <td class="px-4 py-3.5 text-[var(--ink-secondary)]">{{ row.climate }}</td>
              <td class="px-4 py-3.5 text-[var(--ink-primary)]">{{ row.visibility }}</td>
              <td class="px-4 py-3.5 text-xs text-[var(--accent-pine)]">{{ row.crowdNote }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>
