<script setup lang="ts">
import type { ArticleSidebarMeta, ArticleTocItem } from '~/components/EditorialArticleShell.vue'
import { getEditorialPlate } from '~/utils/content/plates'
import { getExhibitTripStackItem } from '~/utils/content/exhibit-stack'
import {
  CHINA_RAIL_CORRIDOR_STATIONS,
  CHINA_RAIL_EXHIBIT_ESSAY,
  CHINA_RAIL_EXHIBIT_FAQS,
} from '~/utils/exhibits/china-rail-corridor'
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildFaqPageSchema,
  buildWebPageSchema,
} from '~/utils/seo'

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const siteName = config.public.siteName

const path = '/exhibits/china-rail-corridor/'
const title = 'China High-Speed Rail Corridor — Elevation & Speed Exhibit'
const description =
  'Scrub China’s 2,100 km north-to-south bullet train corridor from Beijing to Hong Kong in an interactive SVG terrain profile comparing rail vs flight legs.'
const plate = getEditorialPlate('china-macro')

const tocItems: ArticleTocItem[] = [
  ...CHINA_RAIL_EXHIBIT_ESSAY.map(section => ({
    id: section.id,
    label: section.heading,
  })),
  { id: 'corridor-data-table', label: 'Station-by-Station Rail Table' },
  { id: 'rail-verification', label: 'Official 12306 & NIA Notice' },
  { id: 'rail-exhibit-faq', label: 'High-Speed Rail Corridor FAQ' },
]

const sidebarMeta: ArticleSidebarMeta[] = [
  { label: 'SPAN', value: '2,120 Kilometers' },
  { label: 'HUBS', value: '5 Major Terminals' },
  { label: 'PEAK PASS', value: 'Qinling · 1,350 m' },
  { label: 'EXIT PORT', value: 'HK West Kowloon' },
]

const relatedLinks = [
  {
    title: '10-Day Classic China Itinerary',
    category: 'Flagship Route',
    description: 'Full day-by-day schedule, hotel basecamps, and budget built directly around these five rail terminals.',
    to: '/itineraries/10-day-classic-china/',
    meta: '10 Days · 4 Regions',
  },
  {
    title: 'China High-Speed Rail Field Guide',
    category: 'Operational Manual',
    description: 'Master 15-day 12306 ticket releases, foreign-passport boarding lanes, and seat classes.',
    to: '/guides/china-high-speed-rail/',
    meta: 'Fuxing · 12306',
  },
  {
    title: '240-Hour Visa-Free Transit Checker',
    category: 'Compliance Tool',
    description: 'Verify your inbound Beijing port and West Kowloon exit rail timing down to the exact minute.',
    to: '/tools/240-hour-visa-free-checker/',
    meta: '57 Countries · 65 Ports',
  },
  {
    title: 'Where to Stay in Zhangjiajie',
    category: 'City Basecamp',
    description: 'Plan transfers from Zhangjiajie West HSR Station or DYG Airport to Wulingyuan East Gate.',
    to: '/stays/zhangjiajie-where-to-stay/',
    meta: '4 Districts Reviewed',
  },
]

usePageSeo({
  title,
  description,
  path,
  ogType: 'article',
  ogImage: plate.src,
  ogImageAlt: plate.alt,
  jsonLd: [
    buildArticleSchema({
      siteUrl,
      siteName,
      path,
      headline: title,
      description,
      datePublished: '2026-12-28',
      dateModified: '2026-12-28',
      section: 'Interactive Exhibits',
    }),
    buildWebPageSchema({
      siteUrl,
      siteName,
      path,
      title,
      description,
    }),
    buildFaqPageSchema([...CHINA_RAIL_EXHIBIT_FAQS]),
    buildBreadcrumbSchema(siteUrl, [
      { name: 'Home', path: '/' },
      { name: 'Exhibits', path: '/exhibits/' },
      { name: 'China Rail Corridor Exhibit', path },
    ]),
  ],
})
</script>

<template>
  <article class="space-y-16">
    <header class="space-y-6 border-b border-[var(--border-hairline)] pb-10">
      <nav aria-label="Breadcrumb" class="editorial-eyebrow flex flex-wrap items-center gap-2 text-[var(--ink-secondary)]">
        <NuxtLink to="/" class="transition-colors hover:text-[var(--ink-primary)]">Home</NuxtLink>
        <span aria-hidden="true">/</span>
        <NuxtLink to="/exhibits/" class="transition-colors hover:text-[var(--ink-primary)]">Exhibits</NuxtLink>
        <span aria-hidden="true">/</span>
        <span class="text-[var(--accent-seal)]">China Rail Corridor</span>
      </nav>

      <div class="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div class="max-w-3xl space-y-4">
          <p class="editorial-eyebrow inline-flex flex-wrap items-center gap-2 text-[var(--accent-seal)]">
            <span class="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent-seal)]" aria-hidden="true" />
            <span>INTERACTIVE FEATURE · 39.89°N → 22.30°N · VERIFIED DEC 2026</span>
          </p>

          <h1 class="font-serif text-3xl font-normal tracking-[-0.025em] text-[var(--ink-primary)] sm:text-5xl">
            Across 2,120 Kilometers by Bullet Train: Elevation, Speed &amp; Station Transfers
          </h1>

          <p class="editorial-prose text-[var(--ink-secondary)]">
            Scrub south from Beijing West across the Qinling mountain barrier to Xi’an, Zhangjiajie, Guilin, and Hong
            Kong West Kowloon—comparing line speeds, terrain relief, and the one mountain leg where a short flight pays off.
          </p>
        </div>

        <div class="shrink-0 lg:pt-6">
          <TripStackButton :item="getExhibitTripStackItem(path)" />
        </div>
      </div>
    </header>

    <ChinaRailCorridorExhibit />

    <EditorialArticleShell :toc="tocItems" :meta-items="sidebarMeta">
      <section
        v-for="(section, idx) in CHINA_RAIL_EXHIBIT_ESSAY"
        :id="section.id"
        :key="section.id"
        :aria-labelledby="`${section.id}-heading`"
        class="scroll-mt-8 space-y-4"
        :class="idx > 0 ? 'border-t border-[var(--border-hairline)] pt-12' : ''"
      >
        <p class="editorial-eyebrow text-[var(--accent-pine)]">{{ section.eyebrow }}</p>
        <h2 :id="`${section.id}-heading`" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
          {{ section.heading }}
        </h2>
        <div class="editorial-prose space-y-4 text-[var(--ink-primary)]">
          <p v-for="paragraph in section.paragraphs" :key="paragraph">
            {{ paragraph }}
          </p>
        </div>
      </section>

      <!-- Station-by-Station Native HTML Table -->
      <section id="corridor-data-table" aria-labelledby="rail-table-heading" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-2">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">05 · STATION MATRIX</p>
          <h2 id="rail-table-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            Five-Hub Distance, Elevation &amp; Fare Comparison
          </h2>
        </div>

        <div class="exhibition-card overflow-x-auto">
          <table class="w-full min-w-[660px] border-collapse text-left text-sm">
            <thead>
              <tr class="border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] font-mono text-[11px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
                <th scope="col" class="px-4 py-3.5 font-medium">Hub &amp; Station</th>
                <th scope="col" class="px-4 py-3.5 font-medium">Distance</th>
                <th scope="col" class="px-4 py-3.5 font-medium">Speed</th>
                <th scope="col" class="px-4 py-3.5 font-medium">2nd Class Est.</th>
                <th scope="col" class="px-4 py-3.5 font-medium">Terrain Zone</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--border-hairline)]">
              <tr v-for="st in CHINA_RAIL_CORRIDOR_STATIONS" :key="st.id" class="bg-[var(--bg-surface)]">
                <th scope="row" class="bg-[var(--bg-surface)] px-4 py-3.5 font-semibold text-[var(--ink-primary)]">
                  {{ st.index }} · {{ st.city }} ({{ st.chineseStation }})
                </th>
                <td class="px-4 py-3.5 font-mono text-xs text-[var(--ink-primary)]">{{ st.distanceKm }} km</td>
                <td class="px-4 py-3.5 font-mono text-xs text-[var(--accent-pine)]">{{ st.cruisingKmh }} km/h</td>
                <td class="px-4 py-3.5 font-mono text-xs text-[var(--accent-seal)]">
                  {{ st.fareSecondClassUsd > 0 ? `~$${st.fareSecondClassUsd} USD` : 'Origin' }}
                </td>
                <td class="px-4 py-3.5 text-xs text-[var(--ink-secondary)]">{{ st.terrainZone }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <aside
        id="rail-verification"
        role="note"
        aria-label="Official rail schedule and transit verification notice"
        class="exhibition-card scroll-mt-8 border-l-2 border-l-[var(--accent-pine)] bg-[var(--bg-surface)] p-6"
      >
        <div class="space-y-2">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">06 · OFFICIAL VERIFICATION NOTICE</p>
          <h2 class="font-serif text-lg font-normal text-[var(--ink-primary)]">
            Verify Timetables on China Railway 12306 &amp; NIA Port Notices
          </h2>
          <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
            Train numbers, seasonal direct Zhangjiajie–Guilin services, fare bands, and Hong Kong West Kowloon
            co-located border clearance policies are regulated by China Railway 12306 and the National Immigration
            Administration (NIA). Always confirm live departure times 15 days prior to travel.
          </p>
        </div>
      </aside>

      <section aria-labelledby="rail-partner-heading" class="space-y-4 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-1.5">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">ENGLISH BOOKING DESK</p>
          <h2 id="rail-partner-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
            Reserve Corridor Bullet Trains with a Foreign Passport
          </h2>
        </div>

        <AffiliateCard
          placement-id="itinerary-trains-trip"
          page-slug="china-rail-corridor"
        />
      </section>

      <section id="rail-exhibit-faq" aria-labelledby="rail-faq-heading" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-1.5">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">07 · FREQUENTLY ASKED QUESTIONS</p>
          <h2 id="rail-faq-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            China High-Speed Rail Corridor FAQ
          </h2>
        </div>

        <div class="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          <details
            v-for="(item, index) in CHINA_RAIL_EXHIBIT_FAQS"
            :key="item.question"
            class="group bg-[var(--bg-surface)] px-5 py-5"
            :open="index === 0"
          >
            <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-lg font-normal text-[var(--ink-primary)]">
              <span>{{ item.question }}</span>
              <span class="shrink-0 font-mono text-sm text-[var(--accent-pine)] transition-transform duration-200 group-open:rotate-45" aria-hidden="true">+</span>
            </summary>
            <p class="mt-3 border-t border-[var(--border-hairline)] pt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {{ item.answer }}
            </p>
          </details>
        </div>
      </section>

      <template #sidebar-extra>
        <div class="space-y-3">
          <p class="editorial-eyebrow text-[var(--ink-secondary)]">COMPANION EXHIBITS</p>
          <NuxtLink to="/exhibits/forbidden-city-axis/" class="editorial-link block font-serif text-base font-normal text-[var(--ink-primary)]">
            Forbidden City Central Axis →
          </NuxtLink>
          <NuxtLink to="/exhibits/terracotta-vaults/" class="editorial-link block font-serif text-base font-normal text-[var(--accent-seal)]">
            Terracotta Army Vaults Cutaway →
          </NuxtLink>
        </div>
      </template>
    </EditorialArticleShell>

    <RelatedLinksGrid
      :links="relatedLinks"
      heading="Plan Every Leg & Station Transfer"
      eyebrow="CONNECTED RAIL & STAY GUIDES"
    />
  </article>
</template>
