<script setup lang="ts">
import type { ArticleSidebarMeta, ArticleTocItem } from '~/components/EditorialArticleShell.vue'
import { getEditorialPlate } from '~/utils/content/plates'
import { getExhibitTripStackItem } from '~/utils/content/exhibit-stack'
import {
  FORBIDDEN_CITY_AXIS_WAYPOINTS,
  FORBIDDEN_CITY_EXHIBIT_ESSAY,
  FORBIDDEN_CITY_EXHIBIT_FAQS,
} from '~/utils/exhibits/forbidden-city-axis'
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildFaqPageSchema,
  buildWebPageSchema,
} from '~/utils/seo'

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const siteName = config.public.siteName

const path = '/exhibits/forbidden-city-axis/'
const title = 'Forbidden City Central Axis — Interactive Architectural Exhibit'
const description =
  'Scrub Beijing’s 1,450-meter Forbidden City south-to-north axis in an interactive SVG plan and elevation exhibit with gate strategy, timing, and essay.'
const plate = getEditorialPlate('forbidden-city')

const tocItems: ArticleTocItem[] = [
  ...FORBIDDEN_CITY_EXHIBIT_ESSAY.map(section => ({
    id: section.id,
    label: section.heading,
  })),
  { id: 'axial-measurements', label: 'Six-Stage Measurements Table' },
  { id: 'palace-verification', label: 'Official Ticketing Notice' },
  { id: 'exhibit-faq', label: 'Axis & Visiting FAQ' },
]

const sidebarMeta: ArticleSidebarMeta[] = [
  { label: 'LENGTH', value: '1,450 Meters' },
  { label: 'STATIONS', value: '6 Axial Thresholds' },
  { label: 'FORMAT', value: 'Plan & Elevation' },
  { label: 'VERIFIED', value: 'DEC 2026' },
]

const relatedLinks = [
  {
    title: 'Forbidden City Field Guide',
    category: 'Companion Dossier',
    description: 'Complete 7-day 20:00 China Standard Time (UTC+8) ticket booking timetable, seasonal hours, and Treasure Gallery notes.',
    to: '/landmarks/forbidden-city/',
    meta: 'Beijing · Imperial Axis',
  },
  {
    title: '10-Day Classic China Itinerary',
    category: 'Flagship Route',
    description: 'See how Day 2 in Beijing connects to Xi’an, Zhangjiajie, and Guilin by high-speed rail.',
    to: '/itineraries/10-day-classic-china/',
    meta: '10 Days · 4 Hubs',
  },
  {
    title: 'Where to Stay in Beijing',
    category: 'City Basecamp',
    description: 'Compare Dongcheng, Wangfujing, and Qianmen hotels within walking distance of Meridian Gate.',
    to: '/stays/beijing-where-to-stay/',
    meta: '4 Districts Reviewed',
  },
  {
    title: '240-Hour Visa-Free Transit Checker',
    category: 'Interactive Tool',
    description: 'Confirm your passport eligibility, Beijing PEK/PKX arrival port, and exact departure deadline.',
    to: '/tools/240-hour-visa-free-checker/',
    meta: '57 Countries · 65 Ports',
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
    buildFaqPageSchema([...FORBIDDEN_CITY_EXHIBIT_FAQS]),
    buildBreadcrumbSchema(siteUrl, [
      { name: 'Home', path: '/' },
      { name: 'Exhibits', path: '/exhibits/' },
      { name: 'Forbidden City Central Axis', path },
    ]),
  ],
})
</script>

<template>
  <article class="space-y-16">
    <!-- Exhibit Masthead -->
    <header class="space-y-6 border-b border-[var(--border-hairline)] pb-10">
      <nav aria-label="Breadcrumb" class="editorial-eyebrow flex flex-wrap items-center gap-2 text-[var(--ink-secondary)]">
        <NuxtLink to="/" class="transition-colors hover:text-[var(--ink-primary)]">
          Home
        </NuxtLink>
        <span aria-hidden="true">/</span>
        <NuxtLink to="/exhibits/" class="transition-colors hover:text-[var(--ink-primary)]">
          Exhibits
        </NuxtLink>
        <span aria-hidden="true">/</span>
        <span class="text-[var(--accent-seal)]">Forbidden City Central Axis</span>
      </nav>

      <div class="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div class="max-w-3xl space-y-4">
          <p class="editorial-eyebrow inline-flex flex-wrap items-center gap-2 text-[var(--accent-seal)]">
            <span class="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent-seal)]" aria-hidden="true" />
            <span>INTERACTIVE FEATURE · BEIJING 39.9°N · VERIFIED DEC 2026</span>
          </p>

          <h1 class="font-serif text-3xl font-normal tracking-[-0.025em] text-[var(--ink-primary)] sm:text-5xl">
            Walking the Forbidden City’s 1,450-Meter Imperial Axis
          </h1>

          <p class="editorial-prose text-[var(--ink-secondary)]">
            Scrub from the southern Meridian Gate across the three-tiered marble terraces of the Outer Court to Jingshan’s
            northern hilltop overlook—comparing architectural ridge heights and midday crowd pinch points along the way.
          </p>
        </div>

        <div class="shrink-0 lg:pt-6">
          <TripStackButton :item="getExhibitTripStackItem(path)" />
        </div>
      </div>
    </header>

    <!-- Full-Width Museum SVG Interactive Stage -->
    <ForbiddenCityAxisExhibit />

    <!-- 720px Static Editorial Context (650+ Words) + 300px Sticky TOC & Ad-Ready Sidebar -->
    <EditorialArticleShell :toc="tocItems" :meta-items="sidebarMeta">
      <section
        v-for="(section, index) in FORBIDDEN_CITY_EXHIBIT_ESSAY"
        :id="section.id"
        :key="section.id"
        :aria-labelledby="`${section.id}-heading`"
        class="scroll-mt-8 space-y-4"
        :class="index > 0 ? 'border-t border-[var(--border-hairline)] pt-12' : ''"
      >
        <p class="editorial-eyebrow text-[var(--accent-pine)]">
          {{ section.eyebrow }}
        </p>
        <h2 :id="`${section.id}-heading`" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
          {{ section.heading }}
        </h2>
        <div class="editorial-prose space-y-4 text-[var(--ink-primary)]">
          <p v-for="paragraph in section.paragraphs" :key="paragraph">
            {{ paragraph }}
          </p>
        </div>
      </section>

      <!-- Architectural Measurements & Crowd Timing Table (SSR) -->
      <section id="axial-measurements" aria-labelledby="measurements-heading" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-2">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            05 · REFERENCE MATRIX
          </p>
          <h2 id="measurements-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            Six-Stage Axial Measurements &amp; Crowd Comparison
          </h2>
        </div>

        <div class="exhibition-card overflow-x-auto">
          <table class="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr class="border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] font-mono text-[11px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
                <th scope="col" class="px-4 py-3.5 font-medium">Station</th>
                <th scope="col" class="px-4 py-3.5 font-medium">Distance</th>
                <th scope="col" class="px-4 py-3.5 font-medium">Height</th>
                <th scope="col" class="px-4 py-3.5 font-medium">08:30 Crowd</th>
                <th scope="col" class="px-4 py-3.5 font-medium">11:30 Crowd</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--border-hairline)]">
              <tr
                v-for="wp in FORBIDDEN_CITY_AXIS_WAYPOINTS"
                :key="wp.id"
                class="bg-[var(--bg-surface)]"
              >
                <th scope="row" class="bg-[var(--bg-surface)] px-4 py-3.5 font-semibold text-[var(--ink-primary)]">
                  {{ wp.index }} · {{ wp.name }}
                </th>
                <td class="px-4 py-3.5 font-mono text-xs text-[var(--ink-primary)]">
                  {{ wp.distanceMeters }} m
                </td>
                <td class="px-4 py-3.5 font-mono text-xs text-[var(--accent-pine)]">
                  {{ wp.elevationMeters.toFixed(1) }} m
                </td>
                <td class="px-4 py-3.5 text-xs text-[var(--accent-pine)]">
                  {{ wp.morningCrowd }}
                </td>
                <td class="px-4 py-3.5 text-xs font-semibold text-[var(--accent-seal)]">
                  {{ wp.middayCrowd }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- Official Verification Notice -->
      <aside
        id="palace-verification"
        role="note"
        aria-label="Official Palace Museum ticketing verification notice"
        class="exhibition-card scroll-mt-8 border-l-2 border-l-[var(--accent-pine)] bg-[var(--bg-surface)] p-6"
      >
        <div class="space-y-2">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            06 · OFFICIAL VERIFICATION NOTICE
          </p>
          <h2 class="font-serif text-lg font-normal text-[var(--ink-primary)]">
            Confirm Palace Museum Hours &amp; Passport Booking Windows
          </h2>
          <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
            Entry quotas, seasonal closing hours, Monday closures, and special gallery access are governed solely by the
            Palace Museum. Always verify current ticketing terms on the official portal (<code>bookingticket.dpm.org.cn</code>)
            seven days before your planned Beijing visit.
          </p>
        </div>
      </aside>

      <!-- Partner Placement -->
      <section aria-labelledby="exhibit-stay-heading" class="space-y-4 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-1.5">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            WALKING-DISTANCE BASECAMP
          </p>
          <h2 id="exhibit-stay-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
            Stay Near Donghuamen for an Unhurried 08:30 Entry
          </h2>
        </div>

        <AffiliateCard
          placement-id="landmark-forbidden-city-hotels"
          page-slug="forbidden-city-axis"
        />
      </section>

      <!-- Native <details> FAQ -->
      <section id="exhibit-faq" aria-labelledby="exhibit-faq-heading" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-1.5">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            07 · FREQUENTLY ASKED QUESTIONS
          </p>
          <h2 id="exhibit-faq-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            Planning Your Forbidden City Axis Walk
          </h2>
        </div>

        <div class="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          <details
            v-for="(item, index) in FORBIDDEN_CITY_EXHIBIT_FAQS"
            :key="item.question"
            class="group bg-[var(--bg-surface)] px-5 py-5"
            :open="index === 0"
          >
            <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-lg font-normal text-[var(--ink-primary)]">
              <span>{{ item.question }}</span>
              <span class="shrink-0 font-mono text-sm text-[var(--accent-pine)] transition-transform duration-200 group-open:rotate-45" aria-hidden="true">
                +
              </span>
            </summary>
            <p class="mt-3 border-t border-[var(--border-hairline)] pt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {{ item.answer }}
            </p>
          </details>
        </div>
      </section>

      <template #sidebar-extra>
        <div class="space-y-3">
          <p class="editorial-eyebrow text-[var(--ink-secondary)]">
            PAIR WITH THIS EXHIBIT
          </p>
          <NuxtLink
            to="/landmarks/forbidden-city/"
            class="editorial-link block font-serif text-base font-normal text-[var(--accent-seal)]"
          >
            Forbidden City Full Field Guide →
          </NuxtLink>
          <NuxtLink
            to="/stays/beijing-where-to-stay/"
            class="editorial-link block font-serif text-base font-normal text-[var(--ink-primary)]"
          >
            Where to Stay in Beijing →
          </NuxtLink>
        </div>
      </template>
    </EditorialArticleShell>

    <!-- Related Links -->
    <RelatedLinksGrid
      :links="relatedLinks"
      heading="Continue Exploring Beijing & the Corridor"
      eyebrow="CONNECTED DOSSIERS"
    />
  </article>
</template>
