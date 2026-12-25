<script setup lang="ts">
import type { LandmarkEntry } from '~/utils/content/landmarks'
import type { DioramaAssetEntry } from '~/utils/diorama/assets'

defineProps<{
  landmark: LandmarkEntry
  diorama: DioramaAssetEntry
}>()
</script>

<template>
  <div class="space-y-14">
    <!-- Hero Header -->
    <header class="space-y-6">
      <nav aria-label="Breadcrumb" class="flex flex-wrap items-center gap-2 text-xs font-semibold text-muted">
        <NuxtLink to="/" class="hover:text-ink">
          Home
        </NuxtLink>
        <span aria-hidden="true">/</span>
        <NuxtLink to="/itineraries/10-day-classic-china/" class="hover:text-ink">
          10-Day Classic Route
        </NuxtLink>
        <span aria-hidden="true">/</span>
        <span class="text-teal">{{ landmark.shortTitle }}</span>
      </nav>

      <div class="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div class="max-w-3xl space-y-4">
          <p class="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-teal uppercase">
            <span class="inline-block h-2 w-2 rounded-full bg-cinnabar" aria-hidden="true" />
            {{ landmark.eyebrow }}
          </p>

          <h1 class="text-3xl font-bold tracking-tight text-ink sm:text-5xl">
            {{ landmark.name }}
          </h1>

          <p class="text-lg leading-relaxed text-muted">
            {{ landmark.heroLead }}
          </p>
        </div>

        <div class="shrink-0 lg:pt-6">
          <TripStackButton :item="landmark.tripStack" />
        </div>
      </div>

      <!-- Exhibition Quick Facts Strip -->
      <dl class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="fact in landmark.quickFacts"
          :key="fact.label"
          class="exhibition-card flex flex-col justify-between p-4 sm:p-5"
        >
          <dt class="text-xs font-bold tracking-wider text-teal uppercase">
            {{ fact.label }}
          </dt>
          <dd class="mt-2 space-y-1">
            <p class="text-base font-bold text-ink sm:text-lg">
              {{ fact.value }}
            </p>
            <p class="text-xs leading-relaxed text-muted">
              {{ fact.note }}
            </p>
          </dd>
        </div>
      </dl>
    </header>

    <!-- Interactive 3D Landmark Diorama + SSR Hotspot Directory -->
    <DioramaStage
      :title="diorama.title"
      :caption="diorama.caption"
      :model-url="diorama.modelPath"
      :poster-src="diorama.posterPath"
      :poster-alt="diorama.posterAlt"
      fetch-priority="high"
      :initial-camera="diorama.initialCamera"
      :hotspots="diorama.hotspots"
    />

    <!-- Native HTML Comparison & Timing Tables (Full SSR) -->
    <section
      v-for="table in landmark.tables"
      :key="table.id"
      :aria-labelledby="`${table.id}-heading`"
      class="space-y-5"
    >
      <div class="max-w-3xl space-y-2">
        <p class="text-xs font-bold tracking-widest text-teal uppercase">
          {{ table.eyebrow }}
        </p>
        <h2 :id="`${table.id}-heading`" class="text-2xl font-bold text-ink">
          {{ table.heading }}
        </h2>
        <p class="text-sm leading-relaxed text-muted">
          {{ table.intro }}
        </p>
      </div>

      <div class="exhibition-card overflow-x-auto">
        <table class="w-full min-w-[680px] border-collapse text-left text-sm">
          <thead>
            <tr class="border-b border-border bg-surface-subtle/70 text-xs font-bold tracking-wider text-muted uppercase">
              <th
                v-for="header in table.headers"
                :key="header"
                scope="col"
                class="px-4 py-3"
              >
                {{ header }}
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border">
            <tr
              v-for="(row, rowIndex) in table.rows"
              :key="`${table.id}-row-${rowIndex}`"
              class="bg-surface align-top"
            >
              <th scope="row" class="w-56 px-4 py-3.5 font-semibold text-ink">
                {{ row[0] }}
              </th>
              <td
                v-for="(cell, cellIndex) in row.slice(1)"
                :key="`${table.id}-cell-${rowIndex}-${cellIndex}`"
                class="px-4 py-3.5 leading-relaxed"
                :class="cellIndex === 0 ? 'font-medium text-ink' : 'text-muted'"
              >
                {{ cell }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p v-if="table.footnote" class="text-xs leading-relaxed text-muted">
        <strong class="font-semibold text-ink">Note:</strong> {{ table.footnote }}
      </p>
    </section>

    <!-- Structured Field Logistics Tips -->
    <section aria-labelledby="logistics-heading" class="space-y-6">
      <div class="max-w-3xl space-y-2">
        <p class="text-xs font-bold tracking-widest text-teal uppercase">
          {{ landmark.logisticsTips.eyebrow }}
        </p>
        <h2 id="logistics-heading" class="text-2xl font-bold text-ink">
          {{ landmark.logisticsTips.heading }}
        </h2>
        <p class="text-sm leading-relaxed text-muted">
          {{ landmark.logisticsTips.intro }}
        </p>
      </div>

      <div class="grid gap-5 md:grid-cols-2">
        <article
          v-for="tip in landmark.logisticsTips.items"
          :key="tip.title"
          class="exhibition-card flex flex-col justify-between p-6"
        >
          <div class="space-y-2.5">
            <span class="inline-flex rounded bg-teal-soft px-2.5 py-0.5 text-xs font-semibold tracking-wide text-teal uppercase">
              {{ tip.badge }}
            </span>
            <h3 class="text-lg font-bold text-ink">
              {{ tip.title }}
            </h3>
            <p class="text-sm leading-relaxed text-muted">
              {{ tip.detail }}
            </p>
          </div>
          <p v-if="tip.note" class="mt-4 border-t border-border pt-3 text-xs leading-relaxed text-ink">
            <strong class="font-semibold text-cinnabar">Field Note:</strong>
            {{ tip.note }}
          </p>
        </article>
      </div>
    </section>

    <!-- Contextual Affiliate Placements -->
    <section aria-labelledby="booking-heading" class="space-y-5">
      <div class="max-w-3xl space-y-2">
        <p class="text-xs font-bold tracking-widest text-teal uppercase">
          {{ landmark.affiliateSection.eyebrow }}
        </p>
        <h2 id="booking-heading" class="text-2xl font-bold text-ink">
          {{ landmark.affiliateSection.heading }}
        </h2>
        <p class="text-sm leading-relaxed text-muted">
          {{ landmark.affiliateSection.intro }}
        </p>
      </div>

      <div
        class="grid gap-5"
        :class="landmark.affiliatePlacements.length > 1 ? 'md:grid-cols-2' : 'grid-cols-1'"
      >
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
      role="note"
      aria-label="Official ticketing and hours verification notice"
      class="exhibition-card border-l-4 border-l-teal bg-surface p-5 sm:p-6"
    >
      <div class="space-y-2">
        <p class="text-xs font-bold tracking-widest text-teal uppercase">
          Official Verification Reminder
        </p>
        <h2 class="text-base font-bold text-ink">
          {{ landmark.disclaimer.title }}
        </h2>
        <p class="text-sm leading-relaxed text-muted">
          {{ landmark.disclaimer.body }}
        </p>
        <p class="text-xs font-semibold text-ink">
          {{ landmark.disclaimer.officialReference }}
        </p>
      </div>
    </aside>

    <!-- Crawlable Native <details> FAQ Section -->
    <section aria-labelledby="faq-heading" class="space-y-5">
      <div class="max-w-3xl space-y-1">
        <p class="text-xs font-bold tracking-widest text-teal uppercase">
          Visitor Q&amp;A
        </p>
        <h2 id="faq-heading" class="text-2xl font-bold text-ink">
          Frequently Asked Questions
        </h2>
      </div>

      <div class="space-y-3">
        <details
          v-for="(item, index) in landmark.faqs"
          :key="item.question"
          class="exhibition-card group p-5"
          :open="index === 0"
        >
          <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-ink">
            <span>{{ item.question }}</span>
            <span
              class="shrink-0 text-sm font-bold text-teal transition-transform group-open:rotate-45"
              aria-hidden="true"
            >
              +
            </span>
          </summary>
          <p class="mt-3 border-t border-border pt-3 text-sm leading-relaxed text-muted">
            {{ item.answer }}
          </p>
        </details>
      </div>
    </section>

    <!-- Related Corridor Exhibits & Logistics Guides -->
    <RelatedLinksGrid
      :links="landmark.relatedLinks"
      heading="Continue Planning Along the Corridor"
      eyebrow="Connected Stays, Rail & 3D Exhibits"
    />
  </div>
</template>
