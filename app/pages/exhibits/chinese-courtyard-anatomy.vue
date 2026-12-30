<script setup lang="ts">
import type { ArticleSidebarMeta, ArticleTocItem } from '~/components/EditorialArticleShell.vue'
import { getEditorialPlate } from '~/utils/content/plates'
import { getExhibitTripStackItem } from '~/utils/content/exhibit-stack'
import {
  ARCHITECTURAL_GLOSSARY_ROWS,
  COURTYARD_EXHIBIT_ESSAY,
  COURTYARD_EXHIBIT_FAQS,
} from '~/utils/exhibits/chinese-courtyard-anatomy'
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildFaqPageSchema,
  buildWebPageSchema,
} from '~/utils/seo'

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const siteName = config.public.siteName

const path = '/exhibits/chinese-courtyard-anatomy/'
const title = 'Chinese Siheyuan Courtyard & Dou-Gong Timber Exhibit'
const description =
  'Inspect Beijing’s traditional Siheyuan courtyard plan and interlocking nail-free Dou-Gong timber brackets in an interactive SVG architectural diagram.'
const plate = getEditorialPlate('forbidden-city')

const tocItems: ArticleTocItem[] = [
  ...COURTYARD_EXHIBIT_ESSAY.map(section => ({
    id: section.id,
    label: section.heading,
  })),
  { id: 'architectural-glossary', label: 'Structural Glossary Table' },
  { id: 'heritage-verification', label: 'Museum Access Verification' },
  { id: 'courtyard-faq', label: 'Architecture & Visiting FAQ' },
]

const sidebarMeta: ArticleSidebarMeta[] = [
  { label: 'VIEWS', value: 'Courtyard + Timber' },
  { label: 'NODES', value: '11 Interactive Parts' },
  { label: 'SYSTEM', value: 'Nail-Free Joinery' },
  { label: 'LATITUDE', value: 'Beijing · 39.9°N' },
]

const relatedLinks = [
  {
    title: 'Forbidden City Central Axis Exhibit',
    category: 'Companion Exhibit',
    description: 'See how Beijing scaled residential courtyard symmetry into a 1,450-meter imperial palace corridor.',
    to: '/exhibits/forbidden-city-axis/',
    meta: '6 Stations · Plan & Audio',
  },
  {
    title: 'Suzhou Classical Gardens Field Guide',
    category: 'Southern Contrast',
    description: 'Compare northern Beijing axial symmetry with Jiangnan’s asymmetrical borrowed-scenery garden design.',
    to: '/landmarks/suzhou-classical-gardens/',
    meta: 'Jiangsu · 25 Min from Shanghai',
  },
  {
    title: 'Where to Stay in Beijing',
    category: 'City Basecamp',
    description: 'Compare Dongcheng hutong courtyard stays against Wangfujing and Qianmen metro-linked districts.',
    to: '/stays/beijing-where-to-stay/',
    meta: '4 Districts Audited',
  },
  {
    title: 'Forbidden City Field Dossier',
    category: 'Landmark Guide',
    description: 'Passport ticketing clocks, Donghuamen arrival routing, and Treasure Gallery crowd timing.',
    to: '/landmarks/forbidden-city/',
    meta: 'Beijing · Imperial Axis',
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
    buildFaqPageSchema([...COURTYARD_EXHIBIT_FAQS]),
    buildBreadcrumbSchema(siteUrl, [
      { name: 'Home', path: '/' },
      { name: 'Exhibits', path: '/exhibits/' },
      { name: 'Siheyuan & Dou-Gong Anatomy', path },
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
        <span class="text-[var(--accent-seal)]">Siheyuan &amp; Dou-Gong Anatomy</span>
      </nav>

      <div class="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div class="max-w-3xl space-y-4">
          <p class="editorial-eyebrow inline-flex flex-wrap items-center gap-2 text-[var(--accent-seal)]">
            <span class="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent-seal)]" aria-hidden="true" />
            <span>INTERACTIVE FEATURE · CHINESE ARCHITECTURE · VERIFIED DEC 2026</span>
          </p>

          <h1 class="font-serif text-3xl font-normal tracking-[-0.025em] text-[var(--ink-primary)] sm:text-5xl">
            Inside the Chinese Courtyard House &amp; Nail-Free Timber Bracket
          </h1>

          <p class="editorial-prose text-[var(--ink-secondary)]">
            Toggle between a Beijing Siheyuan residential plan and a dissected Dou-Gong eaves cross-section to inspect
            how passive winter sunlight, privacy walls, and seismic mortise joinery shaped northern Chinese cities.
          </p>
        </div>

        <div class="shrink-0 lg:pt-6">
          <TripStackButton :item="getExhibitTripStackItem(path)" />
        </div>
      </div>
    </header>

    <!-- Full-Width Architectural SVG Stage -->
    <ChineseCourtyardAnatomyExhibit />

    <!-- 720px Static Editorial Context (650+ Words) + 300px Sticky Sidebar -->
    <EditorialArticleShell :toc="tocItems" :meta-items="sidebarMeta">
      <section
        v-for="(section, index) in COURTYARD_EXHIBIT_ESSAY"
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

      <!-- Architectural Glossary Table (SSR) -->
      <section id="architectural-glossary" aria-labelledby="glossary-heading" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-2">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            05 · FIELD GLOSSARY
          </p>
          <h2 id="glossary-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            Key Courtyard &amp; Timber Terms to Recognize in Situ
          </h2>
        </div>

        <div class="exhibition-card overflow-x-auto">
          <table class="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr class="border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] font-mono text-[11px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
                <th scope="col" class="px-4 py-3.5 font-medium">Architectural Term</th>
                <th scope="col" class="px-4 py-3.5 font-medium">Chinese</th>
                <th scope="col" class="px-4 py-3.5 font-medium">System</th>
                <th scope="col" class="px-4 py-3.5 font-medium">Primary Function</th>
                <th scope="col" class="px-4 py-3.5 font-medium">Where to Inspect</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--border-hairline)]">
              <tr
                v-for="row in ARCHITECTURAL_GLOSSARY_ROWS"
                :key="row.term"
                class="bg-[var(--bg-surface)]"
              >
                <th scope="row" class="bg-[var(--bg-surface)] px-4 py-3.5 font-semibold text-[var(--ink-primary)]">
                  {{ row.term }}
                </th>
                <td class="px-4 py-3.5 font-mono text-xs text-[var(--accent-seal)]">
                  {{ row.chinese }}
                </td>
                <td class="px-4 py-3.5 text-xs text-[var(--accent-pine)]">
                  {{ row.system }}
                </td>
                <td class="px-4 py-3.5 text-xs text-[var(--ink-secondary)]">
                  {{ row.structuralFunction }}
                </td>
                <td class="px-4 py-3.5 text-xs text-[var(--ink-primary)]">
                  {{ row.whereToInspect }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- Official Heritage Verification Notice -->
      <aside
        id="heritage-verification"
        role="note"
        aria-label="Official museum and heritage site access notice"
        class="exhibition-card scroll-mt-8 border-l-2 border-l-[var(--accent-pine)] bg-[var(--bg-surface)] p-6"
      >
        <div class="space-y-2">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            06 · OFFICIAL ACCESS NOTICE
          </p>
          <h2 class="font-serif text-lg font-normal text-[var(--ink-primary)]">
            Verify Museum Opening Days &amp; Private Hutong Etiquette
          </h2>
          <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
            Most Beijing municipal heritage sites—including the Beijing Ancient Architecture Museum and Zhihua Temple—close
            on Mondays and require passport registration at entry. Always verify current opening hours on official
            museum channels, and never enter unmarked private hutong courtyards without invitation.
          </p>
        </div>
      </aside>

      <!-- Partner Placement -->
      <section aria-labelledby="courtyard-stay-heading" class="space-y-4 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-1.5">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            SLEEP INSIDE A COURTYARD
          </p>
          <h2 id="courtyard-stay-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
            Compare Dongcheng Hutong &amp; Central Beijing Stays
          </h2>
        </div>

        <AffiliateCard
          placement-id="stay-beijing-trip"
          page-slug="chinese-courtyard-anatomy"
        />
      </section>

      <!-- Native <details> FAQ -->
      <section id="courtyard-faq" aria-labelledby="courtyard-faq-heading" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-1.5">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            07 · FREQUENTLY ASKED QUESTIONS
          </p>
          <h2 id="courtyard-faq-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            Chinese Courtyard &amp; Timber Architecture FAQ
          </h2>
        </div>

        <div class="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          <details
            v-for="(item, index) in COURTYARD_EXHIBIT_FAQS"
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
            ARCHITECTURE SERIES
          </p>
          <NuxtLink
            to="/exhibits/forbidden-city-axis/"
            class="editorial-link block font-serif text-base font-normal text-[var(--accent-seal)]"
          >
            Forbidden City Central Axis →
          </NuxtLink>
          <NuxtLink
            to="/landmarks/suzhou-classical-gardens/"
            class="editorial-link block font-serif text-base font-normal text-[var(--ink-primary)]"
          >
            Suzhou Classical Gardens →
          </NuxtLink>
        </div>
      </template>
    </EditorialArticleShell>

    <!-- Related Links -->
    <RelatedLinksGrid
      :links="relatedLinks"
      heading="Continue Reading Architecture & Heritage"
      eyebrow="CONNECTED DOSSIERS"
    />
  </article>
</template>
