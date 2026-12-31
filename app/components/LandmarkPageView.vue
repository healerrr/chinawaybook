<script setup lang="ts">
import { computed } from 'vue'
import type { ArticleSidebarMeta, ArticleTocItem } from '~/components/EditorialArticleShell.vue'
import type { LandmarkEntry } from '~/utils/content/landmarks'
import type { EditorialPlate } from '~/utils/content/plates'
import { getBilingualCardsForSlug } from '~/utils/content/taxi-cards'

const props = defineProps<{
  landmark: LandmarkEntry
  plate: EditorialPlate
}>()

const taxiCards = computed(() => getBilingualCardsForSlug(props.landmark.slug))

const tocItems = computed<ArticleTocItem[]>(() => [
  ...(props.plate.diagramSrc ? [{ id: 'architectural-diagram', label: 'Spatial & Gate Topology Plate' }] : []),
  { id: 'plate-key', label: 'Key Landmarks & Sequence' },
  ...props.landmark.tables.map(table => ({
    id: table.id,
    label: table.heading,
  })),
  ...(taxiCards.value.length > 0 ? [{ id: 'bilingual-cards', label: 'Show-to-Driver Chinese Cards' }] : []),
  { id: 'field-logistics', label: props.landmark.logisticsTips.heading },
  { id: 'booking-partners', label: 'Practical Reservations' },
  { id: 'official-notice', label: 'Official Verification Notice' },
  { id: 'visitor-faq', label: 'Frequently Asked Questions' },
])

const sidebarMeta = computed<ArticleSidebarMeta[]>(() => [
  { label: 'REGION', value: props.landmark.region },
  { label: 'COORDINATES', value: `${props.landmark.schema.latitude.toFixed(2)}°N, ${props.landmark.schema.longitude.toFixed(2)}°E` },
  { label: 'PLATE', value: props.plate.plateNumber },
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
        <NuxtLink to="/culture/" class="transition-colors hover:text-[var(--ink-primary)]">
          Culture
        </NuxtLink>
        <span aria-hidden="true">/</span>
        <span class="text-[var(--accent-pine)]">{{ landmark.shortTitle }}</span>
      </nav>

      <div class="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div class="max-w-3xl space-y-4">
          <p class="editorial-eyebrow inline-flex flex-wrap items-center gap-2 text-[var(--accent-pine)]">
            <span class="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent-seal)]" aria-hidden="true" />
            <span>{{ landmark.eyebrow }}</span>
            <span aria-hidden="true">·</span>
            <span class="text-[var(--ink-secondary)]">VERIFIED DEC 2026</span>
          </p>

          <h1 class="font-serif text-3xl font-normal tracking-[-0.025em] text-[var(--ink-primary)] sm:text-5xl">
            {{ landmark.name }}
          </h1>

          <p class="editorial-prose text-[var(--ink-secondary)]">
            {{ landmark.heroLead }}
          </p>
        </div>

        <div class="shrink-0 lg:pt-6">
          <TripStackButton :item="landmark.tripStack" />
        </div>
      </div>

      <!-- Archival Visual Plate -->
      <EditorialPhotoFigure
        :media="{
          src: plate.src,
          width: plate.width,
          height: plate.height,
          alt: plate.alt,
          caption: plate.caption,
          badge: `${plate.plateNumber} · ${landmark.region}`,
          credit: plate.credit,
          license: plate.license,
          sourceUrl: plate.sourceUrl,
        }"
        :priority="true"
      />

      <!-- Quick Facts Strip -->
      <div class="space-y-2.5">
        <dl class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div
            v-for="fact in landmark.quickFacts"
            :key="fact.label"
            class="exhibition-card flex flex-col justify-between p-5"
          >
            <dt class="editorial-eyebrow text-[var(--accent-pine)]">
              {{ fact.label }}
            </dt>
            <dd class="mt-2.5 space-y-1">
              <p class="font-serif text-xl font-normal text-[var(--ink-primary)]">
                {{ fact.value }}
              </p>
              <p class="text-xs leading-relaxed text-[var(--ink-secondary)]">
                {{ fact.note }}
              </p>
            </dd>
          </div>
        </dl>

        <div class="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-2.5 font-mono text-[11px] tracking-[0.06em] text-[var(--ink-secondary)]">
          <span>
            <strong class="font-medium text-[var(--accent-pine)] uppercase">Fees &amp; Hours Source:</strong>
            {{ landmark.disclaimer.officialReference }} · Verified Dec 2026
          </span>
          <NuxtLink to="/contact/" class="editorial-link text-[var(--ink-primary)]">
            Report a schedule or price change →
          </NuxtLink>
        </div>
      </div>
    </header>

    <!-- 720px Main Reading Column + 300px Sticky TOC & Ad-Ready Sidebar -->
    <EditorialArticleShell :toc="tocItems" :meta-items="sidebarMeta">
      <!-- Optional Companion Archival Topology Diagram (when Hero is Documentary Photo) -->
      <section
        v-if="plate.diagramSrc"
        id="architectural-diagram"
        aria-labelledby="architectural-diagram-heading"
        class="scroll-mt-8 space-y-4 border-b border-[var(--border-hairline)] pb-12"
      >
        <div class="space-y-1.5">
          <p class="editorial-eyebrow text-[var(--accent-seal)]">
            ARCHIVAL TOPOLOGY PLATE
          </p>
          <h2 id="architectural-diagram-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            Spatial Orientation &amp; Gate Sequence Schematic
          </h2>
        </div>

        <figure class="space-y-2.5">
          <div class="editorial-plate-frame aspect-[16/9]">
            <img
              :src="plate.diagramSrc"
              :alt="plate.diagramAlt || plate.alt"
              :width="plate.width"
              :height="plate.height"
              loading="lazy"
              decoding="async"
              class="editorial-plate-img h-full w-full object-cover"
            >
          </div>
          <figcaption v-if="plate.diagramCaption" class="editorial-figure-caption">
            {{ plate.diagramCaption }}
          </figcaption>
        </figure>
      </section>

      <!-- SSR Field Notes Key -->
      <section id="plate-key" aria-labelledby="plate-key-heading" class="scroll-mt-8 space-y-6">
        <div class="space-y-1.5">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            PLATE KEY &amp; SITE SEQUENCE
          </p>
          <h2 id="plate-key-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            Key Landmarks &amp; Field Observations
          </h2>
        </div>

        <ol class="grid gap-5">
          <li
            v-for="note in plate.notes"
            :key="note.id"
            class="exhibition-card flex flex-col justify-between gap-4 p-6"
          >
            <div class="space-y-2.5">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="editorial-eyebrow text-[var(--accent-seal)]">
                  {{ note.index }} · {{ note.badge }}
                </span>
                <span class="editorial-eyebrow text-[var(--ink-secondary)]">
                  {{ note.region }}
                </span>
              </div>
              <h3 class="font-serif text-xl font-normal text-[var(--ink-primary)]">
                {{ note.label }}
              </h3>
              <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
                {{ note.summary }}
              </p>
            </div>

            <p class="border-t border-[var(--border-hairline)] pt-3 text-xs leading-relaxed text-[var(--ink-primary)]">
              <strong class="font-mono text-[11px] font-medium tracking-[0.12em] text-[var(--accent-pine)] uppercase">
                Field Tip ·
              </strong>
              {{ note.practicalTip }}
            </p>
          </li>
        </ol>
      </section>

      <!-- Native HTML Comparison & Timing Tables (Full SSR) -->
      <section
        v-for="table in landmark.tables"
        :id="table.id"
        :key="table.id"
        :aria-labelledby="`${table.id}-heading`"
        class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12"
      >
        <div class="space-y-2">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            {{ table.eyebrow }}
          </p>
          <h2 :id="`${table.id}-heading`" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            {{ table.heading }}
          </h2>
          <p class="text-base leading-relaxed text-[var(--ink-secondary)]">
            {{ table.intro }}
          </p>
        </div>

        <div class="exhibition-card overflow-x-auto">
          <table class="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr class="border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] font-mono text-[11px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
                <th
                  v-for="header in table.headers"
                  :key="header"
                  scope="col"
                  class="px-4 py-3.5 font-medium"
                >
                  {{ header }}
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--border-hairline)]">
              <tr
                v-for="(row, rowIndex) in table.rows"
                :key="`${table.id}-row-${rowIndex}`"
                class="bg-[var(--bg-surface)] align-top"
              >
                <th scope="row" class="w-48 bg-[var(--bg-surface)] px-4 py-3.5 font-semibold text-[var(--ink-primary)]">
                  {{ row[0] }}
                </th>
                <td
                  v-for="(cell, cellIndex) in row.slice(1)"
                  :key="`${table.id}-cell-${rowIndex}-${cellIndex}`"
                  class="px-4 py-3.5 leading-relaxed"
                  :class="cellIndex === 0 ? 'font-medium text-[var(--ink-primary)]' : 'text-[var(--ink-secondary)]'"
                >
                  {{ cell }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p v-if="table.footnote" class="text-xs leading-relaxed text-[var(--ink-secondary)]">
          <strong class="font-semibold text-[var(--ink-primary)]">Note:</strong> {{ table.footnote }}
        </p>
      </section>

      <!-- Bilingual Full-Screen Driver & Gate Cards -->
      <BilingualTaxiCard
        v-if="taxiCards.length > 0"
        :cards="taxiCards"
      />

      <!-- Structured Field Logistics Tips -->
      <section id="field-logistics" aria-labelledby="logistics-heading" class="scroll-mt-8 space-y-6 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-2">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            {{ landmark.logisticsTips.eyebrow }}
          </p>
          <h2 id="logistics-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            {{ landmark.logisticsTips.heading }}
          </h2>
          <p class="text-base leading-relaxed text-[var(--ink-secondary)]">
            {{ landmark.logisticsTips.intro }}
          </p>
        </div>

        <div class="grid gap-5">
          <article
            v-for="tip in landmark.logisticsTips.items"
            :key="tip.title"
            class="exhibition-card flex flex-col justify-between p-6"
          >
            <div class="space-y-2.5">
              <span class="editorial-eyebrow inline-block border border-[var(--border-hairline)] bg-[var(--bg-muted)] px-2.5 py-0.5 text-[var(--accent-pine)]">
                {{ tip.badge }}
              </span>
              <h3 class="font-serif text-xl font-normal text-[var(--ink-primary)]">
                {{ tip.title }}
              </h3>
              <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
                {{ tip.detail }}
              </p>
            </div>
            <p v-if="tip.note" class="mt-4 border-t border-[var(--border-hairline)] pt-3 text-xs leading-relaxed text-[var(--ink-primary)]">
              <strong class="font-semibold text-[var(--accent-seal)]">Field Note:</strong>
              {{ tip.note }}
            </p>
          </article>
        </div>
      </section>

      <!-- Contextual Affiliate Placements -->
      <section id="booking-partners" aria-labelledby="booking-heading" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-2">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            {{ landmark.affiliateSection.eyebrow }}
          </p>
          <h2 id="booking-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            {{ landmark.affiliateSection.heading }}
          </h2>
          <p class="text-base leading-relaxed text-[var(--ink-secondary)]">
            {{ landmark.affiliateSection.intro }}
          </p>
        </div>

        <div class="grid gap-5">
          <AffiliateCard
            v-for="placementId in landmark.affiliatePlacements"
            :key="placementId"
            :placement-id="placementId"
            :page-slug="landmark.slug"
          />
        </div>
      </section>

      <!-- Visible Official Ticketing & Hours Verification Disclaimer -->
      <aside
        id="official-notice"
        role="note"
        aria-label="Official ticketing and hours verification notice"
        class="exhibition-card scroll-mt-8 border-l-2 border-l-[var(--accent-pine)] bg-[var(--bg-surface)] p-6"
      >
        <div class="space-y-2">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            OFFICIAL VERIFICATION REMINDER
          </p>
          <h2 class="font-serif text-lg font-normal text-[var(--ink-primary)]">
            {{ landmark.disclaimer.title }}
          </h2>
          <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
            {{ landmark.disclaimer.body }}
          </p>
          <div class="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-2.5 text-xs">
            <p class="font-semibold text-[var(--ink-primary)]">
              {{ landmark.disclaimer.officialReference }}
            </p>
            <NuxtLink to="/contact/" class="editorial-link font-mono text-[11px] tracking-[0.06em] text-[var(--accent-pine)] uppercase">
              Report Outdated Hours or Fees →
            </NuxtLink>
          </div>
        </div>
      </aside>

      <!-- Crawlable Native <details> FAQ Section -->
      <section id="visitor-faq" aria-labelledby="faq-heading" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-1.5">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            VISITOR Q&amp;A
          </p>
          <h2 id="faq-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div class="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          <details
            v-for="(item, index) in landmark.faqs"
            :key="item.question"
            class="group bg-[var(--bg-surface)] px-5 py-5"
            :open="index === 0"
          >
            <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-lg font-normal text-[var(--ink-primary)]">
              <span>{{ item.question }}</span>
              <span
                class="shrink-0 font-mono text-sm text-[var(--accent-pine)] transition-transform duration-200 group-open:rotate-45"
                aria-hidden="true"
              >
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
            RELATED FEATURE
          </p>
          <NuxtLink
            v-if="landmark.slug === 'forbidden-city'"
            to="/exhibits/forbidden-city-axis/"
            class="editorial-link block font-serif text-base font-normal text-[var(--accent-seal)]"
          >
            Launch Interactive Axis Exhibit →
          </NuxtLink>
          <NuxtLink
            v-else-if="landmark.slug === 'terracotta-army'"
            to="/exhibits/terracotta-vaults/"
            class="editorial-link block font-serif text-base font-normal text-[var(--accent-seal)]"
          >
            Launch Terracotta Vaults Cutaway →
          </NuxtLink>
          <NuxtLink
            v-else
            to="/exhibits/china-rail-corridor/"
            class="editorial-link block font-serif text-base font-normal text-[var(--accent-seal)]"
          >
            Launch 2,120 km Rail Profile →
          </NuxtLink>
          <NuxtLink
            to="/itineraries/10-day-classic-china/"
            class="editorial-link block font-serif text-base font-normal text-[var(--ink-primary)]"
          >
            10-Day Classic China Corridor →
          </NuxtLink>
        </div>
      </template>
    </EditorialArticleShell>

    <!-- Related Corridor Guides & Logistics -->
    <RelatedLinksGrid
      :links="landmark.relatedLinks"
      heading="Continue Planning Along the Corridor"
      eyebrow="CONNECTED STAYS, RAIL & FIELD GUIDES"
    />
  </article>
</template>
