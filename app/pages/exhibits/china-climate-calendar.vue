<script setup lang="ts">
import type { ArticleSidebarMeta, ArticleTocItem } from '~/components/EditorialArticleShell.vue'
import { getEditorialPlate } from '~/utils/content/plates'
import { getExhibitTripStackItem } from '~/utils/content/exhibit-stack'
import {
  CHINA_CLIMATE_EXHIBIT_ESSAY,
  CHINA_CLIMATE_EXHIBIT_FAQS,
  CHINA_CLIMATE_MONTHS,
} from '~/utils/exhibits/china-climate-calendar'
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildFaqPageSchema,
  buildWebPageSchema,
} from '~/utils/seo'

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const siteName = config.public.siteName

const path = '/exhibits/china-climate-calendar/'
const title = 'China 12-Month Climate & Holiday Crowd Planner Exhibit'
const description =
  'Compare monthly temperatures, rainfall, visibility, and Golden Week crowd spikes across Beijing, Xi’an, Zhangjiajie, Guilin, and Shanghai in interactive SVG.'
const plate = getEditorialPlate('li-river')

const tocItems: ArticleTocItem[] = [
  ...CHINA_CLIMATE_EXHIBIT_ESSAY.map(section => ({
    id: section.id,
    label: section.heading,
  })),
  { id: 'monthly-summary-table', label: '12-Month Reference Table' },
  { id: 'climate-verification', label: 'Official Holiday & Weather Notice' },
  { id: 'climate-exhibit-faq', label: 'Seasonal Planning FAQ' },
]

const sidebarMeta: ArticleSidebarMeta[] = [
  { label: 'COVERAGE', value: '12 Months · 5 Cities' },
  { label: 'TOP WINDOWS', value: 'Mid-Apr & Mid-Oct' },
  { label: 'AVOID', value: 'Oct 1–7 & May 1–5' },
  { label: 'FORMAT', value: 'Monthly Matrix' },
]

const relatedLinks = [
  {
    title: 'Best Time to Visit China: Field Guide',
    category: 'Companion Manual',
    description: 'Detailed quarterly climate breakdown, holiday bridge-day calendar, and regional packing checklist.',
    to: '/guides/best-time-to-visit-china/',
    meta: 'Seasonal Planning',
  },
  {
    title: '10-Day Classic China Itinerary',
    category: 'Flagship Route',
    description: 'Link Beijing, Xi’an, Zhangjiajie, and Guilin north-to-south during ideal spring or autumn windows.',
    to: '/itineraries/10-day-classic-china/',
    meta: '10 Days · 4 Regions',
  },
  {
    title: '7-Day Beijing, Xi’an & Shanghai Express',
    category: 'Express Route',
    description: 'Year-round cultural and high-speed rail triangle ideal even during crisp winter months.',
    to: '/itineraries/7-day-beijing-xian-shanghai/',
    meta: '7 Days · 3 Hubs',
  },
  {
    title: 'China 2,120 km Rail Corridor Exhibit',
    category: 'Interactive Exhibit',
    description: 'Inspect north-to-south terrain elevation and cruising speed across China’s bullet train spine.',
    to: '/exhibits/china-rail-corridor/',
    meta: '2,120 km Profile · 5 Hubs',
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
    buildFaqPageSchema([...CHINA_CLIMATE_EXHIBIT_FAQS]),
    buildBreadcrumbSchema(siteUrl, [
      { name: 'Home', path: '/' },
      { name: 'Exhibits', path: '/exhibits/' },
      { name: 'China Climate & Crowd Planner', path },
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
        <span class="text-[var(--accent-seal)]">China Climate &amp; Crowd Planner</span>
      </nav>

      <div class="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div class="max-w-3xl space-y-4">
          <p class="editorial-eyebrow inline-flex flex-wrap items-center gap-2 text-[var(--accent-seal)]">
            <span class="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent-seal)]" aria-hidden="true" />
            <span>INTERACTIVE FEATURE · 12 MONTHS · 5 CORRIDOR HUBS · VERIFIED DEC 2026</span>
          </p>

          <h1 class="font-serif text-3xl font-normal tracking-[-0.025em] text-[var(--ink-primary)] sm:text-5xl">
            Timing China: 12-Month Weather, Rainfall &amp; Holiday Crowd Matrix
          </h1>

          <p class="editorial-prose text-[var(--ink-secondary)]">
            Scrub January through December across Beijing, Xi’an, Zhangjiajie, Guilin, and Shanghai to balance daytime
            temperatures, southern monsoon rainfall, and China’s major national holiday surges before booking flights.
          </p>
        </div>

        <div class="shrink-0 lg:pt-6">
          <TripStackButton :item="getExhibitTripStackItem(path)" />
        </div>
      </div>
    </header>

    <ChinaClimateCalendarExhibit />

    <EditorialArticleShell :toc="tocItems" :meta-items="sidebarMeta">
      <section
        v-for="(section, idx) in CHINA_CLIMATE_EXHIBIT_ESSAY"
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

      <!-- Full 12-Month Native HTML Table (SSR) -->
      <section id="monthly-summary-table" aria-labelledby="monthly-table-heading" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-2">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">05 · ANNUAL REFERENCE MATRIX</p>
          <h2 id="monthly-table-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            12-Month Corridor Score, Beijing vs. Guilin Highs &amp; Crowd Calendar
          </h2>
        </div>

        <div class="exhibition-card overflow-x-auto">
          <table class="w-full min-w-[660px] border-collapse text-left text-sm">
            <thead>
              <tr class="border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] font-mono text-[11px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
                <th scope="col" class="px-4 py-3.5 font-medium">Month</th>
                <th scope="col" class="px-4 py-3.5 font-medium">Score</th>
                <th scope="col" class="px-4 py-3.5 font-medium">Beijing High</th>
                <th scope="col" class="px-4 py-3.5 font-medium">Guilin High / Rain</th>
                <th scope="col" class="px-4 py-3.5 font-medium">Crowd &amp; Holiday Note</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--border-hairline)]">
              <tr v-for="m in CHINA_CLIMATE_MONTHS" :key="m.shortLabel" class="bg-[var(--bg-surface)]">
                <th scope="row" class="bg-[var(--bg-surface)] px-4 py-3 font-semibold text-[var(--ink-primary)]">
                  {{ m.fullName }}
                </th>
                <td class="px-4 py-3 font-mono text-xs text-[var(--accent-pine)]">{{ m.suitabilityScore }} / 100</td>
                <td class="px-4 py-3 font-mono text-xs text-[var(--ink-primary)]">{{ m.cities.beijing.highC }}°C</td>
                <td class="px-4 py-3 font-mono text-xs text-[var(--ink-secondary)]">
                  {{ m.cities.guilin.highC }}°C · {{ m.cities.guilin.rainMm }} mm
                </td>
                <td class="px-4 py-3 text-xs" :class="m.crowdLevel === 'Extreme Peak' ? 'font-semibold text-[var(--accent-seal)]' : 'text-[var(--ink-secondary)]'">
                  {{ m.holidayAlert || `${m.crowdLevel} crowds — ${m.verdict}` }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <aside
        id="climate-verification"
        role="note"
        aria-label="Official Chinese holiday calendar and weather notice"
        class="exhibition-card scroll-mt-8 border-l-2 border-l-[var(--accent-pine)] bg-[var(--bg-surface)] p-6"
      >
        <div class="space-y-2">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">06 · OFFICIAL VERIFICATION NOTICE</p>
          <h2 class="font-serif text-lg font-normal text-[var(--ink-primary)]">
            Verify Annual State Council Holiday Dates &amp; Local Weather Advisories
          </h2>
          <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
            Exact public holiday calendars (including adjusted weekend workdays) are published annually by China’s State
            Council, while temporary park cableway or Li River cruise advisories are governed by local meteorological
            authorities. Always verify official holiday dates before booking non-refundable rail or flights.
          </p>
        </div>
      </aside>

      <section aria-labelledby="climate-partner-heading" class="space-y-4 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-1.5">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">SHOULDER-SEASON BOOKING</p>
          <h2 id="climate-partner-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
            Lock In Refundable Hotels for April–May &amp; Post-Golden-Week October
          </h2>
        </div>

        <AffiliateCard
          placement-id="itinerary-hotels-trip"
          page-slug="china-climate-calendar"
        />
      </section>

      <section id="climate-exhibit-faq" aria-labelledby="climate-faq-heading" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-1.5">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">07 · FREQUENTLY ASKED QUESTIONS</p>
          <h2 id="climate-faq-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            China Seasonal &amp; Holiday Planning FAQ
          </h2>
        </div>

        <div class="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          <details
            v-for="(item, index) in CHINA_CLIMATE_EXHIBIT_FAQS"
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
          <p class="editorial-eyebrow text-[var(--ink-secondary)]">MORE EXHIBITS</p>
          <NuxtLink to="/exhibits/forbidden-city-axis/" class="editorial-link block font-serif text-base font-normal text-[var(--ink-primary)]">
            Forbidden City Central Axis →
          </NuxtLink>
          <NuxtLink to="/exhibits/china-rail-corridor/" class="editorial-link block font-serif text-base font-normal text-[var(--ink-primary)]">
            2,120 km Rail Elevation Profile →
          </NuxtLink>
          <NuxtLink to="/exhibits/terracotta-vaults/" class="editorial-link block font-serif text-base font-normal text-[var(--accent-seal)]">
            Terracotta Army Vaults Cutaway →
          </NuxtLink>
        </div>
      </template>
    </EditorialArticleShell>

    <RelatedLinksGrid
      :links="relatedLinks"
      heading="Match Your Travel Month to the Right Rail Route"
      eyebrow="CONNECTED ITINERARIES & GUIDES"
    />
  </article>
</template>
