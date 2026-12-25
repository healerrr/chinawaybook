<script setup lang="ts">
import { ref } from 'vue'
import { getItineraryBySlug } from '~/utils/content/itineraries'
import { getDioramaAsset, toMapSceneConfig } from '~/utils/diorama/assets'
import type { MapCameraKeyframe } from '~/utils/map/types'
import {
  buildBreadcrumbSchema,
  buildFaqPageSchema,
  buildTouristTripSchema,
  buildWebPageSchema,
} from '~/utils/seo'

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const siteName = config.public.siteName

const itinerary = getItineraryBySlug('10-day-classic-china')
const macroDiorama = getDioramaAsset(itinerary.dioramaId)
const macroScene = toMapSceneConfig(macroDiorama)

usePageSeo({
  title: itinerary.seo.title,
  description: itinerary.seo.description,
  path: itinerary.path,
  ogImage: macroDiorama.posterPath,
  ogImageAlt: macroDiorama.posterAlt,
  jsonLd: [
    buildTouristTripSchema({
      siteUrl,
      path: itinerary.path,
      name: itinerary.name,
      description: itinerary.seo.description,
      touristType: [
        'First-time China travelers',
        '240-hour visa-free transit travelers',
        'Independent high-speed rail travelers',
      ],
      itineraryStops: itinerary.chapters.map(chapter => ({
        name: `${chapter.dayRange}: ${chapter.region} — ${chapter.title}`,
        description: chapter.summary,
        path: chapter.landmarkPath,
      })),
    }),
    buildWebPageSchema({
      siteUrl,
      siteName,
      path: itinerary.path,
      title: itinerary.seo.title,
      description: itinerary.seo.description,
    }),
    buildFaqPageSchema(itinerary.faqs),
    buildBreadcrumbSchema(siteUrl, [
      { name: 'Home', path: '/' },
      { name: itinerary.shortTitle, path: itinerary.path },
    ]),
  ],
})

interface DioramaStageExposed {
  flyToKeyframe: (keyframe: MapCameraKeyframe) => void
}

const dioramaSectionEl = ref<HTMLElement | null>(null)
const dioramaStageRef = ref<DioramaStageExposed | null>(null)

function focusChapterOnDiorama(keyframeId: string): void {
  const keyframe = itinerary.cameraKeyframes.find(frame => frame.id === keyframeId)
  if (!keyframe) return
  dioramaStageRef.value?.flyToKeyframe(keyframe)
  dioramaSectionEl.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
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
        <span class="text-teal">{{ itinerary.shortTitle }}</span>
      </nav>

      <div class="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div class="max-w-3xl space-y-4">
          <p class="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-teal uppercase">
            <span class="inline-block h-2 w-2 rounded-full bg-cinnabar" aria-hidden="true" />
            {{ itinerary.eyebrow }}
          </p>

          <h1 class="text-3xl font-bold tracking-tight text-ink sm:text-5xl">
            {{ itinerary.name }}
          </h1>

          <p class="text-lg leading-relaxed text-muted">
            {{ itinerary.heroLead }}
          </p>

          <div class="flex flex-wrap items-center gap-4 pt-1 text-sm font-semibold">
            <NuxtLink
              to="/tools/240-hour-visa-free-checker/"
              class="inline-flex items-center gap-1.5 rounded-md bg-teal px-4 py-2 text-white transition-colors hover:bg-teal-hover"
            >
              Verify 240-Hour Transit Eligibility
              <span aria-hidden="true">→</span>
            </NuxtLink>
            <NuxtLink
              to="/guides/china-high-speed-rail/"
              class="text-cinnabar underline decoration-border-strong underline-offset-4 transition-colors hover:text-cinnabar-hover"
            >
              Read High-Speed Rail Boarding Guide →
            </NuxtLink>
          </div>
        </div>

        <div class="shrink-0 lg:pt-6">
          <TripStackButton :item="itinerary.tripStack" />
        </div>
      </div>

      <!-- Quick Facts Strip -->
      <dl class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="fact in itinerary.quickFacts"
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

    <!-- Hero 3D Macro Diorama with 4 Camera Keyframe Fly-Throughs -->
    <div ref="dioramaSectionEl" class="scroll-mt-6">
      <DioramaStage
        ref="dioramaStageRef"
        :title="macroDiorama.title"
        :caption="macroDiorama.caption"
        :poster-src="macroDiorama.posterPath"
        :poster-alt="macroDiorama.posterAlt"
        fetch-priority="high"
        :scene="macroScene"
        :camera-keyframes="itinerary.cameraKeyframes"
      />
    </div>

    <!-- 4 Regional Route Chapters -->
    <section aria-labelledby="chapters-heading" class="space-y-6">
      <div class="max-w-3xl space-y-2">
        <p class="text-xs font-bold tracking-widest text-teal uppercase">
          Four-Stop Spatial Progression
        </p>
        <h2 id="chapters-heading" class="text-2xl font-bold text-ink">
          Corridor Chapters: North-to-South Overview
        </h2>
        <p class="text-sm leading-relaxed text-muted">
          Select any leg below to fly the 3D China relief camera directly to that region, or open the dedicated landmark
          exhibit for gate layouts, ticket windows, and crowd timing.
        </p>
      </div>

      <div class="grid gap-5 md:grid-cols-2">
        <article
          v-for="chapter in itinerary.chapters"
          :key="chapter.keyframeId"
          class="exhibition-card flex flex-col justify-between p-6"
        >
          <div class="space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="inline-flex rounded bg-cinnabar-soft px-2.5 py-0.5 text-xs font-bold tracking-wide text-cinnabar uppercase">
                {{ chapter.dayRange }} · {{ chapter.nights }}
              </span>
              <span class="text-xs font-semibold tracking-wide text-teal uppercase">
                {{ chapter.region }}
              </span>
            </div>

            <h3 class="text-lg font-bold text-ink">
              {{ chapter.title }}
            </h3>

            <p class="text-sm leading-relaxed text-muted">
              {{ chapter.summary }}
            </p>
          </div>

          <div class="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-xs font-semibold">
            <div class="flex flex-wrap items-center gap-4">
              <NuxtLink
                :to="chapter.landmarkPath"
                class="text-cinnabar underline decoration-border-strong underline-offset-4 transition-colors hover:text-cinnabar-hover"
              >
                {{ chapter.landmarkLabel }}
              </NuxtLink>
              <NuxtLink
                v-if="chapter.stayPath && chapter.stayLabel"
                :to="chapter.stayPath"
                class="text-teal underline decoration-border-strong underline-offset-4 transition-colors hover:text-ink"
              >
                {{ chapter.stayLabel }}
              </NuxtLink>
            </div>

            <button
              type="button"
              class="rounded border border-border-strong bg-canvas px-2.5 py-1 text-xs font-semibold text-ink transition-colors hover:border-teal hover:bg-teal-soft hover:text-teal"
              @click="focusChapterOnDiorama(chapter.keyframeId)"
            >
              Fly 3D Camera ↑
            </button>
          </div>
        </article>
      </div>
    </section>

    <!-- Table 1: 10-Day Day-by-Day Route Schedule -->
    <section aria-labelledby="schedule-heading" class="space-y-5">
      <div class="max-w-3xl space-y-2">
        <p class="text-xs font-bold tracking-widest text-teal uppercase">
          Daily Pacing Blueprint
        </p>
        <h2 id="schedule-heading" class="text-2xl font-bold text-ink">
          10-Day Day-by-Day Route Schedule
        </h2>
        <p class="text-sm leading-relaxed text-muted">
          Built around early morning landmark openings and midday intercity bullet trains so you maximize clear sightlines
          without exhausting 05:00 station sprints.
        </p>
      </div>

      <div class="exhibition-card overflow-x-auto">
        <table class="w-full min-w-[780px] border-collapse text-left text-sm">
          <thead>
            <tr class="border-b border-border bg-surface-subtle/70 text-xs font-bold tracking-wider text-muted uppercase">
              <th scope="col" class="w-24 px-4 py-3">
                Day
              </th>
              <th scope="col" class="w-44 px-4 py-3">
                Overnight Base
              </th>
              <th scope="col" class="px-4 py-3">
                Morning Focus
              </th>
              <th scope="col" class="px-4 py-3">
                Afternoon &amp; Evening
              </th>
              <th scope="col" class="w-60 px-4 py-3">
                Key Logistics Note
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border">
            <tr
              v-for="row in itinerary.dailySchedule"
              :key="row.day"
              class="bg-surface align-top"
            >
              <th scope="row" class="px-4 py-3.5 font-bold text-cinnabar">
                {{ row.day }}
              </th>
              <td class="px-4 py-3.5 font-semibold text-ink">
                {{ row.base }}
              </td>
              <td class="px-4 py-3.5 leading-relaxed text-ink">
                {{ row.morning }}
              </td>
              <td class="px-4 py-3.5 leading-relaxed text-muted">
                {{ row.afternoonEvening }}
              </td>
              <td class="px-4 py-3.5 text-xs leading-relaxed text-teal">
                {{ row.logisticsNote }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Table 2: High-Speed Rail Corridor Legs & Station Pairs -->
    <section aria-labelledby="rail-legs-heading" class="space-y-5">
      <div class="max-w-3xl space-y-2">
        <p class="text-xs font-bold tracking-widest text-teal uppercase">
          Intercity Transport Spine
        </p>
        <h2 id="rail-legs-heading" class="text-2xl font-bold text-ink">
          High-Speed Rail Corridor Legs &amp; Station Pairs
        </h2>
        <p class="text-sm leading-relaxed text-muted">
          Exact Chinese station names matter—Beijing, Xi'an, Zhangjiajie, and Guilin each have multiple rail terminals.
          Verify every station pair below before booking tickets 15 days ahead. See our
          <NuxtLink
            to="/guides/china-high-speed-rail/"
            class="font-semibold text-teal underline decoration-border-strong underline-offset-4 hover:text-ink"
          >
            China High-Speed Rail Guide
          </NuxtLink>
          for passport gate procedures.
        </p>
      </div>

      <div class="exhibition-card overflow-x-auto">
        <table class="w-full min-w-[780px] border-collapse text-left text-sm">
          <thead>
            <tr class="border-b border-border bg-surface-subtle/70 text-xs font-bold tracking-wider text-muted uppercase">
              <th scope="col" class="w-44 px-4 py-3">
                Corridor Leg
              </th>
              <th scope="col" class="w-60 px-4 py-3">
                Station Pair
              </th>
              <th scope="col" class="w-52 px-4 py-3">
                Service &amp; Typical Time
              </th>
              <th scope="col" class="w-48 px-4 py-3">
                Est. Fare (CNY / USD)
              </th>
              <th scope="col" class="px-4 py-3">
                Transfer &amp; Exit Strategy
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border">
            <tr
              v-for="leg in itinerary.railCorridorLegs"
              :key="leg.leg"
              class="bg-surface align-top"
            >
              <th scope="row" class="px-4 py-3.5 font-bold text-ink">
                {{ leg.leg }}
              </th>
              <td class="px-4 py-3.5 font-medium text-ink">
                {{ leg.stations }}
              </td>
              <td class="px-4 py-3.5 text-muted">
                {{ leg.serviceAndTime }}
              </td>
              <td class="px-4 py-3.5 font-semibold text-cinnabar">
                {{ leg.estFare }}
              </td>
              <td class="px-4 py-3.5 text-xs leading-relaxed text-muted">
                {{ leg.transferTip }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Contextual Affiliate Booking Slots (Rail + Hotels) -->
    <section aria-labelledby="route-booking-heading" class="space-y-5">
      <div class="max-w-3xl space-y-2">
        <p class="text-xs font-bold tracking-widest text-teal uppercase">
          Foreign-Passport Friendly Booking
        </p>
        <h2 id="route-booking-heading" class="text-2xl font-bold text-ink">
          Reserve Rail Tickets &amp; Refundable Corridor Hotels
        </h2>
        <p class="text-sm leading-relaxed text-muted">
          Lock in refundable 4-star stays 1–2 months ahead and queue rail bookings right as China Railway's 15-day window
          opens.
        </p>
      </div>

      <div class="grid gap-5 md:grid-cols-2">
        <AffiliateCard
          placement-id="itinerary-trains-trip"
          page-slug="10-day-classic-china"
        />
        <AffiliateCard
          placement-id="itinerary-hotels-trip"
          page-slug="10-day-classic-china"
        />
      </div>
    </section>

    <!-- Table 3: Estimated Mid-Range Budget & Booking Lead Times -->
    <section aria-labelledby="budget-heading" class="space-y-5">
      <div class="max-w-3xl space-y-2">
        <p class="text-xs font-bold tracking-widest text-teal uppercase">
          Cost &amp; Timeline Planning
        </p>
        <h2 id="budget-heading" class="text-2xl font-bold text-ink">
          Estimated Mid-Range Budget &amp; Booking Lead Times
        </h2>
        <p class="text-sm leading-relaxed text-muted">
          Realistic per-person estimates in USD and CNY for independent international travelers sharing twin 4-star rooms.
          Before landing, review our
          <NuxtLink
            to="/guides/china-esim-comparison/"
            class="font-semibold text-teal underline decoration-border-strong underline-offset-4 hover:text-ink"
          >
            China eSIM Comparison
          </NuxtLink>
          and
          <NuxtLink
            to="/guides/alipay-wechat-pay-setup/"
            class="font-semibold text-teal underline decoration-border-strong underline-offset-4 hover:text-ink"
          >
            Alipay &amp; WeChat Pay Setup Guide
          </NuxtLink>
          so daily expenses run smoothly from Day 1.
        </p>
      </div>

      <div class="exhibition-card overflow-x-auto">
        <table class="w-full min-w-[720px] border-collapse text-left text-sm">
          <thead>
            <tr class="border-b border-border bg-surface-subtle/70 text-xs font-bold tracking-wider text-muted uppercase">
              <th scope="col" class="w-64 px-4 py-3">
                Expense Category
              </th>
              <th scope="col" class="w-56 px-4 py-3">
                10-Day Estimate (pp)
              </th>
              <th scope="col" class="w-56 px-4 py-3">
                Recommended Lead Time
              </th>
              <th scope="col" class="px-4 py-3">
                Planning Note
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border">
            <tr
              v-for="(item, index) in itinerary.budgetItems"
              :key="item.category"
              class="align-top"
              :class="index === itinerary.budgetItems.length - 1 ? 'bg-surface-subtle/60 font-semibold' : 'bg-surface'"
            >
              <th scope="row" class="px-4 py-3.5 font-semibold text-ink">
                {{ item.category }}
              </th>
              <td
                class="px-4 py-3.5 font-bold"
                :class="index === itinerary.budgetItems.length - 1 ? 'text-cinnabar' : 'text-ink'"
              >
                {{ item.estimate }}
              </td>
              <td class="px-4 py-3.5 text-teal">
                {{ item.leadTime }}
              </td>
              <td class="px-4 py-3.5 text-xs leading-relaxed text-muted">
                {{ item.note }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Visible Official Verification Disclaimer -->
    <aside
      role="note"
      aria-label="Official transit, rail, and ticketing verification notice"
      class="exhibition-card border-l-4 border-l-teal bg-surface p-5 sm:p-6"
    >
      <div class="space-y-2.5">
        <p class="text-xs font-bold tracking-widest text-teal uppercase">
          Official Verification Disclaimer
        </p>
        <h2 class="text-base font-bold text-ink">
          {{ itinerary.disclaimer.title }}
        </h2>
        <p class="text-sm leading-relaxed text-muted">
          {{ itinerary.disclaimer.body }}
        </p>
        <div class="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs">
          <p class="font-semibold text-ink">
            {{ itinerary.disclaimer.officialReference }}
          </p>
          <NuxtLink
            to="/tools/240-hour-visa-free-checker/"
            class="font-semibold text-cinnabar underline decoration-border-strong underline-offset-4 hover:text-cinnabar-hover"
          >
            Check Exact 240-Hour Departure Clock →
          </NuxtLink>
        </div>
      </div>
    </aside>

    <!-- Crawlable Native <details> FAQ Section (5 Items) -->
    <section aria-labelledby="faq-heading" class="space-y-5">
      <div class="max-w-3xl space-y-1">
        <p class="text-xs font-bold tracking-widest text-teal uppercase">
          Route Planning Q&amp;A
        </p>
        <h2 id="faq-heading" class="text-2xl font-bold text-ink">
          10-Day Classic China Itinerary FAQ
        </h2>
      </div>

      <div class="space-y-3">
        <details
          v-for="(item, index) in itinerary.faqs"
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

    <!-- Related Links Grid (4 Landmarks + Visa Checker + HSR Guide + Beijing/Xi'an Stays) -->
    <RelatedLinksGrid
      :links="itinerary.relatedLinks"
      heading="Explore Every Landmark, Stay &amp; Tool Along This Route"
      eyebrow="Complete 10-Day Planning Kit"
    />
  </div>
</template>
