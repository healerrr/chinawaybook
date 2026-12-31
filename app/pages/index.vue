<script setup lang="ts">
import { getAllGuides } from '~/utils/content/guides'
import { getAllItineraries } from '~/utils/content/itineraries'
import { getAllLandmarks } from '~/utils/content/landmarks'
import { getEditorialPlate } from '~/utils/content/plates'
import { getAllStays } from '~/utils/content/stays'
import {
  buildFaqPageSchema,
  buildOrganizationSchema,
  buildWebPageSchema,
  normalizeCanonicalUrl,
  type FaqSchemaItem,
} from '~/utils/seo'

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const siteName = config.public.siteName

const title = 'China Travel Guide: Itineraries, Trains & Visa Rules | ChinaWaybook'
const description =
  'The practical travel companion for your first trip to China: check visa-free rules, set up Alipay and eSIMs, plan train routes, and save offline cards.'

const faqItems: FaqSchemaItem[] = [
  {
    question: 'Can first-time international visitors see Beijing, Xi’an, Zhangjiajie, and Guilin in 10 days?',
    answer:
      'Yes. Linking these four stops north-to-south by high-speed rail (HSR) and one short connector leg fits a 10-day itinerary—and travelers with an eligible passport, approved entry/exit ports, and a confirmed ticket onward to a third country or region (such as Hong Kong) can use it under China’s 240-hour visa-free transit window.',
  },
  {
    question: 'What if I have two full weeks and want to add Chengdu pandas, Shanghai, and Suzhou?',
    answer:
      'Use our 14-Day Grand China Rail Loop connecting Beijing, Xi’an, Chengdu, Guilin/Yangshuo, Shanghai, and a 25-minute Suzhou bullet-train day trip. Because 14 days exceeds the 240-hour transit limit, it suits 30-day visa-free passports or standard L tourist visas.',
  },
  {
    question: 'How does ChinaWaybook verify visa-free transit, rail schedules, and museum access rules?',
    answer:
      'Every guide is cross-checked directly against primary Chinese institutional releases—including China’s National Immigration Administration (NIA), China Railway 12306 rules, and official airport and museum portals—with clickable official source links and verification dates.',
  },
  {
    question: 'What are the top three things to set up before flying to China?',
    answer:
      'First, check your visa or 240-hour transit eligibility and book an onward third-country/region ticket if using transit. Second, install a China eSIM with international routing so maps, menu translation, and messaging work after landing. Third, link two cards issued outside China inside Alipay and WeChat Pay.',
  },
  {
    question: 'How does Saved Trip work across ChinaWaybook?',
    answer:
      'Select + Save to Trip on any itinerary, attraction guide, budget estimate, hotel area guide, or field manual to pin it into your Saved Trip drawer. Open Saved Trip anytime to copy a shareable link for travel companions or export a Markdown checklist.',
  },
]

usePageSeo({
  title,
  description,
  path: '/',
  exactTitle: true,
  jsonLd: [
    buildOrganizationSchema(siteUrl, siteName, config.public.contactEmail),
    buildWebPageSchema({
      siteUrl,
      siteName,
      path: '/',
      title,
      description,
    }),
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: siteName,
      url: normalizeCanonicalUrl(siteUrl, '/'),
      inLanguage: 'en',
      description,
    },
    buildFaqPageSchema(faqItems),
  ],
})

const allItineraries = getAllItineraries()

const landmarksBySlug = Object.fromEntries(
  getAllLandmarks().map(landmark => [
    landmark.slug,
    {
      ...landmark,
      plate: getEditorialPlate(landmark.plateId),
    },
  ]),
)

const leadForbiddenCity = landmarksBySlug['forbidden-city']!
const companionLandmarks = [
  landmarksBySlug['terracotta-army']!,
  landmarksBySlug['zhangjiajie']!,
  landmarksBySlug['li-river']!,
  landmarksBySlug['chengdu-panda-base']!,
  landmarksBySlug['suzhou-classical-gardens']!,
  landmarksBySlug['great-wall-mutianyu']!,
]

const stays = getAllStays()
const guides = getAllGuides()

const nineCoreTools = [
  {
    id: 'visa',
    title: 'Visa Checker',
    note: '240h transit & 30-day rules',
    to: '/tools/240-hour-visa-free-checker/',
  },
  {
    id: 'payments',
    title: 'Payments',
    note: 'Alipay, WeChat & cards',
    to: '/guides/alipay-wechat-pay-setup/',
  },
  {
    id: 'esim',
    title: 'Internet & eSIM',
    note: 'Airalo, Holafly & maps',
    to: '/guides/china-esim-comparison/',
  },
  {
    id: 'trains',
    title: 'Train Tickets',
    note: '12306 release & seats',
    to: '/guides/china-high-speed-rail/',
  },
  {
    id: 'budget',
    title: 'Trip Budget',
    note: 'CNY/USD & rail estimator',
    to: '/exhibits/china-trip-budget-estimator/',
  },
  {
    id: 'cards',
    title: 'Taxi Cards',
    note: 'Offline Chinese cards',
    to: '/tools/chinese-phrase-cards/',
  },
  {
    id: 'stays',
    title: 'Where to Stay',
    note: '6 cities · hotels & metro',
    to: '/cities/#where-to-stay',
  },
  {
    id: 'food',
    title: 'Food & Allergies',
    note: 'QR menus & allergy cards',
    to: '/guides/china-food-dietary-qr-ordering/',
  },
  {
    id: 'climate',
    title: 'Best Time & Crowds',
    note: 'Weather & holiday crowds',
    to: '/exhibits/china-climate-calendar/',
  },
] as const

const airportQuickLinks = [
  { codes: 'PEK', city: 'Beijing', note: 'Express ¥25', to: '/airports/beijing-capital/' },
  { codes: 'PVG', city: 'Shanghai', note: 'Line 2 / Night Bus', to: '/airports/shanghai-pudong/' },
  { codes: 'CAN', city: 'Guangzhou', note: 'Metro Line 3', to: '/airports/guangzhou-baiyun/' },
  { codes: 'TFU', city: 'Chengdu', note: 'Line 18 / 24h Bus', to: '/airports/chengdu-tianfu/' },
  { codes: 'XIY', city: 'Xi’an', note: 'Line 14 → HSR', to: '/airports/xian-xianyang/' },
  { codes: 'WKL', city: 'HK Rail Port', note: 'Co-Located CIQ', to: '/first-day/#wkl' },
] as const

const secondaryAirportPorts = [
  { label: 'Beijing Daxing (PKX)', to: '/airports/beijing-daxing/' },
  { label: 'Shanghai Hongqiao (SHA)', to: '/airports/shanghai-hongqiao/' },
  { label: 'Shenzhen (SZX)', to: '/airports/shenzhen-baoan/' },
  { label: 'Chongqing (CKG)', to: '/airports/chongqing-jiangbei/' },
  { label: 'Hangzhou (HGH)', to: '/airports/hangzhou-xiaoshan/' },
  { label: 'Kunming (KMG)', to: '/airports/kunming-changshui/' },
] as const

const needHelpSolvers = [
  {
    tag: 'CONNECTIVITY',
    question: 'No Chinese Phone Number?',
    answer: 'Airport passport Wi-Fi kiosks + international travel eSIM.',
    to: '/first-day/#first-60-minutes',
  },
  {
    tag: 'PAYMENTS',
    question: 'Can’t Add Your International Card?',
    answer: 'Verify passport at home, link two cards, note the ¥200 tier.',
    to: '/guides/alipay-wechat-pay-setup/',
  },
  {
    tag: 'LATE ARRIVAL',
    question: 'Landing After Midnight?',
    answer: 'Night airport buses, metro cutoffs & official taxi ranks.',
    to: '/first-day/?time=late#airport-picker',
  },
  {
    tag: 'TRAIN TICKETS',
    question: 'When Do Train Tickets Go on Sale?',
    answer: '14 days before travel (12306 calculator) + passport gates.',
    to: '/guides/china-high-speed-rail/#rail-release-calculator',
  },
  {
    tag: 'DINING SAFETY',
    question: 'Severe Allergies or Celiac?',
    answer: 'Save offline peanut/nut cross-contact & gluten-free cards.',
    to: '/tools/chinese-phrase-cards/',
  },
  {
    tag: 'HOTLINES',
    question: 'Emergency & NIA 12367 Help',
    answer: 'Police 110, Ambulance 120, and 24/7 English NIA line 12367.',
    to: '/first-day/#emergency-numbers',
  },
] as const
</script>

<template>
  <div>
    <!-- Band 1: Action-First Hero + Balanced 2-Row Editorial & Tools Grid -->
    <section aria-labelledby="lead-dispatch-heading" class="pb-12 lg:pb-16">
      <div class="grid gap-6 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-7">
        <!-- Row 1 Left: Title, Pitch, 3 Primary Paths & Verified Index Strip -->
        <div class="order-1 flex flex-col justify-between gap-5 lg:col-span-7">
          <div class="space-y-4">
            <p class="editorial-eyebrow text-[var(--accent-seal)]">
              THE PRACTICAL TRAVEL COMPANION · VERIFIED DEC 2026
            </p>

            <h1 id="lead-dispatch-heading" class="font-serif text-3xl font-normal tracking-[-0.025em] text-[var(--ink-primary)] sm:text-5xl">
              Plan Your First Trip to China
            </h1>

            <p class="editorial-prose text-[var(--ink-secondary)]">
              Check visa-free entry rules, set up Alipay and mobile data, compare rail itineraries, estimate your travel
              budget, and save Chinese phrase cards for offline use. Already in China? Find your airport transfer and get
              practical help right away.
            </p>

            <div class="flex flex-wrap items-center gap-2.5 pt-1">
              <NuxtLink
                to="/itineraries/"
                class="inline-flex items-center border border-[var(--accent-seal)] bg-[var(--accent-seal)] px-4 py-2.5 text-sm font-semibold text-[var(--bg-surface)] transition-colors hover:bg-[var(--accent-seal-hover)] sm:px-5"
              >
                Plan My Trip
              </NuxtLink>
              <NuxtLink
                to="/guides/china-travel-apps-checklist/#preflight-checklist"
                class="inline-flex items-center border border-[var(--ink-primary)] bg-[var(--ink-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--bg-surface)] transition-colors hover:border-[var(--accent-pine)] hover:bg-[var(--accent-pine)] sm:px-5"
              >
                Before I Fly
              </NuxtLink>
              <NuxtLink
                to="/first-day/"
                class="inline-flex items-center border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-seal)] hover:text-[var(--accent-seal)] sm:px-5"
              >
                I’m in China
              </NuxtLink>
            </div>
          </div>

          <dl class="grid grid-cols-3 gap-4 border-t border-[var(--border-hairline)] pt-4">
            <div>
              <dt class="font-mono text-[10px] tracking-[0.12em] text-[var(--accent-pine)] uppercase">
                57 Transit Nations
              </dt>
              <dd class="mt-0.5 text-xs text-[var(--ink-secondary)]">
                NIA 240h &amp; 30-day rules
              </dd>
            </div>
            <div>
              <dt class="font-mono text-[10px] tracking-[0.12em] text-[var(--accent-pine)] uppercase">
                14 Days Prior
              </dt>
              <dd class="mt-0.5 text-xs text-[var(--ink-secondary)]">
                12306 HSR release timing
              </dd>
            </div>
            <div>
              <dt class="font-mono text-[10px] tracking-[0.12em] text-[var(--accent-pine)] uppercase">
                77 Field Pages
              </dt>
              <dd class="mt-0.5 text-xs text-[var(--ink-secondary)]">
                Official sources linked
              </dd>
            </div>
          </dl>
        </div>

        <!-- Row 1 Right (Desktop) / Below Tools (Mobile): Curated 5-Plate Featured Photograph Switcher -->
        <div class="order-3 lg:order-2 lg:col-span-5">
          <HeroPlateSwitcher />
        </div>

        <!-- Row 2 Left (Desktop) / Right Below CTAs (Mobile): 9 Essential Tools (3x3 Grid) -->
        <div class="order-2 flex flex-col border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 lg:order-3 lg:col-span-7">
          <div class="flex items-baseline justify-between gap-2 border-b border-[var(--border-hairline)] pb-2.5">
            <p class="editorial-eyebrow text-[var(--accent-pine)]">
              ESSENTIAL FIRST-TRIP TOOLS
            </p>
            <NuxtLink to="/exhibits/" class="font-mono text-[10px] tracking-[0.1em] text-[var(--accent-seal)] uppercase hover:underline">
              All Tools →
            </NuxtLink>
          </div>
          <div class="mt-3 grid flex-1 grid-cols-2 gap-2 sm:grid-cols-3">
            <NuxtLink
              v-for="(tool, idx) in nineCoreTools"
              :key="tool.id"
              :to="tool.to"
              :class="[
                'group flex items-start gap-2.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2.5 transition-colors hover:border-[var(--accent-seal)] hover:bg-[var(--bg-surface)]',
                idx === nineCoreTools.length - 1 ? 'col-span-2 sm:col-span-1' : '',
              ]"
            >
              <span class="mt-0.5 shrink-0 text-[var(--accent-pine)] transition-colors group-hover:text-[var(--accent-seal)]" aria-hidden="true">
                <!-- Passport / Visa -->
                <svg v-if="tool.id === 'visa'" viewBox="0 0 20 20" fill="none" class="h-4 w-4">
                  <rect x="4" y="2.75" width="12" height="14.5" stroke="currentColor" stroke-width="1.25" />
                  <circle cx="10" cy="8.75" r="2.5" stroke="currentColor" stroke-width="1.25" />
                  <path d="M7 14H13" stroke="currentColor" stroke-width="1.25" />
                </svg>
                <!-- Card / Payments -->
                <svg v-else-if="tool.id === 'payments'" viewBox="0 0 20 20" fill="none" class="h-4 w-4">
                  <rect x="2.75" y="4.75" width="14.5" height="10.5" stroke="currentColor" stroke-width="1.25" />
                  <path d="M2.75 8.5H17.25M5.5 12H8.5" stroke="currentColor" stroke-width="1.25" />
                </svg>
                <!-- Signal / eSIM -->
                <svg v-else-if="tool.id === 'esim'" viewBox="0 0 20 20" fill="none" class="h-4 w-4">
                  <path d="M4 15.5V12.5M8 15.5V9.5M12 15.5V6.5M16 15.5V3.75" stroke="currentColor" stroke-width="1.3" stroke-linecap="square" />
                </svg>
                <!-- Rail / Train -->
                <svg v-else-if="tool.id === 'trains'" viewBox="0 0 20 20" fill="none" class="h-4 w-4">
                  <rect x="4.5" y="3" width="11" height="11.5" stroke="currentColor" stroke-width="1.25" />
                  <path d="M4.5 9.5H15.5M6.5 14.5L4.5 17M13.5 14.5L15.5 17" stroke="currentColor" stroke-width="1.25" />
                </svg>
                <!-- Budget / Ledger -->
                <svg v-else-if="tool.id === 'budget'" viewBox="0 0 20 20" fill="none" class="h-4 w-4">
                  <circle cx="10" cy="10" r="6.75" stroke="currentColor" stroke-width="1.25" />
                  <path d="M10 6.25V13.75M7.75 8.5C7.75 7.7 8.75 7.25 10 7.25C11.25 7.25 12 7.7 12 8.45C12 9.4 10.9 9.75 10 10C9.1 10.25 8 10.6 8 11.55C8 12.3 8.8 12.75 10 12.75C11.25 12.75 12.25 12.3 12.25 11.5" stroke="currentColor" stroke-width="1.15" />
                </svg>
                <!-- Taxi / Offline Card -->
                <svg v-else-if="tool.id === 'cards'" viewBox="0 0 20 20" fill="none" class="h-4 w-4">
                  <rect x="2.75" y="4" width="14.5" height="12" stroke="currentColor" stroke-width="1.25" />
                  <path d="M5.75 8H14.25M5.75 11.75H11" stroke="currentColor" stroke-width="1.25" />
                </svg>
                <!-- Hotel / Where to Stay -->
                <svg v-else-if="tool.id === 'stays'" viewBox="0 0 20 20" fill="none" class="h-4 w-4">
                  <rect x="3.75" y="3.5" width="12.5" height="13.25" stroke="currentColor" stroke-width="1.25" />
                  <path d="M8 16.75V12.5H12V16.75M7 7H8.5M11.5 7H13M7 10H8.5M11.5 10H13" stroke="currentColor" stroke-width="1.25" />
                </svg>
                <!-- Food & Allergies -->
                <svg v-else-if="tool.id === 'food'" viewBox="0 0 20 20" fill="none" class="h-4 w-4">
                  <path d="M3.25 10.25H16.75C16.5 13.75 13.75 16 10 16C6.25 16 3.5 13.75 3.25 10.25Z" stroke="currentColor" stroke-width="1.25" />
                  <path d="M6.75 4L10.25 10.25M10.75 3.75L13 10.25" stroke="currentColor" stroke-width="1.25" />
                </svg>
                <!-- Calendar / Climate & Crowds -->
                <svg v-else viewBox="0 0 20 20" fill="none" class="h-4 w-4">
                  <rect x="3" y="4.25" width="14" height="12.5" stroke="currentColor" stroke-width="1.25" />
                  <path d="M3 8.25H17M6.75 2.75V5.5M13.25 2.75V5.5M6.75 11.75H9.25M11.25 11.75H13.25" stroke="currentColor" stroke-width="1.25" />
                </svg>
              </span>
              <div class="min-w-0">
                <p class="font-serif text-[15px] leading-tight font-normal text-[var(--ink-primary)] group-hover:text-[var(--accent-seal)]">
                  {{ tool.title }}
                </p>
                <p class="mt-0.5 text-[11px] leading-snug text-[var(--ink-secondary)]">
                  {{ tool.note }}
                </p>
              </div>
            </NuxtLink>
          </div>
        </div>

        <!-- Row 2 Right: Compact 7-, 10- & 14-Day Route Comparison Table -->
        <div class="order-4 flex flex-col border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 lg:order-4 lg:col-span-5">
          <div class="flex items-baseline justify-between gap-2 border-b border-[var(--border-hairline)] pb-2.5">
            <p class="editorial-eyebrow text-[var(--accent-pine)]">
              COMPARE 7-, 10- &amp; 14-DAY TRAIN ROUTES
            </p>
            <NuxtLink to="/itineraries/" class="font-mono text-[10px] tracking-[0.1em] text-[var(--accent-seal)] uppercase hover:underline">
              All Routes →
            </NuxtLink>
          </div>
          <div class="mt-1 flex-1 overflow-x-auto">
            <table class="h-full w-full border-collapse text-left text-xs">
              <thead>
                <tr class="border-b border-[var(--border-hairline)] font-mono text-[10px] tracking-[0.08em] text-[var(--ink-secondary)] uppercase">
                  <th scope="col" class="py-2 pr-3 font-medium">Itinerary</th>
                  <th scope="col" class="py-2 pr-3 font-medium">Cities</th>
                  <th scope="col" class="py-2 text-right font-medium">Mid-Range</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[var(--border-hairline)]">
                <tr v-for="routeItem in allItineraries" :key="routeItem.slug">
                  <th scope="row" class="py-2.5 pr-3 font-semibold text-[var(--ink-primary)]">
                    <NuxtLink :to="routeItem.path" class="transition-colors hover:text-[var(--accent-seal)]">
                      {{ routeItem.shortTitle }}
                    </NuxtLink>
                  </th>
                  <td class="py-2.5 pr-3 text-[11px] text-[var(--ink-secondary)]">
                    {{ routeItem.region }}
                  </td>
                  <td class="py-2.5 text-right font-mono text-[11px] whitespace-nowrap text-[var(--accent-pine)]">
                    {{ routeItem.quickFacts[3]?.value }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>

    <!-- Band 2: Airport Arrival Strip + 6 Common First-Trip Problems -->
    <section aria-labelledby="need-help-heading" class="space-y-8 border-t border-[var(--border-hairline)] py-12 lg:py-16">
      <div class="space-y-3.5">
        <div class="flex flex-wrap items-baseline justify-between gap-3">
          <div class="space-y-1">
            <p class="editorial-eyebrow text-[var(--accent-seal)]">
              ALREADY LANDED OR PLANNING ARRIVAL?
            </p>
            <h2 class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
              Choose Your Arrival Airport or Railway Station
            </h2>
          </div>
          <NuxtLink to="/airports/" class="editorial-link text-xs font-semibold text-[var(--accent-pine)] sm:text-sm">
            All 11 Airports &amp; Rail Ports →
          </NuxtLink>
        </div>

        <div class="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          <NuxtLink
            v-for="hub in airportQuickLinks"
            :key="hub.codes"
            :to="hub.to"
            class="exhibition-card group flex flex-col justify-between gap-1.5 p-3.5 transition-colors hover:border-[var(--accent-seal)]"
          >
            <div>
              <p class="font-mono text-[10px] font-medium tracking-[0.1em] text-[var(--accent-seal)] uppercase">
                {{ hub.codes }}
              </p>
              <p class="mt-0.5 font-serif text-base font-normal text-[var(--ink-primary)] group-hover:text-[var(--accent-seal)]">
                {{ hub.city }}
              </p>
            </div>
            <p class="font-mono text-[10px] tracking-[0.04em] text-[var(--ink-secondary)]">
              {{ hub.note }} →
            </p>
          </NuxtLink>
        </div>

        <!-- Subtle single-line link strip for additional major international arrival airports -->
        <div class="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 border-t border-[var(--border-hairline)] pt-3 text-xs text-[var(--ink-secondary)]">
          <span class="font-mono text-[10px] tracking-[0.12em] text-[var(--accent-pine)] uppercase">
            More airports:
          </span>
          <template v-for="(port, idx) in secondaryAirportPorts" :key="port.to">
            <NuxtLink
              :to="port.to"
              class="transition-colors hover:text-[var(--accent-seal)] hover:underline"
            >
              {{ port.label }}
            </NuxtLink>
            <span v-if="idx < secondaryAirportPorts.length - 1" aria-hidden="true" class="text-[var(--border-strong)]">·</span>
          </template>
          <span aria-hidden="true" class="text-[var(--border-strong)]">·</span>
          <NuxtLink
            to="/first-day/"
            class="font-mono text-[11px] text-[var(--accent-seal)] hover:underline"
          >
            First-Day Survival Hub →
          </NuxtLink>
        </div>
      </div>

      <div class="space-y-4 border-t border-[var(--border-hairline)] pt-8">
        <div class="space-y-1">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            NEED HELP? · COMMON QUESTIONS
          </p>
          <h2 id="need-help-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            Six Common Problems on Your First Trip to China
          </h2>
        </div>

        <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <NuxtLink
            v-for="item in needHelpSolvers"
            :key="item.question"
            :to="item.to"
            class="exhibition-card group flex flex-col justify-between gap-2 p-4 transition-colors hover:border-[var(--accent-pine)]"
          >
            <div class="space-y-1">
              <p class="editorial-eyebrow text-[var(--accent-pine)]">
                {{ item.tag }}
              </p>
              <h3 class="font-serif text-lg font-normal text-[var(--ink-primary)] group-hover:text-[var(--accent-seal)]">
                {{ item.question }}
              </h3>
              <p class="text-xs leading-relaxed text-[var(--ink-secondary)]">
                {{ item.answer }}
              </p>
            </div>
            <span class="font-mono text-[10px] tracking-[0.08em] text-[var(--accent-seal)] uppercase">
              View Guide →
            </span>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Band 3: City of the Day (20 Regional Rail Cities) -->
    <section
      aria-labelledby="daily-dispatch-band-heading"
      class="border-t border-[var(--border-hairline)] py-12 lg:py-16"
    >
      <div class="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div class="space-y-1.5">
          <p class="editorial-eyebrow text-[var(--accent-seal)]">
            CITY OF THE DAY · 20 REGIONAL STOPS BY RAIL
          </p>
          <h2 id="daily-dispatch-band-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            Beyond the Big Six: Today’s China City Pick
          </h2>
        </div>
        <NuxtLink
          to="/cities/underrated-china-cities/"
          class="editorial-link font-mono text-xs tracking-[0.12em] text-[var(--accent-seal)] uppercase"
        >
          Browse All 20 Regional Cities →
        </NuxtLink>
      </div>

      <DailyCityDispatch />
    </section>

    <!-- Band 4: Interactive Train Route Map -->
    <section
      aria-labelledby="atlas-band-heading"
      class="border-t border-[var(--border-hairline)] py-12 lg:py-16"
    >
      <div class="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div class="space-y-1.5">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            INTERACTIVE TRAIN ROUTE MAP
          </p>
          <h2 id="atlas-band-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            Orienting China’s Major Hubs Before Booking Flights
          </h2>
        </div>
        <NuxtLink
          to="/exhibits/"
          class="editorial-link font-mono text-xs tracking-[0.12em] text-[var(--accent-pine)] uppercase"
        >
          All Interactive Tools →
        </NuxtLink>
      </div>

      <ChinaCorridorOverviewMap />
    </section>

    <!-- Band 5: Seven Essential Attractions (Compact 2-Col Mobile / 3-Col Desktop Grid) -->
    <section
      aria-labelledby="landmarks-essay-heading"
      class="border-t border-[var(--border-hairline)] py-12 lg:py-16"
    >
      <div class="space-y-8">
        <div class="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-6">
          <div class="space-y-1.5">
            <p class="editorial-eyebrow text-[var(--accent-pine)]">
              ATTRACTION GUIDES · TICKETS, GATES &amp; TIMING
            </p>
            <h2 id="landmarks-essay-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
              Seven Essential Sights Across China
            </h2>
          </div>
          <NuxtLink to="/culture/" class="editorial-link font-mono text-xs tracking-[0.12em] text-[var(--accent-seal)] uppercase">
            Culture &amp; Kung Fu Guides →
          </NuxtLink>
        </div>

        <!-- Lead Spread: Forbidden City -->
        <article class="grid gap-6 lg:grid-cols-12 lg:items-start">
          <EditorialPhotoFigure
            class="lg:col-span-7"
            :to="leadForbiddenCity.path"
            :media="{
              src: leadForbiddenCity.plate.src,
              width: leadForbiddenCity.plate.width,
              height: leadForbiddenCity.plate.height,
              alt: leadForbiddenCity.plate.alt,
              caption: leadForbiddenCity.plate.caption,
              badge: leadForbiddenCity.region,
              credit: leadForbiddenCity.plate.credit,
              license: leadForbiddenCity.plate.license,
              sourceUrl: leadForbiddenCity.plate.sourceUrl,
            }"
          />

          <div class="space-y-4 lg:col-span-5 lg:border-l lg:border-[var(--border-hairline)] lg:pl-7">
            <div class="space-y-2">
              <p class="editorial-eyebrow text-[var(--accent-seal)]">
                FEATURED ATTRACTION · {{ leadForbiddenCity.region }}
              </p>
              <h3 class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
                <NuxtLink :to="leadForbiddenCity.path" class="transition-colors hover:text-[var(--accent-seal)]">
                  {{ leadForbiddenCity.name }}
                </NuxtLink>
              </h3>
              <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
                {{ leadForbiddenCity.heroLead }}
              </p>
            </div>

            <div class="flex flex-wrap items-center gap-4 pt-1 text-xs font-semibold">
              <NuxtLink :to="leadForbiddenCity.path" class="editorial-link text-[var(--accent-seal)]">
                Read Attraction Guide →
              </NuxtLink>
              <NuxtLink to="/exhibits/forbidden-city-axis/" class="editorial-link text-[var(--accent-pine)]">
                Interactive Axis Plan →
              </NuxtLink>
            </div>
          </div>
        </article>

        <!-- Compact 2-Col Mobile / 3-Col Desktop Grid for Remaining 6 Sights -->
        <div class="grid grid-cols-2 gap-x-4 gap-y-6 border-t border-[var(--border-hairline)] pt-8 sm:gap-x-6 lg:grid-cols-3">
          <article
            v-for="item in companionLandmarks"
            :key="item.slug"
            class="flex flex-col justify-between gap-2.5"
          >
            <div class="space-y-2">
              <NuxtLink :to="item.path" class="editorial-plate-frame block aspect-[16/10]">
                <img
                  :src="item.plate.src"
                  :alt="item.plate.alt"
                  :width="item.plate.width"
                  :height="item.plate.height"
                  loading="lazy"
                  decoding="async"
                  class="editorial-plate-img h-full w-full object-cover"
                >
              </NuxtLink>
              <p class="font-mono text-[10px] tracking-[0.1em] text-[var(--accent-pine)] uppercase">
                {{ item.region }}
              </p>
              <h3 class="font-serif text-base leading-snug font-normal text-[var(--ink-primary)] sm:text-xl">
                <NuxtLink :to="item.path" class="transition-colors hover:text-[var(--accent-seal)]">
                  {{ item.shortTitle }}
                </NuxtLink>
              </h3>
              <p class="hidden text-xs leading-relaxed text-[var(--ink-secondary)] sm:block">
                {{ item.seo.description }}
              </p>
            </div>
            <NuxtLink :to="item.path" class="editorial-link inline-block text-xs font-semibold text-[var(--accent-seal)]">
              Read Guide →
            </NuxtLink>
          </article>
        </div>
      </div>
    </section>

    <!-- Band 6: Compact Where to Stay + Practical Field Guides Split -->
    <section
      aria-labelledby="logistics-hub-heading"
      class="border-t border-[var(--border-hairline)] py-12 lg:py-16"
    >
      <div class="grid gap-10 lg:grid-cols-12 lg:items-start">
        <!-- Left 5 Cols: Where to Stay in 6 Core Cities -->
        <div class="space-y-4 lg:col-span-5">
          <div class="flex items-baseline justify-between gap-2">
            <div class="space-y-1">
              <p class="editorial-eyebrow text-[var(--accent-pine)]">
                WHERE TO STAY · 6 CORE CITIES
              </p>
              <h2 id="logistics-hub-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
                Neighborhood Hotel Guides
              </h2>
            </div>
            <NuxtLink to="/cities/" class="editorial-link font-mono text-[10px] tracking-[0.1em] text-[var(--accent-seal)] uppercase">
              All Cities →
            </NuxtLink>
          </div>

          <ul class="divide-y divide-[var(--border-hairline)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
            <li v-for="stay in stays" :key="stay.slug">
              <NuxtLink :to="stay.path" class="group flex items-baseline justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-[var(--bg-muted)]/60">
                <div class="space-y-0.5">
                  <p class="font-serif text-lg font-normal text-[var(--ink-primary)] group-hover:text-[var(--accent-seal)]">
                    {{ stay.breadcrumbLabel }}
                  </p>
                  <p class="font-mono text-[10px] tracking-[0.06em] text-[var(--ink-secondary)] uppercase">
                    {{ stay.neighborhoods.map(n => n.name.split(' (')[0]).slice(0, 3).join(' · ') }}
                  </p>
                </div>
                <span class="shrink-0 font-mono text-xs text-[var(--accent-seal)]" aria-hidden="true">→</span>
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Right 7 Cols: 6 Practical Field Guides + eSIM Partner -->
        <div class="space-y-6 lg:col-span-7 lg:border-l lg:border-[var(--border-hairline)] lg:pl-10">
          <div class="flex flex-wrap items-baseline justify-between gap-2">
            <div class="space-y-1">
              <p class="editorial-eyebrow text-[var(--accent-pine)]">
                PRACTICAL FIELD GUIDES
              </p>
              <h2 class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
                Rail, Payments, eSIM, Food &amp; Timing
              </h2>
            </div>
            <NuxtLink to="/guides/" class="editorial-link font-mono text-[10px] tracking-[0.1em] text-[var(--ink-secondary)] uppercase">
              All 6 Guides →
            </NuxtLink>
          </div>

          <ol class="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
            <li
              v-for="(guide, idx) in guides"
              :key="guide.slug"
              class="py-3.5"
            >
              <NuxtLink :to="guide.path" class="group flex items-baseline justify-between gap-4">
                <div class="space-y-0.5">
                  <p class="font-serif text-lg font-normal text-[var(--ink-primary)] group-hover:text-[var(--accent-seal)]">
                    <span class="mr-2 font-mono text-xs text-[var(--accent-seal)]">{{ String(idx + 1).padStart(2, '0') }}</span>
                    {{ guide.breadcrumbLabel }}
                  </p>
                  <p class="hidden text-xs text-[var(--ink-secondary)] sm:block">
                    {{ guide.description }}
                  </p>
                </div>
                <span class="shrink-0 font-mono text-xs text-[var(--accent-pine)]" aria-hidden="true">→</span>
              </NuxtLink>
            </li>
          </ol>

          <AffiliateCard placement-id="home-esim-airalo" page-slug="home" compact />
        </div>
      </div>
    </section>

    <!-- Band 7: Compact Native <details> FAQ -->
    <section
      aria-labelledby="home-faq-heading"
      class="border-t border-[var(--border-hairline)] pt-12 lg:pt-16"
    >
      <div class="grid gap-8 lg:grid-cols-12 lg:items-start">
        <div class="space-y-2 lg:sticky lg:top-8 lg:col-span-4">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            PLANNING FAQ
          </p>
          <h2 id="home-faq-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            Frequently Asked Questions
          </h2>
          <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
            Quick answers on 10-day vs. 14-day pacing, source verification, pre-departure connectivity, and Saved Trip sharing.
          </p>
        </div>

        <div class="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] lg:col-span-8">
          <details
            v-for="(item, index) in faqItems"
            :key="item.question"
            class="group bg-[var(--bg-surface)] px-5 py-4"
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
      </div>
    </section>
  </div>
</template>
