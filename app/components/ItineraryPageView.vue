<script setup lang="ts">
import { computed } from 'vue'
import type { ArticleSidebarMeta, ArticleTocItem } from '~/components/EditorialArticleShell.vue'
import type { ItineraryEntry } from '~/utils/content/itineraries'
import { getEditorialPhotoForItinerary } from '~/utils/content/photos'
import type { EditorialPlate } from '~/utils/content/plates'

const props = defineProps<{
  itinerary: ItineraryEntry
  plate: EditorialPlate
}>()

const is240hCompatible = computed(() => props.itinerary.slug !== '14-day-grand-china')
const dedicatedPhoto = computed(() => getEditorialPhotoForItinerary(props.itinerary.slug))

const heroMedia = computed(() => {
  if (dedicatedPhoto.value) {
    return {
      src: dedicatedPhoto.value.src,
      width: dedicatedPhoto.value.width,
      height: dedicatedPhoto.value.height,
      alt: dedicatedPhoto.value.alt,
      caption: dedicatedPhoto.value.caption,
      badge: `${dedicatedPhoto.value.figureNumber} · ${props.itinerary.region}`,
      credit: dedicatedPhoto.value.credit,
      license: dedicatedPhoto.value.license,
      sourceUrl: dedicatedPhoto.value.sourceUrl,
    }
  }
  return {
    src: props.plate.src,
    width: props.plate.width,
    height: props.plate.height,
    alt: props.plate.alt,
    caption: props.plate.caption,
    badge: `${props.plate.plateNumber} · ${props.itinerary.region}`,
    credit: props.plate.credit,
    license: props.plate.license,
    sourceUrl: props.plate.sourceUrl,
  }
})

const tocItems = computed<ArticleTocItem[]>(() => [
  { id: 'corridor-chapters', label: 'Regional Chapters & Stops' },
  { id: 'daily-schedule', label: `${props.itinerary.dailySchedule.length}-Day Route Schedule` },
  { id: 'rail-corridor', label: 'High-Speed Rail Legs' },
  { id: 'route-booking', label: 'Rail & Hotel Reservations' },
  { id: 'budget-planning', label: 'Mid-Range Budget & Lead Times' },
  { id: 'official-verification', label: 'Official Verification Notice' },
  { id: 'route-faq', label: 'Itinerary FAQ' },
])

const sidebarMeta = computed<ArticleSidebarMeta[]>(() => [
  { label: 'DURATION', value: props.itinerary.quickFacts[0]?.value || '' },
  { label: 'CORRIDOR', value: props.itinerary.region },
  { label: 'ENTRY FIT', value: props.itinerary.slug === '14-day-grand-china' ? '30-Day / L-Visa' : '240h TWOV Compatible' },
  { label: 'VERIFIED', value: 'DEC 2026' },
])
</script>

<template>
  <article class="space-y-16">
    <!-- Editorial Masthead Header -->
    <header class="space-y-8 border-b border-[var(--border-hairline)] pb-12">
      <nav aria-label="Breadcrumb" class="editorial-eyebrow flex flex-wrap items-center gap-2 text-[var(--ink-secondary)]">
        <NuxtLink to="/" class="transition-colors hover:text-[var(--ink-primary)]">
          Home
        </NuxtLink>
        <span aria-hidden="true">/</span>
        <NuxtLink to="/itineraries/" class="transition-colors hover:text-[var(--ink-primary)]">
          Itineraries
        </NuxtLink>
        <span aria-hidden="true">/</span>
        <span class="text-[var(--accent-pine)]">{{ itinerary.shortTitle }}</span>
      </nav>

      <div class="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div class="max-w-3xl space-y-4">
          <p class="editorial-eyebrow inline-flex flex-wrap items-center gap-2 text-[var(--accent-pine)]">
            <span class="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent-seal)]" aria-hidden="true" />
            <span>{{ itinerary.eyebrow }}</span>
            <span aria-hidden="true">·</span>
            <span class="text-[var(--ink-secondary)]">VERIFIED DEC 2026</span>
          </p>

          <h1 class="font-serif text-3xl font-normal tracking-[-0.025em] text-[var(--ink-primary)] sm:text-5xl">
            {{ itinerary.name }}
          </h1>

          <p class="editorial-prose text-[var(--ink-secondary)]">
            {{ itinerary.heroLead }}
          </p>

          <div class="flex flex-wrap items-center gap-5 pt-2 text-sm font-semibold">
            <NuxtLink
              v-if="is240hCompatible"
              to="/tools/240-hour-visa-free-checker/"
              class="inline-flex items-center gap-2 border border-[var(--accent-pine)] bg-[var(--accent-pine)] px-4 py-2 text-[var(--bg-surface)] transition-colors hover:bg-[var(--accent-pine-hover)]"
            >
              <span>Verify 240-Hour Transit Eligibility</span>
              <span aria-hidden="true">→</span>
            </NuxtLink>
            <NuxtLink
              v-else
              to="/exhibits/china-trip-budget-estimator/"
              class="inline-flex items-center gap-2 border border-[var(--accent-pine)] bg-[var(--accent-pine)] px-4 py-2 text-[var(--bg-surface)] transition-colors hover:bg-[var(--accent-pine-hover)]"
            >
              <span>Model 14-Day Costs in Budget Estimator</span>
              <span aria-hidden="true">→</span>
            </NuxtLink>
            <NuxtLink
              to="/guides/china-high-speed-rail/"
              class="editorial-link text-[var(--accent-seal)]"
            >
              Read High-Speed Rail Boarding Guide →
            </NuxtLink>
          </div>
        </div>

        <div class="shrink-0 lg:pt-6">
          <TripStackButton :item="itinerary.tripStack" />
        </div>
      </div>

      <!-- Archival Lead Plate -->
      <EditorialPhotoFigure
        :media="heroMedia"
        :priority="true"
      />

      <!-- Quick Facts Strip -->
      <div class="space-y-2.5">
        <dl class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div
            v-for="fact in itinerary.quickFacts"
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
            <strong class="font-medium text-[var(--accent-pine)] uppercase">Timetable &amp; Entry Source:</strong>
            China Railway 12306 &amp; National Immigration Administration (NIA) · Verified Dec 2026
          </span>
          <NuxtLink to="/contact/" class="editorial-link text-[var(--ink-primary)]">
            Report a schedule change →
          </NuxtLink>
        </div>
      </div>
    </header>

    <!-- 720px Main Reading Column + 300px Sticky TOC & Ad-Ready Sidebar -->
    <EditorialArticleShell :toc="tocItems" :meta-items="sidebarMeta">
      <!-- Regional Route Chapters -->
      <section id="corridor-chapters" aria-labelledby="chapters-heading" class="scroll-mt-8 space-y-6">
        <div class="space-y-2">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            01 · GEOGRAPHIC PROGRESSION
          </p>
          <h2 id="chapters-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            Corridor Chapters: Hub-by-Hub Overview
          </h2>
          <p class="text-base leading-relaxed text-[var(--ink-secondary)]">
            Each stop pairs an architectural or landscape anchor with a dedicated neighborhood basecamp, sequenced to keep
            rail transfers direct and museum opening times unhurried.
          </p>
        </div>

        <div class="grid gap-5">
          <article
            v-for="chapter in itinerary.chapters"
            :key="chapter.id"
            class="exhibition-card flex flex-col justify-between p-6"
          >
            <div class="space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="editorial-eyebrow border border-[var(--border-hairline)] bg-[var(--accent-seal-soft)] px-2.5 py-0.5 text-[var(--accent-seal)]">
                  {{ chapter.dayRange }} · {{ chapter.nights }}
                </span>
                <span class="editorial-eyebrow text-[var(--accent-pine)]">
                  {{ chapter.region }}
                </span>
              </div>

              <h3 class="font-serif text-xl font-normal text-[var(--ink-primary)]">
                {{ chapter.title }}
              </h3>

              <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
                {{ chapter.summary }}
              </p>
            </div>

            <div class="mt-5 flex flex-wrap items-center gap-5 border-t border-[var(--border-hairline)] pt-4 text-xs font-semibold">
              <NuxtLink
                :to="chapter.landmarkPath"
                class="editorial-link text-[var(--accent-seal)]"
              >
                {{ chapter.landmarkLabel }}
              </NuxtLink>
              <NuxtLink
                v-if="chapter.stayPath && chapter.stayLabel && chapter.stayPath !== chapter.landmarkPath"
                :to="chapter.stayPath"
                class="editorial-link text-[var(--accent-pine)]"
              >
                {{ chapter.stayLabel }}
              </NuxtLink>
            </div>
          </article>
        </div>
      </section>

      <!-- Table 1: Day-by-Day Route Schedule -->
      <section id="daily-schedule" aria-labelledby="schedule-heading" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-2">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            03 · DAILY PACING BLUEPRINT
          </p>
          <h2 id="schedule-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            {{ itinerary.dailySchedule.length }}-Day Day-by-Day Route Schedule
          </h2>
          <p class="text-base leading-relaxed text-[var(--ink-secondary)]">
            Built around early morning landmark openings and midday intercity bullet trains so you maximize clear sightlines
            without exhausting 05:00 station sprints.
          </p>
        </div>

        <p class="editorial-eyebrow text-[var(--ink-secondary)] md:hidden">
          Swipe table horizontally to view afternoon &amp; logistics →
        </p>

        <div class="exhibition-card overflow-x-auto">
          <table class="w-full min-w-[780px] border-collapse text-left text-sm">
            <thead>
              <tr class="border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] font-mono text-[11px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
                <th scope="col" class="sticky left-0 z-10 w-20 border-r border-[var(--border-hairline)] bg-[var(--bg-muted)] px-4 py-3.5 font-medium">Day</th>
                <th scope="col" class="w-40 px-4 py-3.5 font-medium">Overnight Base</th>
                <th scope="col" class="min-w-[210px] px-4 py-3.5 font-medium">Morning Focus</th>
                <th scope="col" class="min-w-[210px] px-4 py-3.5 font-medium">Afternoon &amp; Evening</th>
                <th scope="col" class="w-52 px-4 py-3.5 font-medium">Key Logistics Note</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--border-hairline)]">
              <tr
                v-for="row in itinerary.dailySchedule"
                :key="row.day"
                class="bg-[var(--bg-surface)] align-top"
              >
                <th scope="row" class="sticky left-0 z-10 border-r border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3.5 font-mono text-xs font-medium whitespace-nowrap text-[var(--accent-seal)]">
                  {{ row.day }}
                </th>
                <td class="px-4 py-3.5 font-semibold text-[var(--ink-primary)]">{{ row.base }}</td>
                <td class="px-4 py-3.5 leading-relaxed text-[var(--ink-primary)]">{{ row.morning }}</td>
                <td class="px-4 py-3.5 leading-relaxed text-[var(--ink-secondary)]">{{ row.afternoonEvening }}</td>
                <td class="px-4 py-3.5 text-xs leading-relaxed text-[var(--accent-pine)]">{{ row.logisticsNote }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- Table 2: High-Speed Rail Corridor Legs -->
      <section id="rail-corridor" aria-labelledby="rail-legs-heading" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-2">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            04 · INTERCITY TRANSPORT SPINE
          </p>
          <h2 id="rail-legs-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            High-Speed Rail Corridor Legs &amp; Station Pairs
          </h2>
          <p class="text-base leading-relaxed text-[var(--ink-secondary)]">
            Exact Chinese station names matter—verify every station pair below before booking when tickets go on sale 14 days before travel (12306’s 15-day inclusive advance window). See our
            <NuxtLink to="/guides/china-high-speed-rail/" class="editorial-link font-semibold text-[var(--accent-pine)]">
              China High-Speed Rail Guide
            </NuxtLink>
            for passport gate procedures.
          </p>
        </div>

        <div class="exhibition-card overflow-x-auto">
          <table class="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr class="border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] font-mono text-[11px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
                <th scope="col" class="w-40 px-4 py-3.5 font-medium">Corridor Leg</th>
                <th scope="col" class="w-52 px-4 py-3.5 font-medium">Station Pair</th>
                <th scope="col" class="w-44 px-4 py-3.5 font-medium">Service &amp; Time</th>
                <th scope="col" class="w-44 px-4 py-3.5 font-medium">Est. Fare</th>
                <th scope="col" class="px-4 py-3.5 font-medium">Transfer Strategy</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--border-hairline)]">
              <tr
                v-for="leg in itinerary.railCorridorLegs"
                :key="leg.leg"
                class="bg-[var(--bg-surface)] align-top"
              >
                <th scope="row" class="bg-[var(--bg-surface)] px-4 py-3.5 font-semibold text-[var(--ink-primary)]">
                  {{ leg.leg }}
                </th>
                <td class="px-4 py-3.5 font-medium text-[var(--ink-primary)]">{{ leg.stations }}</td>
                <td class="px-4 py-3.5 text-[var(--ink-secondary)]">{{ leg.serviceAndTime }}</td>
                <td class="px-4 py-3.5 font-semibold text-[var(--accent-seal)]">{{ leg.estFare }}</td>
                <td class="px-4 py-3.5 text-xs leading-relaxed text-[var(--ink-secondary)]">{{ leg.transferTip }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- Contextual Affiliate Booking Slots -->
      <section id="route-booking" aria-labelledby="route-booking-heading" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-2">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            05 · FOREIGN-PASSPORT FRIENDLY BOOKING
          </p>
          <h2 id="route-booking-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            Reserve Rail Tickets &amp; Refundable Corridor Hotels
          </h2>
          <p class="text-base leading-relaxed text-[var(--ink-secondary)]">
            Lock in refundable 4-star stays 1–2 months ahead and queue rail bookings right as China Railway's 15-day window opens.
          </p>
        </div>

        <div class="grid gap-5">
          <AffiliateCard placement-id="itinerary-trains-trip" :page-slug="itinerary.slug" />
          <AffiliateCard placement-id="itinerary-hotels-trip" :page-slug="itinerary.slug" />
        </div>
      </section>

      <!-- Table 3: Estimated Mid-Range Budget -->
      <section id="budget-planning" aria-labelledby="budget-heading" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-2">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            06 · COST &amp; TIMELINE PLANNING
          </p>
          <h2 id="budget-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            Estimated Mid-Range Budget &amp; Booking Lead Times
          </h2>
          <p class="text-base leading-relaxed text-[var(--ink-secondary)]">
            Realistic per-person estimates in USD and CNY for independent international travelers sharing twin 4-star rooms.
            Before landing, review our
            <NuxtLink to="/guides/china-esim-comparison/" class="editorial-link font-semibold text-[var(--accent-pine)]">
              China eSIM Comparison
            </NuxtLink>
            and
            <NuxtLink to="/guides/alipay-wechat-pay-setup/" class="editorial-link font-semibold text-[var(--accent-pine)]">
              Alipay &amp; WeChat Pay Setup Guide
            </NuxtLink>.
          </p>
        </div>

        <div class="exhibition-card overflow-x-auto">
          <table class="w-full min-w-[660px] border-collapse text-left text-sm">
            <thead>
              <tr class="border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] font-mono text-[11px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
                <th scope="col" class="w-56 px-4 py-3.5 font-medium">Expense Category</th>
                <th scope="col" class="w-48 px-4 py-3.5 font-medium">Estimate (pp)</th>
                <th scope="col" class="w-44 px-4 py-3.5 font-medium">Lead Time</th>
                <th scope="col" class="px-4 py-3.5 font-medium">Planning Note</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--border-hairline)]">
              <tr
                v-for="(item, index) in itinerary.budgetItems"
                :key="item.category"
                class="align-top"
                :class="index === itinerary.budgetItems.length - 1 ? 'bg-[var(--bg-muted)] font-semibold' : 'bg-[var(--bg-surface)]'"
              >
                <th
                  scope="row"
                  class="px-4 py-3.5 font-semibold text-[var(--ink-primary)]"
                  :class="index === itinerary.budgetItems.length - 1 ? 'bg-[var(--bg-muted)]' : 'bg-[var(--bg-surface)]'"
                >
                  {{ item.category }}
                </th>
                <td
                  class="px-4 py-3.5 font-semibold"
                  :class="index === itinerary.budgetItems.length - 1 ? 'text-[var(--accent-seal)]' : 'text-[var(--ink-primary)]'"
                >
                  {{ item.estimate }}
                </td>
                <td class="px-4 py-3.5 text-[var(--accent-pine)]">{{ item.leadTime }}</td>
                <td class="px-4 py-3.5 text-xs leading-relaxed text-[var(--ink-secondary)]">{{ item.note }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- Visible Official Verification Disclaimer -->
      <aside
        id="official-verification"
        role="note"
        aria-label="Official transit, rail, and ticketing verification notice"
        class="exhibition-card scroll-mt-8 border-l-2 border-l-[var(--accent-pine)] bg-[var(--bg-surface)] p-6"
      >
        <div class="space-y-2.5">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            07 · OFFICIAL VERIFICATION DISCLAIMER
          </p>
          <h2 class="font-serif text-lg font-normal text-[var(--ink-primary)]">
            {{ itinerary.disclaimer.title }}
          </h2>
          <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
            {{ itinerary.disclaimer.body }}
          </p>
          <div class="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs">
            <div class="flex flex-wrap items-center gap-3 font-mono text-[11px]">
              <a
                href="https://en.nia.gov.cn/n147418/n147463/c183412/content.html"
                target="_blank"
                rel="noopener noreferrer"
                class="editorial-link text-[var(--accent-pine)] uppercase"
              >
                NIA 240h Policy ↗
              </a>
              <span aria-hidden="true" class="text-[var(--border-strong)]">·</span>
              <a
                href="https://www.12306.cn/en/"
                target="_blank"
                rel="noopener noreferrer"
                class="editorial-link text-[var(--accent-pine)] uppercase"
              >
                China Railway 12306 ↗
              </a>
              <span aria-hidden="true" class="text-[var(--border-strong)]">·</span>
              <NuxtLink to="/contact/" class="editorial-link text-[var(--ink-secondary)] uppercase hover:text-[var(--ink-primary)]">
                Report Outdated Info →
              </NuxtLink>
            </div>
            <NuxtLink
              v-if="is240hCompatible"
              to="/tools/240-hour-visa-free-checker/"
              class="editorial-link font-semibold text-[var(--accent-seal)]"
            >
              Check Exact 240-Hour Departure Clock →
            </NuxtLink>
            <NuxtLink
              v-else
              to="/itineraries/10-day-classic-china/"
              class="editorial-link font-semibold text-[var(--accent-seal)]"
            >
              Need 240-Hour Transit? See 10-Day Route →
            </NuxtLink>
          </div>
        </div>
      </aside>

      <!-- Crawlable Native <details> FAQ Section -->
      <section id="route-faq" aria-labelledby="faq-heading" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-1.5">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            08 · ROUTE PLANNING Q&amp;A
          </p>
          <h2 id="faq-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            {{ itinerary.shortTitle }} FAQ
          </h2>
        </div>

        <div class="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          <details
            v-for="(item, index) in itinerary.faqs"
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
          <p class="editorial-eyebrow text-[var(--ink-secondary)]">INTERACTIVE COMPANIONS</p>
          <NuxtLink to="/exhibits/china-rail-corridor/" class="editorial-link block font-serif text-base font-normal text-[var(--accent-seal)]">
            2,120 km Rail Elevation Profile →
          </NuxtLink>
          <NuxtLink to="/exhibits/china-climate-calendar/" class="editorial-link block font-serif text-base font-normal text-[var(--ink-primary)]">
            12-Month Climate &amp; Crowd Planner →
          </NuxtLink>
          <NuxtLink to="/tools/240-hour-visa-free-checker/" class="editorial-link block font-serif text-base font-normal text-[var(--ink-primary)]">
            240-Hour Visa-Free Calculator →
          </NuxtLink>
        </div>
      </template>
    </EditorialArticleShell>

    <!-- Related Links Grid -->
    <RelatedLinksGrid
      :links="itinerary.relatedLinks"
      heading="Explore Every Landmark, Stay &amp; Tool Along This Route"
      eyebrow="COMPLETE PLANNING KIT"
    />
  </article>
</template>
