<script setup lang="ts">
import { computed } from 'vue'
import type { ArticleSidebarMeta, ArticleTocItem } from '~/components/EditorialArticleShell.vue'
import { getEditorialPhotoForStay } from '~/utils/content/photos'
import { toStayTripStackItem, type StayPageContent } from '~/utils/content/stays'
import { getBilingualCardsForSlug } from '~/utils/content/taxi-cards'

const props = defineProps<{
  stay: StayPageContent
}>()

const tripStackItem = computed(() => toStayTripStackItem(props.stay))
const taxiCards = computed(() => getBilingualCardsForSlug(props.stay.slug))
const heroPhoto = computed(() => getEditorialPhotoForStay(props.stay.slug))

const tocItems = computed<ArticleTocItem[]>(() => [
  { id: 'neighborhood-comparison', label: `${props.stay.city} Neighborhood Matrix` },
  { id: 'district-dossiers', label: `Inside Each ${props.stay.city} District` },
  { id: 'transfer-times', label: 'Airport & HSR Transfers' },
  ...(taxiCards.value.length > 0 ? [{ id: 'bilingual-cards', label: 'Show-to-Driver Chinese Cards' }] : []),
  { id: 'foreign-guest-notes', label: 'Foreign-Guest Booking Notes' },
  { id: 'stay-booking', label: 'Vetted Hotel Reservations' },
  { id: 'stay-faq', label: 'Neighborhood Stay FAQ' },
])

const hasUrbanMetro = computed(() =>
  !['zhangjiajie-where-to-stay', 'guilin-yangshuo-where-to-stay'].includes(props.stay.slug),
)
const transitColumnHeading = computed(() => (hasUrbanMetro.value ? 'Metro Lines' : 'Transport Connections'))
const transitAnchorHeading = computed(() => (hasUrbanMetro.value ? 'Metro Anchor' : 'Getting Around'))

const sidebarMeta = computed<ArticleSidebarMeta[]>(() => [
  { label: 'CITY', value: props.stay.city },
  { label: 'DISTRICTS', value: `${props.stay.neighborhoods.length} Reviewed` },
  { label: 'FOCUS', value: hasUrbanMetro.value ? 'Rail & Metro Access' : 'Rail & Local Transfers' },
  { label: 'VERIFIED', value: 'DEC 2026' },
])
</script>

<template>
  <article class="space-y-16">
    <!-- Hero Header -->
    <header class="space-y-8 border-b border-[var(--border-hairline)] pb-12">
      <nav aria-label="Breadcrumb" class="editorial-eyebrow flex flex-wrap items-center gap-2 text-[var(--ink-secondary)]">
        <NuxtLink to="/" class="transition-colors hover:text-[var(--ink-primary)]">
          Home
        </NuxtLink>
        <span aria-hidden="true">/</span>
        <NuxtLink to="/cities/" class="transition-colors hover:text-[var(--ink-primary)]">
          Cities
        </NuxtLink>
        <span aria-hidden="true">/</span>
        <span class="text-[var(--accent-pine)]">{{ stay.breadcrumbLabel }}</span>
      </nav>

      <div class="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div class="max-w-3xl space-y-4">
          <p class="editorial-eyebrow inline-flex flex-wrap items-center gap-2 text-[var(--accent-pine)]">
            <span class="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent-seal)]" aria-hidden="true" />
            <span>{{ stay.eyebrow }}</span>
            <span aria-hidden="true">·</span>
            <span class="text-[var(--ink-secondary)]">VERIFIED DEC 2026</span>
          </p>

          <h1 class="font-serif text-3xl font-normal tracking-[-0.025em] text-[var(--ink-primary)] sm:text-5xl">
            {{ stay.heroTitle }}
          </h1>

          <p class="editorial-prose text-[var(--ink-secondary)]">
            {{ stay.heroSummary }}
          </p>
        </div>

        <div class="shrink-0 pt-1">
          <TripStackButton :item="tripStackItem" />
        </div>
      </div>

      <!-- Documentary City Photograph -->
      <EditorialPhotoFigure
        :media="{
          src: heroPhoto.src,
          width: heroPhoto.width,
          height: heroPhoto.height,
          alt: heroPhoto.alt,
          caption: heroPhoto.caption,
          badge: `${heroPhoto.figureNumber} · ${heroPhoto.location}`,
          credit: heroPhoto.credit,
          license: heroPhoto.license,
          sourceUrl: heroPhoto.sourceUrl,
        }"
        :priority="true"
      />

      <!-- Quick Verdict Strip -->
      <dl class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="verdict in stay.quickVerdicts"
          :key="verdict.label"
          class="exhibition-card flex flex-col justify-between gap-2 border-t-2 border-t-[var(--accent-pine)] p-5"
        >
          <div class="space-y-1.5">
            <dt class="editorial-eyebrow text-[var(--accent-pine)]">
              {{ verdict.label }}
            </dt>
            <dd class="font-serif text-xl font-normal text-[var(--ink-primary)]">
              {{ verdict.district }}
            </dd>
          </div>
          <p class="text-xs leading-relaxed text-[var(--ink-secondary)]">
            {{ verdict.detail }}
          </p>
        </div>
      </dl>
    </header>

    <!-- 720px Main Reading Column + 300px Sticky TOC & Ad-Ready Sidebar -->
    <EditorialArticleShell :toc="tocItems" :meta-items="sidebarMeta">
      <!-- Table 1: Neighborhood Comparison Table -->
      <section id="neighborhood-comparison" aria-labelledby="neighborhood-comparison-heading" class="scroll-mt-8 space-y-5">
        <div class="space-y-2">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            01 · SIDE-BY-SIDE MATRIX
          </p>
          <h2 id="neighborhood-comparison-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            {{ stay.city }} Neighborhood Comparison Table
          </h2>
          <p class="text-base leading-relaxed text-[var(--ink-secondary)]">
            {{ stay.comparisonIntro }}
          </p>
        </div>

        <div class="exhibition-card overflow-x-auto">
          <table class="w-full min-w-[700px] border-collapse text-left text-sm">
            <thead>
              <tr class="border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] font-mono text-[11px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
                <th scope="col" class="w-44 px-4 py-3.5 font-medium">
                  Neighborhood
                </th>
                <th scope="col" class="w-40 px-4 py-3.5 font-medium">
                  Best For
                </th>
                <th scope="col" class="w-40 px-4 py-3.5 font-medium">
                  {{ transitColumnHeading }}
                </th>
                <th scope="col" class="w-28 px-4 py-3.5 font-medium">
                  USD/Night
                </th>
                <th scope="col" class="px-4 py-3.5 font-medium">
                  Strengths
                </th>
                <th scope="col" class="px-4 py-3.5 font-medium">
                  Watch-Out
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--border-hairline)]">
              <tr v-for="district in stay.neighborhoods" :key="district.id" class="bg-[var(--bg-surface)] align-top">
                <th scope="row" class="bg-[var(--bg-surface)] px-4 py-4 font-semibold text-[var(--ink-primary)]">
                  <div class="text-sm font-semibold text-[var(--ink-primary)]">
                    {{ district.name }}
                  </div>
                  <div class="mt-0.5 text-xs font-normal text-[var(--ink-secondary)]">
                    {{ district.chineseName }}
                  </div>
                </th>
                <td class="px-4 py-4 text-xs leading-relaxed text-[var(--ink-primary)]">
                  {{ district.bestFor }}
                </td>
                <td class="px-4 py-4 text-xs leading-relaxed font-semibold text-[var(--accent-pine)]">
                  {{ district.metroLines }}
                </td>
                <td class="px-4 py-4 text-sm font-semibold whitespace-nowrap text-[var(--accent-seal)]">
                  {{ district.midRangeUsd }}
                </td>
                <td class="px-4 py-4 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {{ district.strengths }}
                </td>
                <td class="px-4 py-4 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {{ district.watchOut }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- District Exhibition Dossiers -->
      <section id="district-dossiers" aria-labelledby="district-dossiers-heading" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-2">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            02 · SPATIAL FIELD PROFILES
          </p>
          <h2 id="district-dossiers-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            Inside Each {{ stay.city }} District
          </h2>
          <p class="text-base leading-relaxed text-[var(--ink-secondary)]">
            Match your daily sightseeing rhythm, suitcase logistics, and evening atmosphere to the district that best fits
            your stay length.
          </p>
        </div>

        <div class="grid gap-6">
          <section
            v-for="district in stay.neighborhoods"
            :key="district.id"
            class="exhibition-card flex flex-col justify-between gap-5 p-6"
          >
            <div class="space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="editorial-eyebrow border border-[var(--border-hairline)] bg-[var(--bg-muted)] px-2.5 py-0.5 text-[var(--accent-pine)]">
                  {{ district.tagline }}
                </span>
                <span class="editorial-eyebrow text-[var(--accent-seal)]">
                  {{ district.midRangeUsd }} / NIGHT · {{ district.idealStayLength }}
                </span>
              </div>

              <h3 class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
                {{ district.name }}
                <span class="ml-1.5 font-sans text-sm font-normal text-[var(--ink-secondary)]">({{ district.chineseName }})</span>
              </h3>

              <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
                {{ district.vibeSummary }}
              </p>

              <div class="space-y-1.5 pt-1">
                <p class="editorial-eyebrow text-[var(--ink-primary)]">
                  WALKABLE &amp; SHORT-HOP HIGHLIGHTS
                </p>
                <ul class="list-disc space-y-1 pl-5 text-xs leading-relaxed text-[var(--ink-primary)]">
                  <li v-for="highlight in district.topWalkingAccess" :key="highlight">
                    {{ highlight }}
                  </li>
                </ul>
              </div>
            </div>

            <div class="space-y-3 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 text-xs leading-relaxed">
              <div>
                <p class="font-semibold text-[var(--accent-pine)]">
                  {{ transitAnchorHeading }}: <span class="font-normal text-[var(--ink-primary)]">{{ district.metroLines }}</span>
                </p>
                <p class="mt-1 font-semibold text-[var(--accent-seal)]">
                  Watch-Out: <span class="font-normal text-[var(--ink-secondary)]">{{ district.watchOut }}</span>
                </p>
              </div>
              <AffiliateCard
                :placement-id="stay.affiliatePlacementId"
                :page-slug="`${stay.slug}-${district.id}`"
                inline
                :query-override="{ keyword: `${stay.city} ${district.name.split(' (')[0]}` }"
                :cta-label-override="`Find Hotels Near ${district.name.split(' (')[0]}`"
              />
            </div>
          </section>
        </div>
      </section>

      <!-- Table 2: Airport, HSR Station & Landmark Transfer Times -->
      <section id="transfer-times" aria-labelledby="transfer-times-heading" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-2">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            03 · {{ stay.transferTable.eyebrow }}
          </p>
          <h2 id="transfer-times-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            {{ stay.transferTable.heading }}
          </h2>
          <p class="text-base leading-relaxed text-[var(--ink-secondary)]">
            {{ stay.transferTable.intro }}
          </p>
        </div>

        <div class="exhibition-card overflow-x-auto">
          <table class="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr class="border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] font-mono text-[11px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
                <th scope="col" class="w-40 px-4 py-3.5 font-medium">
                  District
                </th>
                <th scope="col" class="px-4 py-3.5 font-medium">
                  {{ stay.transferTable.airportColumnLabel }}
                </th>
                <th scope="col" class="px-4 py-3.5 font-medium">
                  {{ stay.transferTable.hsrColumnLabel }}
                </th>
                <th scope="col" class="px-4 py-3.5 font-medium">
                  {{ stay.transferTable.landmarkColumnLabel }}
                </th>
                <th scope="col" class="px-4 py-3.5 font-medium">
                  Practical Transit Tip
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--border-hairline)]">
              <tr v-for="row in stay.transferTable.rows" :key="row.district" class="bg-[var(--bg-surface)] align-top">
                <th scope="row" class="bg-[var(--bg-surface)] px-4 py-4 font-semibold text-[var(--ink-primary)]">
                  {{ row.district }}
                </th>
                <td class="px-4 py-4 text-xs leading-relaxed text-[var(--ink-primary)]">
                  {{ row.airportTime }}
                </td>
                <td class="px-4 py-4 text-xs leading-relaxed font-semibold text-[var(--accent-pine)]">
                  {{ row.hsrTime }}
                </td>
                <td class="px-4 py-4 text-xs leading-relaxed text-[var(--ink-primary)]">
                  {{ row.landmarkTime }}
                </td>
                <td class="px-4 py-4 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {{ row.transitTip }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- Bilingual Full-Screen Driver & Station Cards -->
      <BilingualTaxiCard
        v-if="taxiCards.length > 0"
        :cards="taxiCards"
      />

      <!-- Practical Foreign-Guest Booking Notes -->
      <section id="foreign-guest-notes" aria-labelledby="foreign-guest-notes-heading" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-2">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            04 · FOREIGN-GUEST CHECK-IN PROTOCOL
          </p>
          <h2 id="foreign-guest-notes-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            Practical Booking Notes for International Visitors
          </h2>
          <p class="text-base leading-relaxed text-[var(--ink-secondary)]">
            {{ stay.bookingNotesIntro }}
          </p>
        </div>

        <div class="grid gap-5">
          <div
            v-for="note in stay.bookingNotes"
            :key="note.title"
            class="exhibition-card flex flex-col justify-between gap-4 p-6"
          >
            <div class="space-y-2.5">
              <span class="editorial-eyebrow inline-block border border-[var(--border-hairline)] bg-[var(--accent-seal-soft)] px-2.5 py-0.5 text-[var(--accent-seal)]">
                {{ note.badge }}
              </span>
              <h3 class="font-serif text-xl font-normal text-[var(--ink-primary)]">
                {{ note.title }}
              </h3>
              <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
                {{ note.summary }}
              </p>
            </div>
            <p class="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--ink-primary)]">
              <strong class="text-[var(--accent-pine)]">Action Tip:</strong> {{ note.actionTip }}
            </p>
          </div>
        </div>
      </section>

      <!-- Contextual Affiliate Placement -->
      <section id="stay-booking" aria-labelledby="stay-booking-heading" class="scroll-mt-8 space-y-4 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-1.5">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            05 · {{ stay.affiliateSectionEyebrow }}
          </p>
          <h2 id="stay-booking-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            {{ stay.affiliateSectionHeading }}
          </h2>
          <p class="text-base leading-relaxed text-[var(--ink-secondary)]">
            {{ stay.affiliateSectionIntro }}
          </p>
        </div>

        <AffiliateCard :placement-id="stay.affiliatePlacementId" :page-slug="stay.slug" />
      </section>

      <!-- Crawlable Native <details> FAQ -->
      <section id="stay-faq" aria-labelledby="stay-faq-heading" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-1.5">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            06 · {{ stay.faqEyebrow }}
          </p>
          <h2 id="stay-faq-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            {{ stay.faqHeading }}
          </h2>
        </div>

        <div class="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          <details
            v-for="(item, index) in stay.faqs"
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
    </EditorialArticleShell>

    <!-- Related Internal Links -->
    <RelatedLinksGrid
      :links="stay.relatedLinks"
      :heading="stay.relatedHeading"
      :eyebrow="stay.relatedEyebrow"
    />
  </article>
</template>
