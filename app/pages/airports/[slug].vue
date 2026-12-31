<script setup lang="ts">
import { computed, ref } from 'vue'
import type { ArticleSidebarMeta, ArticleTocItem } from '~/components/EditorialArticleShell.vue'
import { resolveCityHotelAffiliate } from '~/data/affiliates'
import { trackEditorialEvent } from '~/utils/analytics'
import {
  AIRPORTS_INDEX_PATH,
  getAirportSummaryBySlug,
  toAirportTripStackItem,
} from '~/utils/content/airport-summaries'
import {
  getAirportGuideBySlug,
  getRelatedAirportGuides,
} from '~/utils/content/airports'
import type { BilingualCardItem } from '~/utils/content/taxi-cards'
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildFaqPageSchema,
  buildWebPageSchema,
} from '~/utils/seo'
import { VISA_RULES } from '~/utils/visa-calculator'

const route = useRoute()
const slug = String(route.params.slug || '').trim().toLowerCase()
const airport = getAirportGuideBySlug(slug)
const summary = getAirportSummaryBySlug(slug)

if (!airport || !summary) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Airport transfer guide not found',
  })
}

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const siteName = config.public.siteName

const path = summary.path
const title = airport.seoTitle
const description = airport.seoDescription

usePageSeo({
  title,
  description,
  path,
  ogType: 'article',
  ogImage: airport.photo.src,
  ogImageAlt: airport.photo.alt,
  jsonLd: [
    buildWebPageSchema({
      siteUrl,
      siteName,
      path,
      title,
      description,
    }),
    buildArticleSchema({
      siteUrl,
      siteName,
      path,
      headline: title,
      description,
      imagePath: airport.photo.src,
      datePublished: airport.verifiedDate,
      dateModified: airport.verifiedDate,
      section: `${airport.regionGroup} · Arrival Airports`,
    }),
    buildFaqPageSchema([...airport.faqs]),
    buildBreadcrumbSchema(siteUrl, [
      { name: 'Home', path: '/' },
      { name: 'Arrival Airports', path: AIRPORTS_INDEX_PATH },
      { name: airport.shortName, path },
    ]),
  ],
})

const activeModalCard = ref<BilingualCardItem | null>(null)
const selectedCardIndex = ref<number>(0)
const activeDriverCard = computed(
  () => airport.driverCards[selectedCardIndex.value] || airport.driverCards[0]!,
)
const hotelAffiliate = computed(() => resolveCityHotelAffiliate(airport.code))
const tripStackItem = toAirportTripStackItem(summary)
const siblingAirport = airport.siblingAirportSlug ? getAirportGuideBySlug(airport.siblingAirportSlug) : null
const relatedAirports = getRelatedAirportGuides(airport.slug)

const toc: ArticleTocItem[] = [
  { id: 'daytime-transfers', label: 'Daytime Rail, Bus & Taxi Options' },
  { id: 'late-night-transfers', label: 'After-Midnight Arrival Plan' },
  { id: 'driver-cards', label: 'Chinese Taxi & HSR Cards' },
  { id: 'terminals-essentials', label: 'Terminals, Wi-Fi, ATM & Luggage' },
  { id: 'visa-immigration', label: '240-Hour Transit & Immigration' },
  { id: 'airport-faq', label: `${airport.code} Arrival FAQ` },
]

const sidebarMeta: ArticleSidebarMeta[] = [
  { label: 'IATA CODE', value: `${airport.code} · ${airport.city}` },
  { label: 'DISTANCE', value: summary.distanceKm },
  { label: 'RAIL CUTOFF', value: summary.railCutoff },
  { label: '240H PORT', value: 'NIA Approved' },
]

const relatedLinks = [
  ...relatedAirports.slice(0, 2).map(item => ({
    title: `${item.shortName} Transfer Guide`,
    category: `${item.regionGroup} · ${item.code}`,
    description: item.tagline,
    to: `/airports/${item.slug}/`,
    meta: item.province,
  })),
  {
    title: airport.stayGuideLabel,
    category: `${airport.city} Planning`,
    description: `Choose the best metro-connected neighborhood in ${airport.city} after clearing arrivals at ${airport.code}.`,
    to: airport.stayGuidePath,
    meta: 'Neighborhoods & Rail',
  },
  {
    title: 'I’ve Just Landed — Interactive First 24h Hub',
    category: 'Arrival Survival',
    description: 'First 60 minutes checklist, airport Wi-Fi kiosks, Alipay Metro QR steps, and 110 / 120 / 12367 hotlines.',
    to: '/first-day/',
    meta: 'All Entry Ports',
  },
]
</script>

<template>
  <article class="space-y-14 lg:space-y-16">
    <!-- Breadcrumb & Compact Action-First Airport Masthead -->
    <header class="space-y-6 border-b border-[var(--border-hairline)] pb-10">
      <nav aria-label="Breadcrumb" class="editorial-eyebrow flex flex-wrap items-center gap-2 text-[var(--ink-secondary)]">
        <NuxtLink to="/" class="transition-colors hover:text-[var(--ink-primary)]">
          Home
        </NuxtLink>
        <span aria-hidden="true">/</span>
        <NuxtLink :to="AIRPORTS_INDEX_PATH" class="transition-colors hover:text-[var(--ink-primary)]">
          Arrival Airports
        </NuxtLink>
        <span aria-hidden="true">/</span>
        <span class="text-[var(--accent-seal)]">{{ airport.shortName }}</span>
      </nav>

      <div class="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div class="max-w-3xl space-y-3.5">
          <div class="flex flex-wrap items-center gap-2.5">
            <p class="editorial-eyebrow text-[var(--accent-seal)]">
              {{ airport.code }} · {{ airport.regionGroup.toUpperCase() }} · {{ airport.province.toUpperCase() }} · {{ airport.coordinates }}
            </p>
            <span class="border border-[var(--accent-pine)] bg-[var(--accent-pine-soft)] px-2 py-0.5 font-mono text-[10px] tracking-[0.1em] text-[var(--accent-pine)] uppercase">
              240h Transit Approved Port
            </span>
          </div>

          <h1 class="font-serif text-3xl font-normal tracking-[-0.025em] text-[var(--ink-primary)] sm:text-5xl">
            {{ airport.name }} ({{ airport.code }}) Transfer Guide
            <span class="mt-1 block font-sans text-xl font-normal text-[var(--ink-secondary)] sm:text-2xl">
              {{ airport.chineseName }}
            </span>
          </h1>

          <p class="editorial-prose text-[var(--ink-secondary)]">
            {{ airport.intro }}
          </p>

          <!-- Fast Jump Actions for Arriving Travelers -->
          <div class="flex flex-wrap items-center gap-2.5 pt-1">
            <a
              href="#daytime-transfers"
              class="inline-flex items-center border border-[var(--accent-seal)] bg-[var(--accent-seal)] px-4 py-2 font-mono text-xs tracking-[0.1em] text-[var(--bg-surface)] uppercase transition-colors hover:bg-[var(--accent-seal-hover)]"
            >
              Daytime Trains &amp; Taxis ↓
            </a>
            <a
              href="#late-night-transfers"
              class="inline-flex items-center border border-[var(--ink-primary)] bg-[var(--ink-primary)] px-4 py-2 font-mono text-xs tracking-[0.1em] text-[var(--bg-surface)] uppercase transition-colors hover:border-[var(--accent-pine)] hover:bg-[var(--accent-pine)]"
            >
              Landing After Midnight? ↓
            </a>
            <button
              type="button"
              class="cursor-pointer border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 font-mono text-xs tracking-[0.1em] text-[var(--ink-primary)] uppercase transition-colors hover:border-[var(--accent-seal)] hover:text-[var(--accent-seal)]"
              @click="activeModalCard = activeDriverCard"
            >
              Show Chinese Taxi Card →
            </button>
          </div>
        </div>

        <div class="shrink-0 lg:pt-6">
          <TripStackButton :item="tripStackItem" />
        </div>
      </div>

      <!-- Quick At-a-Glance Summary Strip -->
      <dl class="grid grid-cols-2 gap-4 border-t border-[var(--border-hairline)] pt-5 sm:grid-cols-4">
        <div>
          <dt class="editorial-eyebrow text-[var(--accent-pine)]">DISTANCE</dt>
          <dd class="mt-1 text-xs font-medium text-[var(--ink-primary)]">{{ airport.distanceFromCenter }}</dd>
        </div>
        <div>
          <dt class="editorial-eyebrow text-[var(--accent-pine)]">FASTEST RAIL</dt>
          <dd class="mt-1 text-xs font-medium text-[var(--ink-primary)]">{{ summary.fastestRailShort }} ({{ summary.railFareShort }})</dd>
        </div>
        <div>
          <dt class="editorial-eyebrow text-[var(--accent-pine)]">RAIL CUTOFF</dt>
          <dd class="mt-1 font-mono text-xs text-[var(--accent-seal)]">{{ summary.railCutoff }} (UTC+8)</dd>
        </div>
        <div>
          <dt class="editorial-eyebrow text-[var(--accent-pine)]">METERED TAXI</dt>
          <dd class="mt-1 font-mono text-xs text-[var(--ink-primary)]">{{ summary.taxiRange }}</dd>
        </div>
      </dl>
    </header>

    <!-- 720px Static Editorial Body + 300px Sticky TOC -->
    <EditorialArticleShell :toc="toc" :meta-items="sidebarMeta">
      <!-- 01. Daytime Transfer Matrix (Raw SSR Table) -->
      <section id="daytime-transfers" aria-labelledby="daytime-heading" class="scroll-mt-8 space-y-4">
        <div class="space-y-1.5">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            01 · DAYTIME ARRIVALS (06:00–22:00 UTC+8)
          </p>
          <h2 id="daytime-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            How to Get from {{ airport.shortName }} to Downtown {{ airport.city }}
          </h2>
        </div>

        <div class="exhibition-card overflow-x-auto">
          <table class="w-full min-w-[540px] border-collapse text-left text-xs">
            <thead>
              <tr class="border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] font-mono text-[10px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
                <th scope="col" class="px-4 py-3 font-medium">Transport Option</th>
                <th scope="col" class="px-3 py-3 font-medium">Status</th>
                <th scope="col" class="px-3 py-3 font-medium">Est. Fare</th>
                <th scope="col" class="px-3 py-3 font-medium">Est. Time</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--border-hairline)]">
              <tr v-for="opt in airport.daytimeOptions" :key="`day-${opt.mode}`" class="bg-[var(--bg-surface)] align-top">
                <th scope="row" class="px-4 py-3.5 font-semibold text-[var(--ink-primary)]">
                  <span class="block text-sm">{{ opt.mode }}</span>
                  <span class="mt-1 block text-xs leading-relaxed font-normal text-[var(--ink-secondary)]">{{ opt.note }}</span>
                </th>
                <td class="px-3 py-3.5 whitespace-nowrap">
                  <span class="inline-block border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2 py-0.5 font-mono text-[10px] tracking-[0.06em] text-[var(--ink-primary)] uppercase">
                    {{ opt.status }}
                  </span>
                </td>
                <td class="px-3 py-3.5 font-mono text-xs whitespace-nowrap text-[var(--ink-primary)]">
                  {{ opt.fare }}
                </td>
                <td class="px-3 py-3.5 font-mono text-xs whitespace-nowrap text-[var(--ink-secondary)]">
                  {{ opt.duration }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- 02. After-Midnight / Late-Night Transfer Matrix (Raw SSR Table) -->
      <section id="late-night-transfers" aria-labelledby="late-night-heading" class="scroll-mt-8 space-y-4 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-1.5">
          <p class="editorial-eyebrow text-[var(--accent-seal)]">
            02 · LATE-NIGHT &amp; AFTER-MIDNIGHT ARRIVALS (22:30–05:30 UTC+8)
          </p>
          <h2 id="late-night-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            Landing at {{ airport.code }} After the Last Train?
          </h2>
          <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
            Rail cutoff: <strong class="font-semibold text-[var(--ink-primary)]">{{ airport.railCutoff }}</strong>.
            Never follow unsolicited drivers inside arrivals halls—use official night buses, metered taxi queues, or
            Alipay DiDi E-Hailing pickup bays below.
          </p>
        </div>

        <div class="exhibition-card overflow-x-auto">
          <table class="w-full min-w-[540px] border-collapse text-left text-xs">
            <thead>
              <tr class="border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] font-mono text-[10px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
                <th scope="col" class="px-4 py-3 font-medium">Overnight Option</th>
                <th scope="col" class="px-3 py-3 font-medium">Status</th>
                <th scope="col" class="px-3 py-3 font-medium">Est. Fare</th>
                <th scope="col" class="px-3 py-3 font-medium">Timing / Cutoff</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--border-hairline)]">
              <tr v-for="opt in airport.lateNightOptions" :key="`night-${opt.mode}`" class="bg-[var(--bg-surface)] align-top">
                <th scope="row" class="px-4 py-3.5 font-semibold text-[var(--ink-primary)]">
                  <span class="block text-sm">{{ opt.mode }}</span>
                  <span class="mt-1 block text-xs leading-relaxed font-normal text-[var(--ink-secondary)]">{{ opt.note }}</span>
                </th>
                <td class="px-3 py-3.5 whitespace-nowrap">
                  <span
                    class="inline-block border px-2 py-0.5 font-mono text-[10px] tracking-[0.06em] uppercase"
                    :class="
                      opt.status === 'Closed'
                        ? 'border-[var(--accent-seal)]/50 bg-[var(--accent-seal-soft)] text-[var(--accent-seal)]'
                        : opt.status === 'Night Service'
                          ? 'border-[var(--accent-pine)]/60 bg-[var(--accent-pine-soft)] text-[var(--accent-pine)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]'
                    "
                  >
                    {{ opt.status }}
                  </span>
                </td>
                <td class="px-3 py-3.5 font-mono text-xs whitespace-nowrap text-[var(--ink-primary)]">
                  {{ opt.fare }}
                </td>
                <td class="px-3 py-3.5 font-mono text-xs whitespace-nowrap text-[var(--ink-secondary)]">
                  {{ opt.duration }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Official Source & Verification Footer -->
        <div class="flex flex-wrap items-center justify-between gap-2 border border-[var(--border-hairline)] bg-[var(--bg-muted)] px-4 py-3 font-mono text-[11px] text-[var(--ink-secondary)]">
          <span>
            OFFICIAL SOURCE:
            <a
              :href="airport.officialSourceUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="editorial-link text-[var(--accent-pine)]"
              @click="trackEditorialEvent('official_source_click', { authority: airport.code.toLowerCase(), page_slug: airport.slug })"
            >
              {{ airport.officialSourceLabel }} ↗
            </a>
            · VERIFIED {{ airport.verifiedDate }}
          </span>
          <NuxtLink to="/contact/" class="editorial-link text-[var(--ink-primary)]">
            Report outdated schedule →
          </NuxtLink>
        </div>
      </section>

      <!-- 03. Single-Destination Chinese Driver Cards -->
      <section id="driver-cards" aria-labelledby="driver-cards-heading" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
        <div class="flex flex-wrap items-baseline justify-between gap-3">
          <div class="space-y-1.5">
            <p class="editorial-eyebrow text-[var(--accent-seal)]">
              03 · ONE DESTINATION PER CARD · SHOW TO DRIVER
            </p>
            <h2 id="driver-cards-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
              {{ airport.code }} Chinese Taxi &amp; Railway Station Cards
            </h2>
          </div>
          <NuxtLink to="/tools/chinese-phrase-cards/" class="editorial-link text-xs font-semibold text-[var(--accent-pine)]">
            Add Your Exact Hotel Address (PNG) →
          </NuxtLink>
        </div>

        <div class="grid gap-4 sm:grid-cols-2">
          <div
            v-for="card in airport.driverCards"
            :key="card.id"
            class="exhibition-card flex flex-col justify-between gap-4 p-5"
          >
            <div class="space-y-2.5">
              <div class="flex items-center justify-between gap-2">
                <span class="editorial-eyebrow border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2 py-0.5 text-[var(--accent-seal)]">
                  {{ card.badge }}
                </span>
                <span class="font-mono text-[10px] tracking-[0.1em] text-[var(--ink-secondary)] uppercase">
                  TAP TO ENLARGE
                </span>
              </div>

              <h3 class="font-serif text-lg font-normal text-[var(--ink-primary)]">
                {{ card.englishTitle }}
              </h3>

              <div class="space-y-1 border-y border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-3">
                <p class="font-sans text-lg font-semibold text-[var(--ink-primary)]">
                  {{ card.chineseMain }}
                </p>
                <p class="font-mono text-[11px] text-[var(--accent-pine)]">
                  {{ card.pinyin }}
                </p>
                <p class="pt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {{ card.chinesePhrase }}
                </p>
              </div>

              <p v-if="card.caution" class="text-xs leading-relaxed text-[var(--accent-seal)]">
                <strong class="font-semibold">Note:</strong> {{ card.caution }}
              </p>
            </div>

            <button
              type="button"
              class="w-full cursor-pointer border border-[var(--ink-primary)] bg-[var(--ink-primary)] px-4 py-2 font-mono text-xs tracking-[0.1em] text-[var(--bg-surface)] uppercase transition-colors hover:border-[var(--accent-seal)] hover:bg-[var(--accent-seal)]"
              @click="activeModalCard = card"
            >
              Open Full-Screen Card →
            </button>
          </div>
        </div>
      </section>

      <!-- Editorial Visual Plate -->
      <section aria-label="Destination editorial photograph" class="border-t border-[var(--border-hairline)] pt-12">
        <EditorialPhotoFigure
          :media="{
            src: airport.photo.src,
            width: airport.photo.width,
            height: airport.photo.height,
            alt: airport.photo.alt,
            caption: airport.photo.caption,
            badge: `${airport.code} · ${airport.city}`,
            credit: airport.photo.credit,
            license: airport.photo.license,
            sourceUrl: airport.photo.sourceUrl,
          }"
        />
      </section>

      <!-- 04. Terminals, Alipay Metro QR, Wi-Fi, ATMs & Luggage -->
      <section id="terminals-essentials" aria-labelledby="terminals-heading" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-1.5">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            04 · TERMINAL LAYOUT &amp; ARRIVAL ESSENTIALS
          </p>
          <h2 id="terminals-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            Terminals, Alipay Metro QR, Wi-Fi &amp; Luggage at {{ airport.code }}
          </h2>
        </div>

        <dl class="grid gap-4 sm:grid-cols-2">
          <div class="exhibition-card space-y-2 p-5">
            <dt class="editorial-eyebrow text-[var(--accent-seal)]">TERMINALS &amp; LAYOUT</dt>
            <dd class="text-sm leading-relaxed text-[var(--ink-secondary)]">
              {{ airport.terminalsSummary }}
            </dd>
          </div>
          <div class="exhibition-card space-y-2 p-5">
            <dt class="editorial-eyebrow text-[var(--accent-pine)]">ALIPAY &amp; METRO QR</dt>
            <dd class="text-sm leading-relaxed text-[var(--ink-secondary)]">
              {{ airport.metroQrNote }}
            </dd>
          </div>
          <div class="exhibition-card space-y-2 p-5">
            <dt class="editorial-eyebrow text-[var(--accent-pine)]">WI-FI KIOSKS, ESIM &amp; ATMS</dt>
            <dd class="text-sm leading-relaxed text-[var(--ink-secondary)]">
              {{ airport.wifiAndMoneyNote }}
            </dd>
          </div>
          <div class="exhibition-card space-y-2 p-5">
            <dt class="editorial-eyebrow text-[var(--accent-pine)]">LEFT-LUGGAGE STORAGE</dt>
            <dd class="text-sm leading-relaxed text-[var(--ink-secondary)]">
              {{ airport.luggageNote }}
            </dd>
          </div>
        </dl>

        <!-- Sibling / Companion Airport Comparison Callout -->
        <div
          v-if="siblingAirport && airport.siblingComparisonNote"
          class="exhibition-card flex flex-col justify-between gap-4 border-l-2 border-l-[var(--accent-seal)] bg-[var(--bg-muted)] p-5 sm:flex-row sm:items-center"
        >
          <div class="space-y-1">
            <p class="editorial-eyebrow text-[var(--accent-seal)]">
              COMPARING REGIONAL AIRPORTS · {{ airport.code }} VS. {{ siblingAirport.code }}
            </p>
            <p class="text-sm leading-relaxed text-[var(--ink-primary)]">
              {{ airport.siblingComparisonNote }}
            </p>
          </div>
          <NuxtLink
            :to="`/airports/${siblingAirport.slug}/`"
            class="shrink-0 border border-[var(--ink-primary)] bg-[var(--bg-surface)] px-4 py-2 font-mono text-xs tracking-[0.08em] text-[var(--ink-primary)] uppercase transition-colors hover:border-[var(--accent-seal)] hover:text-[var(--accent-seal)]"
          >
            Read {{ siblingAirport.code }} Guide →
          </NuxtLink>
        </div>
      </section>

      <!-- 05. 240-Hour Visa-Free Transit & Immigration -->
      <section id="visa-immigration" aria-labelledby="visa-heading" class="scroll-mt-8 space-y-4 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-1.5">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            05 · ENTRY &amp; IMMIGRATION
          </p>
          <h2 id="visa-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            240-Hour Visa-Free Transit &amp; Immigration at {{ airport.shortName }}
          </h2>
        </div>

        <div class="exhibition-card space-y-4 p-5 sm:p-6">
          <p class="text-sm leading-relaxed text-[var(--ink-primary)]">
            {{ airport.visa240hArea }}
          </p>
          <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
            {{ airport.immigrationNote }}
          </p>
          <p class="border-t border-[var(--border-hairline)] pt-3 text-xs leading-relaxed text-[var(--ink-secondary)]">
            Always verify passport eligibility, approved exit ports, and current stay boundaries directly against
            official National Immigration Administration (NIA) announcements before booking flights.
          </p>
          <div class="flex flex-wrap items-center gap-4 pt-1 text-xs">
            <NuxtLink to="/tools/240-hour-visa-free-checker/" class="editorial-link font-semibold text-[var(--accent-seal)]">
              Check {{ airport.code }} in 240h Transit Calculator →
            </NuxtLink>
            <a
              :href="VISA_RULES.policy.authorityUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="editorial-link font-semibold text-[var(--accent-pine)]"
              @click="trackEditorialEvent('official_source_click', { authority: 'nia_240h', page_slug: airport.slug })"
            >
              Official NIA 240h Transit Policy ↗
            </a>
          </div>
        </div>
      </section>

      <!-- Contextual Arrival Decisions: eSIM + City-Matched Hotels -->
      <section aria-labelledby="airport-partners-heading" class="space-y-4 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-1">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            PRE-LANDING ESSENTIALS FOR {{ airport.city.toUpperCase() }}
          </p>
          <h2 id="airport-partners-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
            China Mobile Data &amp; {{ airport.city }} First-Night Hotels
          </h2>
        </div>

        <div class="grid gap-5 md:grid-cols-2">
          <AffiliateCard placement-id="visa-step1-airalo-esim" :page-slug="`airport-${airport.slug}`" compact />
          <AffiliateCard
            placement-id="visa-step3-trip-hotels"
            :page-slug="`airport-${airport.slug}`"
            compact
            :path-override="hotelAffiliate.hotelPath"
            :query-override="hotelAffiliate.hotelQuery"
            :title-override="hotelAffiliate.title"
            :description-override="hotelAffiliate.description"
            :cta-label-override="hotelAffiliate.ctaLabel"
            :badge-override="hotelAffiliate.badge"
          />
        </div>
      </section>

      <!-- 06. Native <details> FAQ -->
      <section id="airport-faq" aria-labelledby="airport-faq-heading" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-1.5">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            06 · FREQUENTLY ASKED QUESTIONS
          </p>
          <h2 id="airport-faq-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            {{ airport.shortName }} Arrival &amp; Transfer Questions
          </h2>
        </div>

        <div class="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          <details
            v-for="(item, index) in airport.faqs"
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

    <RelatedLinksGrid
      :links="relatedLinks"
      heading="Explore Nearby Airports & City Guides"
      eyebrow="CONNECTED PORTS & STAYS"
    />

    <BilingualCardModal :card="activeModalCard" @close="activeModalCard = null" />
  </article>
</template>
