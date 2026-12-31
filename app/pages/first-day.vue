<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { ArticleSidebarMeta, ArticleTocItem } from '~/components/EditorialArticleShell.vue'
import { resolveCityHotelAffiliate } from '~/data/affiliates'
import { trackEditorialEvent } from '~/utils/analytics'
import {
  CHINA_EMERGENCY_NUMBERS,
  FIRST_60_MINUTES_STEPS,
  FIRST_DAY_AIRPORT_HUBS,
  FIRST_DAY_FAQS,
  type ArrivalAirportId,
  type ArrivalTimeMode,
} from '~/utils/content/first-day-arrival'
import { getExhibitTripStackItem } from '~/utils/content/exhibit-stack'
import { getEditorialPhoto } from '~/utils/content/photos'
import type { BilingualCardItem } from '~/utils/content/taxi-cards'
import {
  buildBreadcrumbSchema,
  buildFaqPageSchema,
  buildWebPageSchema,
} from '~/utils/seo'

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const siteName = config.public.siteName

const path = '/first-day/'
const title = 'I’ve Just Landed in China — Airport Arrival & First 24h Guide'
const description =
  'Step-by-step China landing guide for Beijing PEK/PKX, Shanghai PVG, Guangzhou CAN, Chengdu TFU, Xi’an XIY & HK rail: metro QR, taxis, Wi-Fi & 12367 help.'

const airportPhoto = getEditorialPhoto('beijing-daxing-airport')

usePageSeo({
  title,
  description,
  path,
  ogType: 'article',
  ogImage: airportPhoto.src,
  ogImageAlt: airportPhoto.alt,
  jsonLd: [
    buildWebPageSchema({
      siteUrl,
      siteName,
      path,
      title,
      description,
    }),
    buildFaqPageSchema([...FIRST_DAY_FAQS]),
    buildBreadcrumbSchema(siteUrl, [
      { name: 'Home', path: '/' },
      { name: 'I’ve Just Landed', path },
    ]),
  ],
})

const route = useRoute()
const validIds = new Set<ArrivalAirportId>(FIRST_DAY_AIRPORT_HUBS.map(h => h.id))

function extractAirportId(raw: string | undefined | null): ArrivalAirportId | null {
  if (!raw) return null
  const clean = raw.replace(/^#/, '').trim().toLowerCase() as ArrivalAirportId
  return validIds.has(clean) ? clean : null
}

const selectedAirportId = ref<ArrivalAirportId>(
  extractAirportId(typeof route.query.airport === 'string' ? route.query.airport : route.hash) || 'pek',
)
const arrivalTimeMode = ref<ArrivalTimeMode>(
  route.query.time === 'late' || route.hash === '#late-night' ? 'late-night' : 'daytime',
)
const selectedCardIndex = ref<number>(0)
const activeModalCard = ref<BilingualCardItem | null>(null)
const tripStackItem = getExhibitTripStackItem(path)

const activeAirport = computed(
  () => FIRST_DAY_AIRPORT_HUBS.find(h => h.id === selectedAirportId.value) || FIRST_DAY_AIRPORT_HUBS[0]!,
)

const activeTransferOptions = computed(() =>
  arrivalTimeMode.value === 'late-night'
    ? activeAirport.value.lateNightOptions
    : activeAirport.value.daytimeOptions,
)

const activeDriverCard = computed(
  () => activeAirport.value.driverCards[selectedCardIndex.value] || activeAirport.value.driverCards[0]!,
)

const activeAirportHotelAffiliate = computed(() =>
  resolveCityHotelAffiliate(activeAirport.value.id),
)

const dedicatedAirportPageMap: Record<ArrivalAirportId, { path: string, label: string }> = {
  pek: { path: '/airports/beijing-capital/', label: 'Full Beijing PEK Guide (or PKX)' },
  pvg: { path: '/airports/shanghai-pudong/', label: 'Full Shanghai PVG Guide (or SHA)' },
  can: { path: '/airports/guangzhou-baiyun/', label: 'Full Guangzhou CAN Guide' },
  tfu: { path: '/airports/chengdu-tianfu/', label: 'Full Chengdu TFU Guide' },
  xiy: { path: '/airports/xian-xianyang/', label: 'Full Xi’an XIY Guide' },
  wkl: { path: '/airports/', label: 'All 11 China Arrival Airports' },
}

const activeAirportDedicatedLink = computed(() => dedicatedAirportPageMap[activeAirport.value.id])

function syncFromLocation() {
  const fromQuery = typeof route.query.airport === 'string' ? extractAirportId(route.query.airport) : null
  const fromRouteHash = extractAirportId(route.hash)
  const fromWindowHash = typeof window !== 'undefined' ? extractAirportId(window.location.hash) : null
  const matched = fromQuery || fromRouteHash || fromWindowHash
  if (matched) {
    selectedAirportId.value = matched
    selectedCardIndex.value = 0
  }
  if (route.query.time === 'late' || route.hash === '#late-night') {
    arrivalTimeMode.value = 'late-night'
  }
}

watch(
  () => [route.hash, route.query.airport, route.query.time],
  () => {
    syncFromLocation()
  },
  { immediate: true },
)

onMounted(() => {
  syncFromLocation()
  if (typeof window !== 'undefined') {
    window.addEventListener('hashchange', syncFromLocation)
  }
})

onBeforeUnmount(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('hashchange', syncFromLocation)
  }
})

function selectAirport(id: ArrivalAirportId) {
  selectedAirportId.value = id
  selectedCardIndex.value = 0
  trackEditorialEvent('airport_select', {
    airport_id: id,
    arrival_mode: arrivalTimeMode.value,
  })
  if (typeof window !== 'undefined') {
    window.history.replaceState(null, '', `#${id}`)
  }
}

function setArrivalTimeMode(mode: ArrivalTimeMode) {
  arrivalTimeMode.value = mode
  trackEditorialEvent('airport_select', {
    airport_id: selectedAirportId.value,
    arrival_mode: mode,
  })
}

const tocItems: ArticleTocItem[] = [
  { id: 'airport-picker', label: 'Landing Airport Transfer Hub' },
  { id: 'first-60-minutes', label: 'Your First 60 Minutes Timeline' },
  { id: 'airport-comparison', label: 'All 6 Arrival Hubs Compared' },
  { id: 'emergency-numbers', label: 'Emergency & NIA 12367 Hotline' },
  { id: 'first-day-faq', label: 'Arrival Day FAQ' },
]

const sidebarMeta: ArticleSidebarMeta[] = [
  { label: 'AIRPORTS', value: '6 Major Entry Hubs' },
  { label: 'TRANSIT QR', value: 'Alipay / WeChat' },
  { label: 'NIA HOTLINE', value: '12367 (24/7 EN)' },
  { label: 'VERIFIED', value: 'DEC 2026' },
]

const relatedLinks = [
  {
    title: 'All 11 China Arrival Airports & Transfers Directory',
    category: 'Airports Atlas',
    description: 'Dedicated transfer guides for Beijing PEK & PKX, Shanghai PVG & SHA, Shenzhen SZX, Chongqing CKG, Hangzhou HGH, Kunming KMG, and more.',
    to: '/airports/',
    meta: '11 Dedicated Guides',
  },
  {
    title: 'Offline Chinese Phrase Cards (PNG Export)',
    category: 'Travel Tool',
    description: 'Type your hotel’s Chinese address and save a 1080×1440 PNG image for offline use with taxi drivers.',
    to: '/tools/chinese-phrase-cards/',
    meta: 'Works Without Signal',
  },
  {
    title: '240-Hour Transit & 30-Day Entry Calculator',
    category: 'Entry Compliance',
    description: 'Confirm your exact stay cutoff from next-day 00:00 China Standard Time (UTC+8) across 57 transit or 50 unilateral 30-day passports.',
    to: '/tools/240-hour-visa-free-checker/',
    meta: 'NIA Verified',
  },
  {
    title: 'Before You Fly — Interactive China Checklist',
    category: 'Pre-Flight Tool',
    description: 'Track all 10 essential pre-departure tasks including Alipay, eSIM, 3C power banks, and offline maps.',
    to: '/guides/china-travel-apps-checklist/',
    meta: '10-Step Progress',
  },
  {
    title: 'Alipay & WeChat Pay Setup Guide',
    category: 'Payments',
    description: 'Troubleshoot foreign Visa/Mastercard binding, metro transport QRs, and the 200 RMB fee-free rule.',
    to: '/guides/alipay-wechat-pay-setup/',
    meta: 'Zero-Cash Setup',
  },
]
</script>

<template>
  <article class="space-y-16">
    <!-- Compact Arrival Masthead (Fast Time-to-Action) -->
    <header class="space-y-5 border-b border-[var(--border-hairline)] pb-8">
      <nav aria-label="Breadcrumb" class="editorial-eyebrow flex flex-wrap items-center gap-2 text-[var(--ink-secondary)]">
        <NuxtLink to="/" class="transition-colors hover:text-[var(--ink-primary)]">
          Home
        </NuxtLink>
        <span aria-hidden="true">/</span>
        <span class="text-[var(--accent-seal)]">I’ve Just Landed</span>
      </nav>

      <div class="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div class="max-w-3xl space-y-3.5">
          <p class="editorial-eyebrow inline-flex flex-wrap items-center gap-2 text-[var(--accent-seal)]">
            <span class="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent-seal)]" aria-hidden="true" />
            <span>ARRIVAL DAY SURVIVAL DESK · PEK · PVG · CAN · TFU · XIY · WKL · VERIFIED DEC 2026</span>
          </p>

          <h1 class="font-serif text-3xl font-normal tracking-[-0.025em] text-[var(--ink-primary)] sm:text-5xl">
            I’ve Just Landed in China: First 24 Hours &amp; Airport Transfers
          </h1>

          <p class="editorial-prose text-[var(--ink-secondary)]">
            Choose your arrival airport or Hong Kong railway station right below for the fastest train into town,
            late-night taxi rules, Alipay Metro QR setup, and a full-screen Chinese taxi card.
          </p>

          <div class="flex flex-wrap items-center gap-2.5 pt-1">
            <a
              href="#airport-picker"
              class="inline-flex items-center gap-2 border border-[var(--accent-seal)] bg-[var(--accent-seal)] px-4 py-2 font-mono text-xs tracking-[0.1em] text-[var(--bg-surface)] uppercase transition-colors hover:bg-[var(--accent-seal-hover)]"
            >
              <span>Select Landing Airport ↓</span>
            </a>
            <NuxtLink
              to="/tools/chinese-phrase-cards/"
              class="inline-flex items-center gap-2 border border-[var(--ink-primary)] bg-[var(--ink-primary)] px-4 py-2 font-mono text-xs tracking-[0.1em] text-[var(--bg-surface)] uppercase transition-colors hover:border-[var(--accent-pine)] hover:bg-[var(--accent-pine)]"
            >
              <span>Offline Hotel Card (PNG)</span>
              <span aria-hidden="true">→</span>
            </NuxtLink>
            <a
              href="#emergency-numbers"
              class="inline-flex items-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 font-mono text-xs tracking-[0.1em] text-[var(--ink-primary)] uppercase transition-colors hover:border-[var(--accent-pine)] hover:text-[var(--accent-pine)]"
            >
              <span>Emergency (110 / 12367)</span>
            </a>
          </div>
        </div>

        <div class="shrink-0 lg:pt-6">
          <TripStackButton :item="tripStackItem" />
        </div>
      </div>
    </header>

    <!-- Full-Width Interactive Airport Selector Stage (Immediate First-Screen Action) -->
    <section id="airport-picker" aria-labelledby="airport-picker-heading" class="exhibition-card scroll-mt-8 overflow-hidden bg-[var(--bg-surface)]">
      <div class="border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] px-5 py-4 sm:px-7">
        <p class="editorial-eyebrow text-[var(--accent-pine)]">
          CHOOSE YOUR ARRIVAL AIRPORT OR RAIL PORT
        </p>
        <h2 id="airport-picker-heading" class="mt-0.5 font-serif text-xl font-normal text-[var(--ink-primary)] sm:text-2xl">
          Fastest Airport-to-City Transit &amp; Arrival Desk Instructions
        </h2>

        <div class="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div class="flex flex-wrap gap-2" role="tablist" aria-label="Select arrival airport">
            <button
              v-for="hub in FIRST_DAY_AIRPORT_HUBS"
              :key="hub.id"
              :id="hub.id"
              type="button"
              role="tab"
              :aria-selected="selectedAirportId === hub.id"
              class="cursor-pointer border px-3.5 py-2 text-left transition-colors"
              :class="
                selectedAirportId === hub.id
                  ? 'border-[var(--accent-seal)] bg-[var(--accent-seal)] text-[var(--bg-surface)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--ink-primary)]'
              "
              @click="selectAirport(hub.id)"
            >
              <span class="block font-mono text-[10px] tracking-[0.12em] uppercase" :class="selectedAirportId === hub.id ? 'text-[var(--bg-surface)]/85' : 'text-[var(--accent-pine)]'">
                {{ hub.codes }}
              </span>
              <span class="block text-xs font-semibold">
                {{ hub.city }}
              </span>
            </button>
          </div>

          <div
            id="late-night"
            class="inline-flex border border-[var(--border-strong)] bg-[var(--bg-surface)]"
            role="group"
            aria-label="Select arrival time window"
          >
            <button
              type="button"
              class="cursor-pointer px-3 py-2 font-mono text-[11px] tracking-[0.08em] uppercase transition-colors"
              :class="
                arrivalTimeMode === 'daytime'
                  ? 'bg-[var(--ink-primary)] text-[var(--bg-surface)]'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              "
              :aria-pressed="arrivalTimeMode === 'daytime'"
              @click="setArrivalTimeMode('daytime')"
            >
              Daytime (06:00–22:00)
            </button>
            <button
              type="button"
              class="cursor-pointer border-l border-[var(--border-strong)] px-3 py-2 font-mono text-[11px] tracking-[0.08em] uppercase transition-colors"
              :class="
                arrivalTimeMode === 'late-night'
                  ? 'bg-[var(--accent-seal)] text-[var(--bg-surface)]'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--accent-seal)]'
              "
              :aria-pressed="arrivalTimeMode === 'late-night'"
              @click="setArrivalTimeMode('late-night')"
            >
              After Midnight (22:30–05:30)
            </button>
          </div>
        </div>
      </div>

      <!-- Active Airport Detail Card -->
      <div class="grid gap-6 p-5 sm:p-7 lg:grid-cols-12">
        <div class="space-y-5 lg:col-span-7">
          <div class="space-y-1">
            <p class="editorial-eyebrow text-[var(--accent-seal)]">
              {{ activeAirport.codes }} · {{ activeAirport.region }} · {{ arrivalTimeMode === 'late-night' ? 'LATE-NIGHT PLAN' : 'DAYTIME PLAN' }}
            </p>
            <h3 class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
              {{ activeAirport.name }}
            </h3>
          </div>

          <!-- Interactive Daytime vs. After-Midnight Availability Table -->
          <div class="overflow-x-auto border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
            <table class="w-full border-collapse text-left text-xs">
              <thead>
                <tr class="border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] font-mono text-[10px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
                  <th scope="col" class="px-3 py-2.5 font-medium">Transport</th>
                  <th scope="col" class="px-2.5 py-2.5 font-medium">Status</th>
                  <th scope="col" class="px-2.5 py-2.5 font-medium">Est. Fare</th>
                  <th scope="col" class="px-2.5 py-2.5 font-medium">Time</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[var(--border-hairline)]">
                <tr v-for="opt in activeTransferOptions" :key="`${activeAirport.id}-${arrivalTimeMode}-${opt.mode}`" class="bg-[var(--bg-surface)] align-top">
                  <th scope="row" class="px-3 py-3 font-semibold text-[var(--ink-primary)]">
                    <span class="block">{{ opt.mode }}</span>
                    <span class="mt-0.5 block font-normal text-[11px] leading-relaxed text-[var(--ink-secondary)]">{{ opt.note }}</span>
                  </th>
                  <td class="px-2.5 py-3 whitespace-nowrap">
                    <span
                      class="inline-block border px-1.5 py-0.5 font-mono text-[10px] tracking-[0.06em] uppercase"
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
                  <td class="px-2.5 py-3 font-mono text-[11px] text-[var(--ink-primary)]">{{ opt.fare }}</td>
                  <td class="px-2.5 py-3 font-mono text-[11px] text-[var(--ink-secondary)]">{{ opt.duration }}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <dl class="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] text-sm">
            <div class="grid gap-1 py-3 sm:grid-cols-12 sm:gap-4">
              <dt class="editorial-eyebrow text-[var(--accent-pine)] sm:col-span-4">
                IMMIGRATION &amp; 240H
              </dt>
              <dd class="text-xs leading-relaxed text-[var(--ink-secondary)] sm:col-span-8">
                {{ activeAirport.immigrationTip }}
              </dd>
            </div>

            <div class="grid gap-1 py-3 sm:grid-cols-12 sm:gap-4">
              <dt class="editorial-eyebrow text-[var(--accent-pine)] sm:col-span-4">
                ALIPAY METRO QR
              </dt>
              <dd class="text-xs leading-relaxed text-[var(--ink-secondary)] sm:col-span-8">
                {{ activeAirport.metroQrNote }}
              </dd>
            </div>
          </dl>

          <div class="flex flex-wrap items-center gap-4 pt-1 text-xs">
            <NuxtLink :to="activeAirportDedicatedLink.path" class="editorial-link font-semibold text-[var(--accent-seal)]">
              {{ activeAirportDedicatedLink.label }} →
            </NuxtLink>
            <NuxtLink :to="activeAirport.stayGuidePath" class="editorial-link font-semibold text-[var(--accent-pine)]">
              {{ activeAirport.stayGuideLabel }} →
            </NuxtLink>
            <NuxtLink to="/tools/chinese-phrase-cards/" class="editorial-link font-semibold text-[var(--ink-primary)]">
              Customize Hotel Card (PNG) →
            </NuxtLink>
          </div>
        </div>

        <!-- Single-Destination Show-to-Driver Cards for Selected Airport -->
        <div class="flex flex-col justify-between gap-4 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5 lg:col-span-5">
          <div class="space-y-3">
            <div class="flex items-center justify-between gap-2">
              <span class="editorial-eyebrow border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5 text-[var(--accent-seal)]">
                ONE DESTINATION PER CARD
              </span>
              <span class="font-mono text-[10px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
                SHOW TO DRIVER
              </span>
            </div>

            <!-- Destination Card Selector Pills -->
            <div class="flex flex-wrap gap-1.5" role="group" aria-label="Choose single destination card">
              <button
                v-for="(cardItem, idx) in activeAirport.driverCards"
                :key="cardItem.id"
                type="button"
                class="cursor-pointer border px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] uppercase transition-colors"
                :class="
                  selectedCardIndex === idx
                    ? 'border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--bg-surface)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)]'
                "
                @click="selectedCardIndex = idx"
              >
                {{ cardItem.badge }}
              </button>
            </div>

            <p class="font-serif text-lg font-normal text-[var(--ink-primary)]">
              {{ activeDriverCard.englishTitle }}
            </p>

            <div class="space-y-1.5 border-y border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3.5">
              <p class="font-sans text-xl font-semibold text-[var(--ink-primary)]">
                {{ activeDriverCard.chineseMain }}
              </p>
              <p class="font-mono text-[11px] text-[var(--accent-pine)]">
                {{ activeDriverCard.pinyin }}
              </p>
              <p class="border-t border-[var(--border-hairline)] pt-2 text-xs leading-relaxed text-[var(--ink-primary)]">
                {{ activeDriverCard.chinesePhrase }}
              </p>
            </div>

            <p v-if="activeDriverCard.caution" class="text-xs leading-relaxed text-[var(--accent-seal)]">
              <strong class="font-semibold">Note:</strong> {{ activeDriverCard.caution }}
            </p>
          </div>

          <button
            type="button"
            class="w-full cursor-pointer border border-[var(--ink-primary)] bg-[var(--ink-primary)] px-4 py-2.5 font-mono text-xs tracking-[0.1em] text-[var(--bg-surface)] uppercase transition-colors hover:border-[var(--accent-seal)] hover:bg-[var(--accent-seal)]"
            @click="activeModalCard = activeDriverCard"
          >
            Show Full-Screen Chinese Card →
          </button>
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-5 py-2.5 font-mono text-[11px] text-[var(--ink-secondary)] sm:px-7">
        <span>
          OFFICIAL SOURCE:
          <a
            :href="activeAirport.officialSourceUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="editorial-link text-[var(--accent-pine)]"
            @click="trackEditorialEvent('official_source_click', { authority: activeAirport.id, page_slug: 'first-day' })"
          >
            {{ activeAirport.officialSourceLabel }} ↗
          </a>
          · VERIFIED DEC 2026
        </span>
        <NuxtLink to="/contact/" class="editorial-link text-[var(--ink-primary)]">
          Report a fare or cutoff change →
        </NuxtLink>
      </div>
    </section>

    <!-- Documentary Editorial Plate (Positioned Below Urgent Airport Transfer Selector) -->
    <section aria-label="China international airport architecture plate">
      <EditorialPhotoFigure
        :media="{
          src: airportPhoto.src,
          width: airportPhoto.width,
          height: airportPhoto.height,
          alt: airportPhoto.alt,
          caption: airportPhoto.caption,
          badge: `${airportPhoto.figureNumber} · ${airportPhoto.location}`,
          credit: airportPhoto.credit,
          license: airportPhoto.license,
          sourceUrl: airportPhoto.sourceUrl,
        }"
      />
    </section>

    <!-- 720px Static Editorial Body + 300px Sticky TOC -->
    <EditorialArticleShell :toc="tocItems" :meta-items="sidebarMeta">
      <!-- First 60 Minutes Timeline -->
      <section id="first-60-minutes" aria-labelledby="first-60-heading" class="scroll-mt-8 space-y-5">
        <div class="space-y-1.5">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            01 · LANDING CHECKLIST
          </p>
          <h2 id="first-60-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            Your First 60 Minutes After Touchdown
          </h2>
        </div>

        <ol class="space-y-4">
          <li
            v-for="item in FIRST_60_MINUTES_STEPS"
            :key="item.step"
            class="exhibition-card flex flex-col gap-4 p-5 sm:flex-row sm:items-start"
          >
            <span class="flex h-10 w-10 shrink-0 items-center justify-center bg-[var(--accent-seal)] font-mono text-xs font-medium tracking-[0.12em] text-[var(--bg-surface)]">
              {{ item.step }}
            </span>
            <div class="flex-1 space-y-2">
              <div class="flex flex-wrap items-baseline gap-2.5">
                <h3 class="font-serif text-xl font-normal text-[var(--ink-primary)]">
                  {{ item.title }}
                </h3>
                <span class="editorial-eyebrow text-[var(--accent-pine)]">
                  {{ item.timing }}
                </span>
              </div>
              <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
                {{ item.detail }}
              </p>
              <NuxtLink :to="item.actionTo" class="editorial-link inline-block text-xs font-semibold text-[var(--accent-seal)]">
                {{ item.actionLabel }} →
              </NuxtLink>
            </div>
          </li>
        </ol>
      </section>

      <!-- All 6 Arrival Hubs SSR Comparison Table -->
      <section id="airport-comparison" aria-labelledby="airport-comparison-heading" class="scroll-mt-8 space-y-4 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-1.5">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            02 · AIRPORT TRANSFER COMPARISON
          </p>
          <h2 id="airport-comparison-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            China Entry Airports: Rail Fares, Taxi Ranges &amp; Cutoffs
          </h2>
        </div>

        <p class="editorial-eyebrow text-[var(--ink-secondary)] md:hidden">
          Swipe horizontally · Airport stays pinned on left →
        </p>

        <div class="exhibition-card overflow-x-auto">
          <table class="w-full min-w-[660px] border-collapse text-left text-sm">
            <thead>
              <tr class="border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] font-mono text-[11px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
                <th scope="col" class="sticky left-0 z-10 w-36 border-r border-[var(--border-hairline)] bg-[var(--bg-muted)] px-4 py-3.5 font-medium">
                  Hub
                </th>
                <th scope="col" class="px-4 py-3.5 font-medium">Express Rail / Metro</th>
                <th scope="col" class="px-4 py-3.5 font-medium">Metered Taxi</th>
                <th scope="col" class="px-4 py-3.5 font-medium">Key Arrival Note</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--border-hairline)]">
              <tr v-for="hub in FIRST_DAY_AIRPORT_HUBS" :key="`row-${hub.id}`" class="bg-[var(--bg-surface)] align-top">
                <th scope="row" class="sticky left-0 z-10 border-r border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3.5 font-semibold text-[var(--ink-primary)]">
                  <span class="block font-mono text-[11px] text-[var(--accent-seal)]">{{ hub.codes }}</span>
                  <span>{{ hub.city }}</span>
                </th>
                <td class="px-4 py-3.5 text-xs leading-relaxed text-[var(--ink-primary)]">
                  {{ hub.railFareAndTime }}
                </td>
                <td class="px-4 py-3.5 font-mono text-xs text-[var(--ink-secondary)]">
                  {{ hub.taxiRangeAndTime }}
                </td>
                <td class="px-4 py-3.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {{ hub.lateNightNote }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- Emergency & NIA 12367 Hotline -->
      <section id="emergency-numbers" aria-labelledby="emergency-heading" class="scroll-mt-8 space-y-4 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-1.5">
          <p class="editorial-eyebrow text-[var(--accent-seal)]">
            03 · EMERGENCY &amp; IMMIGRATION HOTLINES
          </p>
          <h2 id="emergency-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            Save These Four Numbers Before Clearing Arrivals
          </h2>
        </div>

        <dl class="grid gap-4 sm:grid-cols-2">
          <div
            v-for="item in CHINA_EMERGENCY_NUMBERS"
            :key="item.number"
            class="exhibition-card space-y-1.5 border-t-2 border-t-[var(--accent-seal)] p-5"
          >
            <dt class="flex items-baseline justify-between gap-2">
              <span class="font-serif text-3xl font-normal text-[var(--accent-seal)]">{{ item.number }}</span>
              <span class="editorial-eyebrow text-[var(--ink-primary)]">{{ item.label }}</span>
            </dt>
            <dd class="text-xs leading-relaxed text-[var(--ink-secondary)]">
              {{ item.note }}
            </dd>
          </div>
        </dl>
      </section>

      <!-- Arrival-Day Decision Placements (City-Matched to Selected Airport) -->
      <section aria-labelledby="arrival-partners-heading" class="space-y-4 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-1">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            STILL NEED DATA OR A {{ (activeAirportHotelAffiliate.cityLabel || 'CHINA').toUpperCase() }} HOTEL?
          </p>
          <h2 id="arrival-partners-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
            China eSIM Plans &amp; {{ activeAirportHotelAffiliate.cityLabel || 'China' }} First-Night Stays
          </h2>
        </div>
        <div class="grid gap-5 md:grid-cols-2">
          <AffiliateCard placement-id="visa-step1-airalo-esim" page-slug="first-day" compact />
          <AffiliateCard
            placement-id="visa-step3-trip-hotels"
            page-slug="first-day"
            compact
            :path-override="activeAirportHotelAffiliate.hotelPath"
            :query-override="activeAirportHotelAffiliate.hotelQuery"
            :title-override="activeAirportHotelAffiliate.title"
            :description-override="activeAirportHotelAffiliate.description"
            :cta-label-override="activeAirportHotelAffiliate.ctaLabel"
            :badge-override="activeAirportHotelAffiliate.badge"
          />
        </div>
      </section>

      <!-- Native <details> FAQ -->
      <section id="first-day-faq" aria-labelledby="first-day-faq-heading" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-1.5">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            04 · FREQUENTLY ASKED QUESTIONS
          </p>
          <h2 id="first-day-faq-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            China Airport Arrival &amp; First-Day Questions
          </h2>
        </div>

        <div class="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          <details
            v-for="(item, index) in FIRST_DAY_FAQS"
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
      heading="Continue Preparing Your China Arrival"
      eyebrow="CONNECTED TOOLS & FIELD GUIDES"
    />

    <BilingualCardModal :card="activeModalCard" @close="activeModalCard = null" />
  </article>
</template>
