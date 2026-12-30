<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { ArticleSidebarMeta, ArticleTocItem } from '~/components/EditorialArticleShell.vue'
import { BUDGET_CITY_AFFILIATE_MAP } from '~/data/affiliates'
import { getEditorialPlate } from '~/utils/content/plates'
import { getExhibitTripStackItem } from '~/utils/content/exhibit-stack'
import type { TripStackItem } from '~/utils/trip-stack'
import {
  BUDGET_BENCHMARK_ROWS,
  BUDGET_EXHIBIT_ESSAY,
  BUDGET_EXHIBIT_FAQS,
  DEFAULT_BUDGET_CITIES,
  type BudgetCityId,
} from '~/utils/exhibits/china-trip-budget'
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildFaqPageSchema,
  buildWebPageSchema,
} from '~/utils/seo'

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const siteName = config.public.siteName

const path = '/exhibits/china-trip-budget-estimator/'
const liveBudgetItem = ref<TripStackItem>(getExhibitTripStackItem(path))
const selectedCities = ref<BudgetCityId[]>([...DEFAULT_BUDGET_CITIES])
const activeHotelCityId = ref<BudgetCityId>(DEFAULT_BUDGET_CITIES[0]!)

watch(
  selectedCities,
  (cities) => {
    if (cities.length > 0 && !cities.includes(activeHotelCityId.value)) {
      activeHotelCityId.value = cities[0]!
    }
  },
  { immediate: true },
)

const activeHotelCity = computed(() => BUDGET_CITY_AFFILIATE_MAP[activeHotelCityId.value] || BUDGET_CITY_AFFILIATE_MAP.beijing)

const railLegTargets = computed<{ query: Record<string, string>; title: string; ctaLabel: string }>(() => {
  const first = BUDGET_CITY_AFFILIATE_MAP[selectedCities.value[0] || 'beijing']
  const second = selectedCities.value[1] ? BUDGET_CITY_AFFILIATE_MAP[selectedCities.value[1]] : null
  if (second && second.id !== first.id) {
    const query: Record<string, string> = { departure: first.railSlug, arrival: second.railSlug }
    return {
      query,
      title: `Check Live ${first.name} → ${second.name} High-Speed Rail Fares`,
      ctaLabel: `Check ${first.name}–${second.name} Trains`,
    }
  }
  const emptyQuery: Record<string, string> = {}
  return {
    query: emptyQuery,
    title: `Check Live High-Speed Rail Fares for ${first.name}`,
    ctaLabel: 'Check Live Rail Fares',
  }
})

const title = 'China Trip Cost & High-Speed Rail Budget Calculator'
const description =
  'Estimate daily China travel costs in CNY and USD across mid-range, boutique, and luxury tiers—comparing bullet train classes, room sharing, and museum fees.'
const plate = getEditorialPlate('china-macro')

const tocItems: ArticleTocItem[] = [
  ...BUDGET_EXHIBIT_ESSAY.map(section => ({
    id: section.id,
    label: section.heading,
  })),
  { id: 'tier-benchmarks', label: 'Daily Cost Benchmark Table' },
  { id: 'pricing-verification', label: 'FX & Official Pricing Notice' },
  { id: 'budget-faq', label: 'China Budget FAQ' },
]

const sidebarMeta: ArticleSidebarMeta[] = [
  { label: 'CURRENCIES', value: 'CNY (¥) + USD ($)' },
  { label: 'HUBS', value: '6 Rail Cities' },
  { label: 'CLASSES', value: '2nd · 1st · Business' },
  { label: 'TIPPING', value: '0% Standard Norm' },
]

const relatedLinks = [
  {
    title: 'Alipay & WeChat Pay Setup Guide',
    category: 'Payments Field Guide',
    description: 'Step-by-step foreign Visa/Mastercard linking, passport verification, and avoiding the 200 RMB fee tier.',
    to: '/guides/alipay-wechat-pay-setup/',
    meta: 'Zero-Cash Readiness',
  },
  {
    title: 'China High-Speed Rail Booking Guide',
    category: 'Transport Dossier',
    description: '15-day release clocks, passport e-ticket gates, and choosing between 2nd, 1st, and Business Class.',
    to: '/guides/china-high-speed-rail/',
    meta: '350 km/h Network',
  },
  {
    title: '14-Day Grand China Rail Loop',
    category: 'Flagship Route',
    description: 'Five-city overland route uniting Beijing, Xi’an, Chengdu, Guilin, Shanghai, and Suzhou.',
    to: '/itineraries/14-day-grand-china/',
    meta: '14 Days · 5 Hubs',
  },
  {
    title: 'China 12-Month Climate & Crowd Matrix',
    category: 'Interactive Exhibit',
    description: 'Avoid Golden Week hotel price spikes by checking monthly weather and national holiday peaks.',
    to: '/exhibits/china-climate-calendar/',
    meta: '12 Months · 5 Cities',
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
    buildFaqPageSchema([...BUDGET_EXHIBIT_FAQS]),
    buildBreadcrumbSchema(siteUrl, [
      { name: 'Home', path: '/' },
      { name: 'Exhibits', path: '/exhibits/' },
      { name: 'China Budget & Rail Estimator', path },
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
        <span class="text-[var(--accent-seal)]">China Budget &amp; Rail Estimator</span>
      </nav>

      <div class="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div class="max-w-3xl space-y-4">
          <p class="editorial-eyebrow inline-flex flex-wrap items-center gap-2 text-[var(--accent-seal)]">
            <span class="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent-seal)]" aria-hidden="true" />
            <span>INTERACTIVE FEATURE · CNY / USD LEDGER · VERIFIED DEC 2026</span>
          </p>

          <h1 class="font-serif text-3xl font-normal tracking-[-0.025em] text-[var(--ink-primary)] sm:text-5xl">
            How Much Does a Trip to China Actually Cost?
          </h1>

          <p class="editorial-prose text-[var(--ink-secondary)]">
            Model your on-the-ground budget across six major rail hubs, three hotel tiers, and three Fuxing bullet-train
            cabins—factoring in solo room occupancy, zero-tipping dining norms, and national-park lift bundles.
          </p>
        </div>

        <div class="shrink-0 lg:pt-6">
          <TripStackButton :item="liveBudgetItem" />
        </div>
      </div>
    </header>

    <!-- Full-Width SVG Budget Ledger Exhibit -->
    <ChinaTripBudgetExhibit
      @update:trip-stack-item="liveBudgetItem = $event"
      @update:selected-cities="selectedCities = $event"
    />

    <!-- Decision-Point Partner Strip Directly Below Live Budget Result (Synced to Selected Cities) -->
    <section aria-labelledby="budget-rail-partner-heading" class="space-y-4">
      <div class="flex flex-wrap items-baseline justify-between gap-3">
        <div class="space-y-1">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            READY TO PRICE YOUR ACTUAL DATES?
          </p>
          <h2 id="budget-rail-partner-heading" class="font-serif text-xl font-normal text-[var(--ink-primary)] sm:text-2xl">
            Check Live Bullet-Train Fares &amp; {{ activeHotelCity.name }} Hotel Rates
          </h2>
        </div>
        <div class="flex flex-wrap items-center gap-1.5" role="group" aria-label="Choose city for live hotel rate lookup">
          <span class="mr-1 font-mono text-[10px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
            Hotel City:
          </span>
          <button
            v-for="cityId in selectedCities"
            :key="`partner-city-${cityId}`"
            type="button"
            class="cursor-pointer border px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] uppercase transition-colors"
            :class="
              activeHotelCityId === cityId
                ? 'border-[var(--accent-seal)] bg-[var(--accent-seal)] text-[var(--bg-surface)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--ink-primary)]'
            "
            @click="activeHotelCityId = cityId"
          >
            {{ BUDGET_CITY_AFFILIATE_MAP[cityId].name }}
          </button>
        </div>
      </div>

      <div class="grid gap-5 md:grid-cols-2">
        <AffiliateCard
          placement-id="budget-result-trains-trip"
          page-slug="china-trip-budget-estimator"
          :query-override="railLegTargets.query"
          :title-override="railLegTargets.title"
          :cta-label-override="railLegTargets.ctaLabel"
          compact
        />
        <AffiliateCard
          placement-id="budget-result-hotels-trip"
          page-slug="china-trip-budget-estimator"
          :path-override="activeHotelCity.hotelPath"
          :query-override="activeHotelCity.hotelQuery || {}"
          :badge-override="`Decision Step · ${activeHotelCity.name} Stays`"
          :title-override="`Compare Verified Foreign-Friendly Hotels in ${activeHotelCity.name}`"
          :description-override="`Benchmark actual nightly rates in ${activeHotelCity.name} (${activeHotelCity.stayAreaSummary}) against your modeled daily budget.`"
          :cta-label-override="`Check ${activeHotelCity.name} Hotel Rates`"
          compact
        />
      </div>

      <p class="text-xs text-[var(--ink-secondary)]">
        Need neighborhood advice before booking {{ activeHotelCity.name }}?
        <NuxtLink :to="activeHotelCity.stayGuidePath" class="editorial-link font-semibold text-[var(--accent-pine)]">
          Read our {{ activeHotelCity.name }} Where to Stay Guide →
        </NuxtLink>
      </p>
    </section>

    <!-- 720px Static Editorial Context (650+ Words) + 300px Sticky Sidebar -->
    <EditorialArticleShell :toc="tocItems" :meta-items="sidebarMeta">
      <section
        v-for="(section, index) in BUDGET_EXHIBIT_ESSAY"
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

      <!-- Daily Cost Benchmark Comparison Table (SSR) -->
      <section id="tier-benchmarks" aria-labelledby="benchmarks-heading" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-2">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            05 · REFERENCE MATRIX
          </p>
          <h2 id="benchmarks-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            Per-Person Daily Cost Benchmarks (Shoulder Season)
          </h2>
        </div>

        <p class="editorial-eyebrow text-[var(--ink-secondary)] md:hidden">
          Swipe table horizontally →
        </p>

        <div class="exhibition-card overflow-x-auto">
          <table class="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr class="border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] font-mono text-[11px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
                <th scope="col" class="px-4 py-3.5 font-medium">Travel Style</th>
                <th scope="col" class="px-4 py-3.5 font-medium">Room / Night</th>
                <th scope="col" class="px-4 py-3.5 font-medium">Daily Dining</th>
                <th scope="col" class="px-4 py-3.5 font-medium">Rail Tier</th>
                <th scope="col" class="px-4 py-3.5 font-medium">Solo / Day</th>
                <th scope="col" class="px-4 py-3.5 font-medium">Couple / Person</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--border-hairline)]">
              <tr
                v-for="row in BUDGET_BENCHMARK_ROWS"
                :key="row.tier"
                class="bg-[var(--bg-surface)]"
              >
                <th scope="row" class="bg-[var(--bg-surface)] px-4 py-3.5 font-semibold text-[var(--ink-primary)]">
                  {{ row.tier }}
                </th>
                <td class="px-4 py-3.5 font-mono text-xs text-[var(--ink-primary)]">
                  {{ row.hotelPerNight }}
                </td>
                <td class="px-4 py-3.5 font-mono text-xs text-[var(--ink-secondary)]">
                  {{ row.dailyMeals }}
                </td>
                <td class="px-4 py-3.5 text-xs text-[var(--ink-secondary)]">
                  {{ row.railStrategy }}
                </td>
                <td class="px-4 py-3.5 font-mono text-xs font-semibold text-[var(--accent-seal)]">
                  {{ row.soloDailyUsd }}
                </td>
                <td class="px-4 py-3.5 font-mono text-xs font-semibold text-[var(--accent-pine)]">
                  {{ row.coupleDailyPerPersonUsd }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- Official Verification Disclaimer -->
      <aside
        id="pricing-verification"
        role="note"
        aria-label="Official fare and exchange rate verification notice"
        class="exhibition-card scroll-mt-8 border-l-2 border-l-[var(--accent-pine)] bg-[var(--bg-surface)] p-6"
      >
        <div class="space-y-2">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            06 · OFFICIAL VERIFICATION NOTICE
          </p>
          <h2 class="font-serif text-lg font-normal text-[var(--ink-primary)]">
            Verify Live 12306 Rail Fares, Park Fees &amp; Card FX Spreads
          </h2>
          <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
            All CNY and USD figures in this exhibit are planning estimates benchmarked to shoulder-season 2026 tariffs
            at 7.2 CNY per USD. Always verify exact bullet-train seat fares on the official China Railway 12306 portal,
            check current park admission notices before departure, and confirm your bank’s foreign-transaction policy.
          </p>
        </div>
      </aside>

      <!-- Native <details> FAQ -->
      <section id="budget-faq" aria-labelledby="budget-faq-heading" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-1.5">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            07 · FREQUENTLY ASKED QUESTIONS
          </p>
          <h2 id="budget-faq-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            China Travel Budget &amp; Payment Questions
          </h2>
        </div>

        <div class="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          <details
            v-for="(item, index) in BUDGET_EXHIBIT_FAQS"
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
            RELATED TOOLS
          </p>
          <NuxtLink
            to="/guides/alipay-wechat-pay-setup/"
            class="editorial-link block font-serif text-base font-normal text-[var(--accent-seal)]"
          >
            Alipay &amp; WeChat Pay Guide →
          </NuxtLink>
          <NuxtLink
            to="/exhibits/china-rail-corridor/"
            class="editorial-link block font-serif text-base font-normal text-[var(--ink-primary)]"
          >
            High-Speed Rail Elevation Profile →
          </NuxtLink>
        </div>
      </template>
    </EditorialArticleShell>

    <!-- Related Links -->
    <RelatedLinksGrid
      :links="relatedLinks"
      heading="Plan Your Corridor & Daily Spending"
      eyebrow="CONNECTED DOSSIERS"
    />
  </article>
</template>
