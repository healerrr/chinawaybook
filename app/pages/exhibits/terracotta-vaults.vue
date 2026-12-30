<script setup lang="ts">
import type { ArticleSidebarMeta, ArticleTocItem } from '~/components/EditorialArticleShell.vue'
import { getEditorialPlate } from '~/utils/content/plates'
import { getExhibitTripStackItem } from '~/utils/content/exhibit-stack'
import {
  TERRACOTTA_EXHIBIT_ESSAY,
  TERRACOTTA_EXHIBIT_FAQS,
  TERRACOTTA_VAULT_UNITS,
} from '~/utils/exhibits/terracotta-vaults'
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildFaqPageSchema,
  buildWebPageSchema,
} from '~/utils/seo'

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const siteName = config.public.siteName

const path = '/exhibits/terracotta-vaults/'
const title = 'Terracotta Army Excavation Vaults — Formation & Route Exhibit'
const description =
  'Explore Xi’an’s Terracotta Army Pits 1, 2, 3, and Lishan Bronze Chariots in an interactive SVG cutaway showing Qin battle units and 08:30 anti-crowd order.'
const plate = getEditorialPlate('terracotta-army')

const tocItems: ArticleTocItem[] = [
  ...TERRACOTTA_EXHIBIT_ESSAY.map(section => ({
    id: section.id,
    label: section.heading,
  })),
  { id: 'vaults-comparison-table', label: 'Five-Stage Vaults & Timing Table' },
  { id: 'museum-verification', label: 'Official Museum Notice' },
  { id: 'vaults-exhibit-faq', label: 'Terracotta Army Exhibit FAQ' },
]

const sidebarMeta: ArticleSidebarMeta[] = [
  { label: 'LOCATION', value: 'Lintong · Xi’an' },
  { label: 'SEQUENCE', value: 'Pit 1 → 3 → 2 → Lishan' },
  { label: 'TICKET', value: '120 CNY (All-In)' },
  { label: 'PACE', value: '3 – 3.5 Hours' },
]

const relatedLinks = [
  {
    title: 'Terracotta Army Field Guide',
    category: 'Companion Dossier',
    description: 'Detailed Lintong Metro Line 9 + Bus 613 transit breakdown, passport entry, and Xi’an North HSR timing.',
    to: '/landmarks/terracotta-army/',
    meta: 'Xi’an · Qin Vaults',
  },
  {
    title: 'Where to Stay in Xi’an',
    category: 'City Basecamp',
    description: 'Compare South Gate (Yongningmen), Bell Tower, and Qujiang districts by Metro Line 2 and Lintong access.',
    to: '/stays/xian-where-to-stay/',
    meta: '4 Districts Reviewed',
  },
  {
    title: 'China 2,100 km Rail Corridor Exhibit',
    category: 'Interactive Exhibit',
    description: 'Inspect the 4h 25m Beijing West → Xi’an North Fuxing leg and onward flight/rail transfer to Zhangjiajie.',
    to: '/exhibits/china-rail-corridor/',
    meta: '2,120 km Profile · 5 Hubs',
  },
  {
    title: '10-Day Classic China Itinerary',
    category: 'Flagship Route',
    description: 'See how Days 4 and 5 in Xi’an fit cleanly between Beijing’s Forbidden City and Zhangjiajie.',
    to: '/itineraries/10-day-classic-china/',
    meta: '10 Days · 4 Regions',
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
    buildFaqPageSchema([...TERRACOTTA_EXHIBIT_FAQS]),
    buildBreadcrumbSchema(siteUrl, [
      { name: 'Home', path: '/' },
      { name: 'Exhibits', path: '/exhibits/' },
      { name: 'Terracotta Army Vaults Cutaway', path },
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
        <span class="text-[var(--accent-seal)]">Terracotta Army Vaults</span>
      </nav>

      <div class="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div class="max-w-3xl space-y-4">
          <p class="editorial-eyebrow inline-flex flex-wrap items-center gap-2 text-[var(--accent-seal)]">
            <span class="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent-seal)]" aria-hidden="true" />
            <span>INTERACTIVE FEATURE · XI’AN 34.38°N · VERIFIED DEC 2026</span>
          </p>

          <h1 class="font-serif text-3xl font-normal tracking-[-0.025em] text-[var(--ink-primary)] sm:text-5xl">
            Inside the Terracotta Army Vaults: Qin Formation &amp; 08:30 Anti-Crowd Order
          </h1>

          <p class="editorial-prose text-[var(--ink-secondary)]">
            Select each excavation pit in the cutaway diagram below to inspect how 8,000 clay infantry, archers, cavalry,
            and command guards interlock—and trace the 1 → 3 → 2 → Lishan walking sequence that clears Pit 1 ahead of tour buses.
          </p>
        </div>

        <div class="shrink-0 lg:pt-6">
          <TripStackButton :item="getExhibitTripStackItem(path)" />
        </div>
      </div>
    </header>

    <TerracottaVaultsExhibit />

    <EditorialArticleShell :toc="tocItems" :meta-items="sidebarMeta">
      <section
        v-for="(section, idx) in TERRACOTTA_EXHIBIT_ESSAY"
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

      <!-- Native HTML Comparison Table -->
      <section id="vaults-comparison-table" aria-labelledby="vaults-table-heading" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-2">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">05 · EXCAVATION SUMMARY MATRIX</p>
          <h2 id="vaults-table-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            Five-Stage Vault Scale, Timing &amp; Crowd Comparison
          </h2>
        </div>

        <div class="exhibition-card overflow-x-auto">
          <table class="w-full min-w-[660px] border-collapse text-left text-sm">
            <thead>
              <tr class="border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] font-mono text-[11px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
                <th scope="col" class="px-4 py-3.5 font-medium">Step &amp; Vault</th>
                <th scope="col" class="px-4 py-3.5 font-medium">Dimensions</th>
                <th scope="col" class="px-4 py-3.5 font-medium">Pace</th>
                <th scope="col" class="px-4 py-3.5 font-medium">08:30 Crowd</th>
                <th scope="col" class="px-4 py-3.5 font-medium">11:30 Crowd</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--border-hairline)]">
              <tr v-for="unit in TERRACOTTA_VAULT_UNITS" :key="unit.id" class="bg-[var(--bg-surface)]">
                <th scope="row" class="bg-[var(--bg-surface)] px-4 py-3.5 font-semibold text-[var(--ink-primary)]">
                  {{ unit.order }} · {{ unit.name }}
                </th>
                <td class="px-4 py-3.5 text-xs text-[var(--ink-secondary)]">{{ unit.dimensions }}</td>
                <td class="px-4 py-3.5 font-mono text-xs text-[var(--ink-primary)]">{{ unit.recommendedMinutes }} min</td>
                <td class="px-4 py-3.5 text-xs text-[var(--accent-pine)]">{{ unit.morningCrowd }}</td>
                <td class="px-4 py-3.5 text-xs font-semibold text-[var(--accent-seal)]">{{ unit.middayCrowd }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <aside
        id="museum-verification"
        role="note"
        aria-label="Official Emperor Qinshihuang's Mausoleum Site Museum verification notice"
        class="exhibition-card scroll-mt-8 border-l-2 border-l-[var(--accent-pine)] bg-[var(--bg-surface)] p-6"
      >
        <div class="space-y-2">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">06 · OFFICIAL VERIFICATION NOTICE</p>
          <h2 class="font-serif text-lg font-normal text-[var(--ink-primary)]">
            Verify Opening Hours &amp; Timed Entry Quotas Before Travel
          </h2>
          <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
            Daily entry caps, holiday hours, and free Lishan Garden shuttle schedules are administered exclusively by
            Emperor Qinshihuang’s Mausoleum Site Museum (<code>bmy.com.cn</code>). Always carry your original physical
            passport and verify entry slots prior to departure from Xi’an.
          </p>
        </div>
      </aside>

      <section aria-labelledby="vaults-partner-heading" class="space-y-4 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-1.5">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">XI’AN TRANSIT &amp; BASECAMP</p>
          <h2 id="vaults-partner-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
            Book the Beijing–Xi’an Bullet Train &amp; South Gate Hotels
          </h2>
        </div>

        <div class="grid gap-5">
          <AffiliateCard placement-id="landmark-terracotta-trains" page-slug="terracotta-vaults" />
          <AffiliateCard placement-id="landmark-terracotta-hotels" page-slug="terracotta-vaults" />
        </div>
      </section>

      <section id="vaults-exhibit-faq" aria-labelledby="vaults-faq-heading" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-1.5">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">07 · FREQUENTLY ASKED QUESTIONS</p>
          <h2 id="vaults-faq-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            Planning Your Terracotta Army Visit
          </h2>
        </div>

        <div class="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          <details
            v-for="(item, index) in TERRACOTTA_EXHIBIT_FAQS"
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
          <NuxtLink to="/exhibits/china-rail-corridor/" class="editorial-link block font-serif text-base font-normal text-[var(--accent-seal)]">
            China 2,100 km Rail Corridor →
          </NuxtLink>
        </div>
      </template>
    </EditorialArticleShell>

    <RelatedLinksGrid
      :links="relatedLinks"
      heading="Continue Planning Xi’an & the Classic Corridor"
      eyebrow="CONNECTED DOSSIERS"
    />
  </article>
</template>
