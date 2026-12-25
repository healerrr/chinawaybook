<script setup lang="ts">
import { computed } from 'vue'
import { toStayTripStackItem, type StayPageContent } from '~/utils/content/stays'

const props = defineProps<{
  stay: StayPageContent
}>()

const tripStackItem = computed(() => toStayTripStackItem(props.stay))
</script>

<template>
  <article class="space-y-14">
    <!-- Hero Header -->
    <header class="space-y-6">
      <nav aria-label="Breadcrumb" class="flex flex-wrap items-center gap-2 text-xs font-semibold text-muted">
        <NuxtLink to="/" class="transition-colors hover:text-ink">
          Home
        </NuxtLink>
        <span aria-hidden="true">/</span>
        <span class="text-teal">{{ stay.breadcrumbLabel }}</span>
      </nav>

      <div class="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div class="max-w-3xl space-y-4">
          <p class="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-teal uppercase">
            <span class="inline-block h-2 w-2 rounded-full bg-cinnabar" aria-hidden="true" />
            {{ stay.eyebrow }}
          </p>

          <h1 class="text-3xl font-bold tracking-tight text-ink sm:text-5xl">
            {{ stay.heroTitle }}
          </h1>

          <p class="text-lg leading-relaxed text-muted">
            {{ stay.heroSummary }}
          </p>
        </div>

        <div class="shrink-0 pt-1">
          <TripStackButton :item="tripStackItem" />
        </div>
      </div>

      <!-- Quick Verdict Strip -->
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="verdict in stay.quickVerdicts"
          :key="verdict.label"
          class="exhibition-card flex flex-col justify-between gap-2 border-t-2 border-t-teal p-4"
        >
          <div class="space-y-1">
            <p class="text-[11px] font-bold tracking-wider text-teal uppercase">
              {{ verdict.label }}
            </p>
            <p class="text-base font-bold text-ink">
              {{ verdict.district }}
            </p>
          </div>
          <p class="text-xs leading-relaxed text-muted">
            {{ verdict.detail }}
          </p>
        </div>
      </div>

      <!-- Section Jump Links -->
      <nav
        aria-label="On this page"
        class="flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-border py-3 text-xs font-semibold text-muted"
      >
        <span class="tracking-wider text-ink uppercase">Jump to:</span>
        <a href="#neighborhood-comparison" class="transition-colors hover:text-cinnabar">
          Neighborhood Comparison
        </a>
        <a href="#district-dossiers" class="transition-colors hover:text-cinnabar">
          District Profiles
        </a>
        <a href="#transfer-times" class="transition-colors hover:text-cinnabar">
          Airport &amp; HSR Transfers
        </a>
        <a href="#foreign-guest-notes" class="transition-colors hover:text-cinnabar">
          Foreign-Guest Booking Notes
        </a>
        <a href="#stay-faq" class="transition-colors hover:text-cinnabar">
          FAQ
        </a>
      </nav>
    </header>

    <!-- Table 1: Neighborhood Comparison Table -->
    <section id="neighborhood-comparison" aria-labelledby="neighborhood-comparison-heading" class="space-y-5">
      <div class="max-w-3xl space-y-2">
        <p class="text-xs font-bold tracking-widest text-teal uppercase">
          Side-by-Side Matrix
        </p>
        <h2 id="neighborhood-comparison-heading" class="text-2xl font-bold text-ink sm:text-3xl">
          {{ stay.city }} Neighborhood Comparison Table
        </h2>
        <p class="text-sm leading-relaxed text-muted">
          {{ stay.comparisonIntro }}
        </p>
      </div>

      <div class="exhibition-card overflow-x-auto">
        <table class="w-full min-w-[840px] border-collapse text-left text-sm">
          <thead>
            <tr class="border-b border-border bg-surface-subtle/80 text-xs font-bold tracking-wider text-muted uppercase">
              <th scope="col" class="w-48 px-4 py-3.5">
                Neighborhood
              </th>
              <th scope="col" class="w-48 px-4 py-3.5">
                Best For
              </th>
              <th scope="col" class="w-48 px-4 py-3.5">
                Key Metro Lines
              </th>
              <th scope="col" class="w-32 px-4 py-3.5">
                Mid-Range USD/Night
              </th>
              <th scope="col" class="px-4 py-3.5">
                Strengths
              </th>
              <th scope="col" class="px-4 py-3.5">
                Watch-Out
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border">
            <tr v-for="district in stay.neighborhoods" :key="district.id" class="bg-surface align-top">
              <th scope="row" class="bg-surface px-4 py-4 font-bold text-ink">
                <div class="text-sm font-bold text-ink">
                  {{ district.name }}
                </div>
                <div class="mt-0.5 text-xs font-normal text-muted">
                  {{ district.chineseName }}
                </div>
              </th>
              <td class="px-4 py-4 text-xs leading-relaxed text-ink">
                {{ district.bestFor }}
              </td>
              <td class="px-4 py-4 text-xs leading-relaxed font-semibold text-teal">
                {{ district.metroLines }}
              </td>
              <td class="px-4 py-4 text-sm font-bold whitespace-nowrap text-cinnabar">
                {{ district.midRangeUsd }}
              </td>
              <td class="px-4 py-4 text-xs leading-relaxed text-muted">
                {{ district.strengths }}
              </td>
              <td class="px-4 py-4 text-xs leading-relaxed text-muted">
                {{ district.watchOut }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- District Exhibition Dossiers -->
    <section id="district-dossiers" aria-labelledby="district-dossiers-heading" class="space-y-5">
      <div class="max-w-3xl space-y-2">
        <p class="text-xs font-bold tracking-widest text-teal uppercase">
          Spatial Field Profiles
        </p>
        <h2 id="district-dossiers-heading" class="text-2xl font-bold text-ink sm:text-3xl">
          Inside Each {{ stay.city }} District
        </h2>
        <p class="text-sm leading-relaxed text-muted">
          Match your daily sightseeing rhythm, suitcase logistics, and evening atmosphere to the district that best fits
          your stay length.
        </p>
      </div>

      <div class="grid gap-6 md:grid-cols-2">
        <section
          v-for="district in stay.neighborhoods"
          :key="district.id"
          class="exhibition-card flex flex-col justify-between gap-5 p-6"
        >
          <div class="space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="inline-flex items-center rounded bg-teal-soft px-2.5 py-0.5 text-xs font-semibold text-teal">
                {{ district.tagline }}
              </span>
              <span class="text-xs font-semibold text-cinnabar">
                {{ district.midRangeUsd }} / night · {{ district.idealStayLength }}
              </span>
            </div>

            <h3 class="text-xl font-bold text-ink">
              {{ district.name }}
              <span class="ml-1.5 text-sm font-normal text-muted">({{ district.chineseName }})</span>
            </h3>

            <p class="text-sm leading-relaxed text-muted">
              {{ district.vibeSummary }}
            </p>

            <div class="space-y-1.5 pt-1">
              <p class="text-xs font-bold tracking-wider text-ink uppercase">
                Walkable &amp; Short-Hop Highlights
              </p>
              <ul class="list-disc space-y-1 pl-5 text-xs leading-relaxed text-ink">
                <li v-for="highlight in district.topWalkingAccess" :key="highlight">
                  {{ highlight }}
                </li>
              </ul>
            </div>
          </div>

          <div class="rounded-md border border-border bg-canvas p-3.5 text-xs leading-relaxed">
            <p class="font-semibold text-teal">
              Metro Anchor: <span class="font-normal text-ink">{{ district.metroLines }}</span>
            </p>
            <p class="mt-1 font-semibold text-cinnabar">
              Watch-Out: <span class="font-normal text-muted">{{ district.watchOut }}</span>
            </p>
          </div>
        </section>
      </div>
    </section>

    <!-- Table 2: Airport, HSR Station & Landmark Transfer Times -->
    <section id="transfer-times" aria-labelledby="transfer-times-heading" class="space-y-5">
      <div class="max-w-3xl space-y-2">
        <p class="text-xs font-bold tracking-widest text-teal uppercase">
          {{ stay.transferTable.eyebrow }}
        </p>
        <h2 id="transfer-times-heading" class="text-2xl font-bold text-ink sm:text-3xl">
          {{ stay.transferTable.heading }}
        </h2>
        <p class="text-sm leading-relaxed text-muted">
          {{ stay.transferTable.intro }}
        </p>
      </div>

      <div class="exhibition-card overflow-x-auto">
        <table class="w-full min-w-[780px] border-collapse text-left text-sm">
          <thead>
            <tr class="border-b border-border bg-surface-subtle/80 text-xs font-bold tracking-wider text-muted uppercase">
              <th scope="col" class="w-44 px-4 py-3.5">
                District
              </th>
              <th scope="col" class="px-4 py-3.5">
                {{ stay.transferTable.airportColumnLabel }}
              </th>
              <th scope="col" class="px-4 py-3.5">
                {{ stay.transferTable.hsrColumnLabel }}
              </th>
              <th scope="col" class="px-4 py-3.5">
                {{ stay.transferTable.landmarkColumnLabel }}
              </th>
              <th scope="col" class="px-4 py-3.5">
                Practical Transit Tip
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border">
            <tr v-for="row in stay.transferTable.rows" :key="row.district" class="bg-surface align-top">
              <th scope="row" class="bg-surface px-4 py-4 font-bold text-ink">
                {{ row.district }}
              </th>
              <td class="px-4 py-4 text-xs leading-relaxed text-ink">
                {{ row.airportTime }}
              </td>
              <td class="px-4 py-4 text-xs leading-relaxed font-semibold text-teal">
                {{ row.hsrTime }}
              </td>
              <td class="px-4 py-4 text-xs leading-relaxed text-ink">
                {{ row.landmarkTime }}
              </td>
              <td class="px-4 py-4 text-xs leading-relaxed text-muted">
                {{ row.transitTip }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Practical Foreign-Guest Booking Notes -->
    <section id="foreign-guest-notes" aria-labelledby="foreign-guest-notes-heading" class="space-y-5">
      <div class="max-w-3xl space-y-2">
        <p class="text-xs font-bold tracking-widest text-teal uppercase">
          Foreign-Guest Check-In Protocol
        </p>
        <h2 id="foreign-guest-notes-heading" class="text-2xl font-bold text-ink sm:text-3xl">
          Practical Booking Notes for International Visitors
        </h2>
        <p class="text-sm leading-relaxed text-muted">
          {{ stay.bookingNotesIntro }}
        </p>
      </div>

      <div class="grid gap-5 md:grid-cols-2">
        <div
          v-for="note in stay.bookingNotes"
          :key="note.title"
          class="exhibition-card flex flex-col justify-between gap-4 p-6"
        >
          <div class="space-y-2.5">
            <span class="inline-flex items-center rounded bg-cinnabar-soft px-2.5 py-0.5 text-xs font-semibold text-cinnabar uppercase">
              {{ note.badge }}
            </span>
            <h3 class="text-lg font-bold text-ink">
              {{ note.title }}
            </h3>
            <p class="text-sm leading-relaxed text-muted">
              {{ note.summary }}
            </p>
          </div>
          <p class="rounded-md border border-border bg-canvas px-3.5 py-2.5 text-xs leading-relaxed text-ink">
            <strong class="text-teal">Action Tip:</strong> {{ note.actionTip }}
          </p>
        </div>
      </div>
    </section>

    <!-- Contextual Affiliate Placement -->
    <section aria-labelledby="stay-booking-heading" class="space-y-4">
      <div class="max-w-3xl space-y-1.5">
        <p class="text-xs font-bold tracking-widest text-teal uppercase">
          {{ stay.affiliateSectionEyebrow }}
        </p>
        <h2 id="stay-booking-heading" class="text-2xl font-bold text-ink">
          {{ stay.affiliateSectionHeading }}
        </h2>
        <p class="text-sm leading-relaxed text-muted">
          {{ stay.affiliateSectionIntro }}
        </p>
      </div>

      <AffiliateCard :placement-id="stay.affiliatePlacementId" :page-slug="stay.slug" />
    </section>

    <!-- Crawlable Native <details> FAQ -->
    <section id="stay-faq" aria-labelledby="stay-faq-heading" class="space-y-5">
      <div class="max-w-3xl space-y-1.5">
        <p class="text-xs font-bold tracking-widest text-teal uppercase">
          {{ stay.faqEyebrow }}
        </p>
        <h2 id="stay-faq-heading" class="text-2xl font-bold text-ink sm:text-3xl">
          {{ stay.faqHeading }}
        </h2>
      </div>

      <div class="space-y-3">
        <details
          v-for="(item, index) in stay.faqs"
          :key="item.question"
          class="exhibition-card group p-5"
          :open="index === 0"
        >
          <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-ink">
            <span>{{ item.question }}</span>
            <span class="shrink-0 text-sm font-bold text-teal transition-transform group-open:rotate-45" aria-hidden="true">
              +
            </span>
          </summary>
          <p class="mt-3 border-t border-border pt-3 text-sm leading-relaxed text-muted">
            {{ item.answer }}
          </p>
        </details>
      </div>
    </section>

    <!-- Related Internal Links -->
    <RelatedLinksGrid
      :links="stay.relatedLinks"
      :heading="stay.relatedHeading"
      :eyebrow="stay.relatedEyebrow"
    />
  </article>
</template>
