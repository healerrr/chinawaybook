<script setup lang="ts">
import { getAllGuides } from '~/utils/content/guides'
import { getItineraryBySlug } from '~/utils/content/itineraries'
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
  'ChinaWaybook is an English digital magazine and field guide to China travel: high-speed rail corridors, 240h visa tools, interactive diagrams, and city stays.'

const faqItems: FaqSchemaItem[] = [
  {
    question: 'Can first-time international visitors see Beijing, Xi’an, Zhangjiajie, and Guilin in 10 days?',
    answer:
      'Yes. Linking these four stops north-to-south by high-speed rail and one short connector leg fits cleanly inside a 10-day itinerary—and aligns with China’s 240-hour visa-free transit window when you enter from one country and depart onward to a third country or region such as Hong Kong.',
  },
  {
    question: 'What if I have two full weeks and want to add Chengdu pandas, Shanghai, and Suzhou?',
    answer:
      'Use our 14-Day Grand China Rail Loop connecting Beijing, Xi’an, Chengdu, Guilin/Yangshuo, Shanghai, and a 25-minute Suzhou bullet-train day trip. Because 14 days exceeds the 240-hour transit limit, it suits 30-day visa-free passports or standard L tourist visas.',
  },
  {
    question: 'How does ChinaWaybook verify visa-free transit, rail schedules, and museum access rules?',
    answer:
      'Every field guide is audited by our editorial desk against primary institutional releases—including China’s National Immigration Administration (NIA), China Railway 12306 schedules, and official palace and park reservation portals—and stamped with its last verification date.',
  },
  {
    question: 'What are the top three things to set up before flying to China?',
    answer:
      'First, verify your visa or 240-hour transit eligibility and book an onward third-country/region ticket if using transit. Second, install a China eSIM with international routing so maps, menu translation, and messaging work on landing. Third, bind two foreign Visa/Mastercards inside Alipay and WeChat Pay.',
  },
  {
    question: 'How does Saved Trip work across ChinaWaybook?',
    answer:
      'Select + Save to Trip on any itinerary, landmark dossier, budget estimate, stay guide, or field manual to pin it into your Saved Trip drawer. Open Saved Trip anytime to copy a shareable link for travel companions, export a Markdown checklist, or print an offline travel sheet.',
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

const corridorPlate = getEditorialPlate('china-macro')
const classicItinerary = getItineraryBySlug('10-day-classic-china')
const grandItinerary = getItineraryBySlug('14-day-grand-china')

const landmarksBySlug = Object.fromEntries(
  getAllLandmarks().map(landmark => [
    landmark.slug,
    {
      ...landmark,
      plate: getEditorialPlate(landmark.plateId),
    },
  ]),
)

// Strict FIG. 02 -> FIG. 08 sequential pairing
const leadForbiddenCity = landmarksBySlug['forbidden-city']! // FIG. 02
const companionTerracotta = landmarksBySlug['terracotta-army']! // FIG. 03
const naturePair = [
  landmarksBySlug['zhangjiajie']!, // FIG. 04
  landmarksBySlug['li-river']!, // FIG. 05
]
const regionalTrio = [
  landmarksBySlug['chengdu-panda-base']!, // FIG. 06
  landmarksBySlug['suzhou-classical-gardens']!, // FIG. 07
  landmarksBySlug['great-wall-mutianyu']!, // FIG. 08
]

const stays = getAllStays()
const guides = getAllGuides()

const stackedDispatches = [
  {
    index: '01',
    kicker: 'PRE-FLIGHT TRACKER · 10 INTERACTIVE STEPS',
    title: 'Before You Fly: Alipay, eSIM, 3C Power Banks & Offline Prep',
    summary: 'Check off visa verification, dual foreign cards in Alipay, international-routed eSIMs, and CAAC battery rules with saved progress.',
    to: '/guides/china-travel-apps-checklist/#preflight-checklist',
    cta: 'Open Checklist →',
  },
  {
    index: '02',
    kicker: 'ENTRY COMPLIANCE · 57 TRANSIT · 50 UNILATERAL',
    title: '240-Hour Transit & 30-Day Visa-Free Calculator',
    summary: 'Triage 30-day round-trip visa-free eligibility vs. 240h third-country transit across 65 ports and optional exit timestamps.',
    to: '/tools/240-hour-visa-free-checker/',
    cta: 'Check Entry Rules →',
  },
  {
    index: '03',
    kicker: 'OFFLINE UTILITY · 1080×1440 PNG EXPORT',
    title: 'Custom Chinese Hotel, Taxi & Severe Allergy Cards',
    summary: 'Paste your hotel’s Chinese address or pick verified peanut/celiac cards and export crisp offline PNGs to phone Photos.',
    to: '/tools/chinese-phrase-cards/',
    cta: 'Make Offline Cards →',
  },
  {
    index: '04',
    kicker: 'DAILY DISPATCH · 20 REGIONAL RAIL CITIES',
    title: '20 Underrated Chinese Cities by High-Speed Rail',
    summary: 'Explore Jingdezhen kilns, Quanzhou alleys, Datong grottoes, Dali lakes, and Chongqing—with HSR times and 240h checks.',
    to: '/cities/underrated-china-cities/',
    cta: 'Explore 20-City Atlas →',
  },
] as const

const quickToolDock = [
  {
    num: '01',
    kicker: 'ENTRY & VISA',
    title: '240h Transit & 30-Day Checker',
    note: '57 transit + 50 unilateral countries',
    to: '/tools/240-hour-visa-free-checker/',
  },
  {
    num: '02',
    kicker: 'COST & RAIL',
    title: 'Trip Budget & Rail Calculator',
    note: 'CNY/USD tiers + live city stays',
    to: '/exhibits/china-trip-budget-estimator/',
  },
  {
    num: '03',
    kicker: 'OFFLINE PNG',
    title: 'Chinese Phrase & Hotel Cards',
    note: 'Export 1080×1440 PNG to Photos',
    to: '/tools/chinese-phrase-cards/',
  },
  {
    num: '04',
    kicker: 'PAYMENTS & DATA',
    title: 'Alipay, WeChat & eSIM Setup',
    note: 'Foreign cards + 200 RMB rule',
    to: '/guides/alipay-wechat-pay-setup/',
  },
] as const

const airportQuickLinks = [
  { codes: 'PEK / PKX', city: 'Beijing', note: 'Express ¥25–35', to: '/first-day/#pek' },
  { codes: 'PVG / SHA', city: 'Shanghai', note: 'Maglev / Line 2', to: '/first-day/#pvg' },
  { codes: 'CAN', city: 'Guangzhou', note: 'Metro Line 3', to: '/first-day/#can' },
  { codes: 'TFU', city: 'Chengdu', note: 'Line 18 Express', to: '/first-day/#tfu' },
  { codes: 'XIY', city: 'Xi’an', note: 'Line 14 → HSR', to: '/first-day/#xiy' },
  { codes: 'WKL', city: 'HK Rail Port', note: 'Co-Located CIQ', to: '/first-day/#wkl' },
] as const

const needHelpSolvers = [
  {
    tag: 'CONNECTIVITY',
    question: 'No Chinese Phone Number?',
    answer: 'Use airport passport Wi-Fi kiosks + pre-installed international eSIM.',
    to: '/first-day/#first-60-minutes',
  },
  {
    tag: 'PAYMENTS',
    question: 'Foreign Card Not Linking?',
    answer: 'Verify passport at home, bind 2 cards, and watch the 200 RMB tier.',
    to: '/guides/alipay-wechat-pay-setup/',
  },
  {
    tag: 'LATE ARRIVAL',
    question: 'Landing After Midnight?',
    answer: 'Metro cutoffs, official metered taxi queues & DiDi via Alipay.',
    to: '/first-day/#airport-picker',
  },
  {
    tag: 'BULLET TRAINS',
    question: 'How to Board High-Speed Rail?',
    answer: '15-day release clocks and foreign-passport manual/e-ticket lanes.',
    to: '/guides/china-high-speed-rail/',
  },
  {
    tag: 'DINING SAFETY',
    question: 'Severe Allergies or Celiac?',
    answer: 'Save offline PNG peanut/nut cross-contact & strict gluten-free cards.',
    to: '/tools/chinese-phrase-cards/',
  },
  {
    tag: 'HOTLINES',
    question: 'Emergency & NIA 12367 Help',
    answer: 'Police 110, Ambulance 120, and 24/7 English NIA hotline 12367.',
    to: '/first-day/#emergency-numbers',
  },
] as const

const exhibitIndex = [
  { num: '01', title: 'Forbidden City 1,450 m Central Axis', to: '/exhibits/forbidden-city-axis/' },
  { num: '02', title: '2,120 km High-Speed Rail Elevation Profile', to: '/exhibits/china-rail-corridor/' },
  { num: '03', title: 'Terracotta Army Vaults & 08:30 Loop', to: '/exhibits/terracotta-vaults/' },
  { num: '04', title: '12-Month Climate & Golden Week Matrix', to: '/exhibits/china-climate-calendar/' },
  { num: '05', title: 'China Trip Budget & Rail Fare Estimator', to: '/exhibits/china-trip-budget-estimator/' },
  { num: '06', title: 'Siheyuan Courtyard & Dou-Gong Timber Anatomy', to: '/exhibits/chinese-courtyard-anatomy/' },
] as const

const corridorSummaryRows = [
  {
    stop: 'Beijing · Forbidden City & Great Wall',
    nights: '3 Nights',
    terrain: 'Imperial Axis & Ming Ridge',
    railLeg: 'Start (PEK / PKX Arrival)',
    landmarkTo: '/landmarks/forbidden-city/',
    stayTo: '/stays/beijing-where-to-stay/',
    stayLabel: 'Beijing Stays',
  },
  {
    stop: 'Xi’an · Terracotta Army',
    nights: '2 Nights',
    terrain: 'Subterranean Qin Vaults',
    railLeg: '4h 25m HSR from Beijing West',
    landmarkTo: '/landmarks/terracotta-army/',
    stayTo: '/stays/xian-where-to-stay/',
    stayLabel: 'Xi’an Stays',
  },
  {
    stop: 'Chengdu · Giant Panda Base',
    nights: '3 Nights',
    terrain: 'Sichuan Bamboo Basin & Teahouses',
    railLeg: '3h 25m HSR from Xi’an North',
    landmarkTo: '/landmarks/chengdu-panda-base/',
    stayTo: '/stays/chengdu-where-to-stay/',
    stayLabel: 'Chengdu Stays',
  },
  {
    stop: 'Zhangjiajie · Wulingyuan',
    nights: '2 Nights',
    terrain: '3,000+ Quartz-Sandstone Pillars',
    railLeg: 'Flight from Xi’an or Rail Connector',
    landmarkTo: '/landmarks/zhangjiajie/',
    stayTo: '/stays/zhangjiajie-where-to-stay/',
    stayLabel: 'Zhangjiajie Stays',
  },
  {
    stop: 'Guilin & Yangshuo · Li River',
    nights: '2–3 Nights',
    terrain: '83 km Limestone Karst Waterway',
    railLeg: '6h HSR from Chengdu / Zhangjiajie',
    landmarkTo: '/landmarks/li-river/',
    stayTo: '/stays/guilin-yangshuo-where-to-stay/',
    stayLabel: 'Guilin Stays',
  },
  {
    stop: 'Shanghai & Suzhou Gardens',
    nights: '3 Nights',
    terrain: 'Yangtze Delta & Jiangnan Canals',
    railLeg: '25 min G-Train Shanghai ↔ Suzhou',
    landmarkTo: '/landmarks/suzhou-classical-gardens/',
    stayTo: '/stays/shanghai-where-to-stay/',
    stayLabel: 'Shanghai Stays',
  },
]
</script>

<template>
  <div>
    <!-- Band 1: Above-the-Fold Editorial Headline + Primary CTAs + Lead Plate (7/5 Split) -->
    <section aria-labelledby="lead-dispatch-heading" class="pb-16 lg:pb-24">
      <div class="grid gap-10 lg:grid-cols-12 lg:items-start">
        <!-- 7-Col Lead Story (Headline & CTAs Immediately Visible Above the Fold) -->
        <article class="space-y-6 lg:col-span-7">
          <div class="space-y-4">
            <p class="editorial-eyebrow text-[var(--accent-seal)]">
              INDEPENDENT CHINA FIELD GUIDE · ISSUE 01 · VERIFIED DEC 2026
            </p>

            <h1 id="lead-dispatch-heading" class="font-serif text-4xl font-normal tracking-[-0.025em] text-[var(--ink-primary)] sm:text-5xl">
              Plan Your First Trip to China
            </h1>

            <p class="font-serif text-xl italic text-[var(--ink-primary)]">
              Reading China by Rail, Courtyard &amp; Terrain.
            </p>

            <p class="editorial-prose text-[var(--ink-secondary)]">
              Before you fly: check 240-hour transit or 30-day visa-free entry, set up Alipay and eSIMs, model CNY/USD
              rail budgets, and save offline PNG hotel cards. Already landed? Jump straight to airport transit.
            </p>

            <div class="flex flex-wrap items-center gap-3 pt-1">
              <NuxtLink
                to="/guides/china-travel-apps-checklist/#preflight-checklist"
                class="inline-flex items-center border border-[var(--accent-seal)] bg-[var(--accent-seal)] px-5 py-2.5 text-sm font-semibold text-[var(--bg-surface)] transition-colors hover:bg-[var(--accent-seal-hover)]"
              >
                Before You Fly Checklist →
              </NuxtLink>
              <NuxtLink
                to="/first-day/"
                class="inline-flex items-center border border-[var(--ink-primary)] bg-[var(--ink-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--bg-surface)] transition-colors hover:border-[var(--accent-pine)] hover:bg-[var(--accent-pine)]"
              >
                I’ve Just Landed →
              </NuxtLink>
              <NuxtLink
                to="/itineraries/"
                class="inline-flex items-center border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-seal)] hover:text-[var(--accent-seal)]"
              >
                Compare 7-, 10- &amp; 14-Day Routes
              </NuxtLink>
            </div>
          </div>

          <figure class="space-y-2.5 pt-2">
            <NuxtLink :to="classicItinerary.path" class="editorial-plate-frame block aspect-[16/9]">
              <img
                :src="corridorPlate.src"
                :alt="corridorPlate.alt"
                :width="corridorPlate.width"
                :height="corridorPlate.height"
                fetchpriority="high"
                decoding="async"
                class="editorial-plate-img h-full w-full object-cover"
              >
            </NuxtLink>
            <figcaption class="editorial-figure-caption flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <span>{{ corridorPlate.caption }}</span>
              <span class="editorial-eyebrow shrink-0 text-[var(--ink-secondary)]">
                {{ corridorPlate.plateNumber }} · 2,100 KM
              </span>
            </figcaption>
          </figure>
        </article>

        <!-- 5-Col Stacked Planning Tools & Dispatches -->
        <aside
          aria-label="Featured planning tools and dispatches"
          class="divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)] lg:col-span-5 lg:border-t-0 lg:border-l lg:pl-10"
        >
          <article
            v-for="(item, idx) in stackedDispatches"
            :key="item.to"
            class="space-y-2"
            :class="idx === 0 ? 'pt-6 pb-5 lg:pt-0' : 'py-5'"
          >
            <p class="editorial-eyebrow text-[var(--accent-pine)]">
              {{ item.index }} · {{ item.kicker }}
            </p>
            <h2 class="font-serif text-xl font-normal leading-snug text-[var(--ink-primary)] sm:text-2xl">
              <NuxtLink :to="item.to" class="transition-colors hover:text-[var(--accent-seal)]">
                {{ item.title }}
              </NuxtLink>
            </h2>
            <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
              {{ item.summary }}
            </p>
            <div class="pt-0.5">
              <NuxtLink :to="item.to" class="editorial-link text-xs font-semibold text-[var(--accent-seal)]">
                {{ item.cta }}
              </NuxtLink>
            </div>
          </article>
        </aside>
      </div>

      <!-- High-Frequency 4-Tile Travel Tool Dock (Directly Below Hero) -->
      <div class="mt-10 border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
        <div class="grid divide-y divide-[var(--border-hairline)] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          <NuxtLink
            v-for="tool in quickToolDock"
            :key="tool.num"
            :to="tool.to"
            class="group flex flex-col justify-between gap-2.5 border-b border-[var(--border-hairline)] p-5 transition-colors hover:bg-[var(--bg-muted)]/60 sm:odd:border-r lg:border-b-0 lg:odd:border-r-0"
          >
            <div class="space-y-1.5">
              <p class="editorial-eyebrow flex items-center justify-between text-[var(--accent-pine)]">
                <span>{{ tool.num }} · {{ tool.kicker }}</span>
                <span class="text-[var(--accent-seal)] transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true">→</span>
              </p>
              <h2 class="font-serif text-lg font-normal text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-seal)]">
                {{ tool.title }}
              </h2>
            </div>
            <p class="text-xs text-[var(--ink-secondary)]">
              {{ tool.note }}
            </p>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Band 1.5: Just Landed Airport Strip + Need Help? Quick-Fix Desk -->
    <section aria-labelledby="need-help-heading" class="space-y-10 border-t border-[var(--border-hairline)] py-16 lg:py-20">
      <!-- Where Are You Landing? 6-Airport Quick Strip -->
      <div class="space-y-4">
        <div class="flex flex-wrap items-baseline justify-between gap-3">
          <div class="space-y-1">
            <p class="editorial-eyebrow text-[var(--accent-seal)]">
              ALREADY LANDED OR PLANNING ARRIVAL?
            </p>
            <h2 class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
              Pick Your Landing Airport or Rail Port
            </h2>
          </div>
          <NuxtLink to="/first-day/" class="editorial-link text-sm font-semibold text-[var(--accent-pine)]">
            Open Full Arrival Hub →
          </NuxtLink>
        </div>

        <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          <NuxtLink
            v-for="hub in airportQuickLinks"
            :key="hub.codes"
            :to="hub.to"
            class="exhibition-card group flex flex-col justify-between gap-2 p-4 transition-colors hover:border-[var(--accent-seal)]"
          >
            <div>
              <p class="font-mono text-[11px] font-medium tracking-[0.1em] text-[var(--accent-seal)] uppercase">
                {{ hub.codes }}
              </p>
              <p class="mt-1 font-serif text-lg font-normal text-[var(--ink-primary)] group-hover:text-[var(--accent-seal)]">
                {{ hub.city }}
              </p>
            </div>
            <p class="font-mono text-[10px] tracking-[0.06em] text-[var(--ink-secondary)]">
              {{ hub.note }} →
            </p>
          </NuxtLink>
        </div>
      </div>

      <!-- Need Help? 6 Practical Anxiety Solvers -->
      <div class="space-y-4 border-t border-[var(--border-hairline)] pt-10">
        <div class="space-y-1">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            NEED HELP? · INSTANT TROUBLESHOOTING
          </p>
          <h2 id="need-help-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            Solve the Six Biggest First-Trip Friction Points
          </h2>
        </div>

        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <NuxtLink
            v-for="item in needHelpSolvers"
            :key="item.question"
            :to="item.to"
            class="exhibition-card group flex flex-col justify-between gap-2.5 p-5 transition-colors hover:border-[var(--accent-pine)]"
          >
            <div class="space-y-1.5">
              <p class="editorial-eyebrow text-[var(--accent-pine)]">
                {{ item.tag }}
              </p>
              <h3 class="font-serif text-xl font-normal text-[var(--ink-primary)] group-hover:text-[var(--accent-seal)]">
                {{ item.question }}
              </h3>
              <p class="text-xs leading-relaxed text-[var(--ink-secondary)]">
                {{ item.answer }}
              </p>
            </div>
            <span class="font-mono text-[11px] tracking-[0.08em] text-[var(--accent-seal)] uppercase">
              Solve Now →
            </span>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Band 2: Daily China City Dispatch (Immediately Below Hero) -->
    <section
      aria-labelledby="daily-dispatch-band-heading"
      class="border-t border-[var(--border-hairline)] py-16 lg:py-24"
    >
      <div class="mb-8 grid gap-4 lg:grid-cols-12 lg:items-end">
        <div class="space-y-2 lg:col-span-8">
          <p class="editorial-eyebrow text-[var(--accent-seal)]">
            DAILY DISPATCH · 20 REGIONAL CITIES BY RAIL
          </p>
          <h2 id="daily-dispatch-band-heading" class="font-serif text-3xl font-normal text-[var(--ink-primary)] sm:text-4xl">
            Beyond the Big Six: Today’s China City Pick
          </h2>
        </div>
        <div class="space-y-2 lg:col-span-4 lg:text-right">
          <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
            A new lesser-known destination every day with exact bullet-train times, 240-hour transit checks, and offline Chinese station cards.
          </p>
          <NuxtLink
            to="/cities/underrated-china-cities/"
            class="editorial-link inline-block font-mono text-xs tracking-[0.12em] text-[var(--accent-seal)] uppercase"
          >
            Open Complete 20-City Atlas →
          </NuxtLink>
        </div>
      </div>

      <DailyCityDispatch />
    </section>

    <!-- Band 2B: Interactive China 7-Hub Corridor Atlas -->
    <section
      aria-labelledby="atlas-band-heading"
      class="border-t border-[var(--border-hairline)] py-16 lg:py-24"
    >
      <div class="mb-8 grid gap-4 lg:grid-cols-12 lg:items-end">
        <div class="space-y-2 lg:col-span-8">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            CHAPTER 01 · GEOGRAPHIC ORIENTATION
          </p>
          <h2 id="atlas-band-heading" class="font-serif text-3xl font-normal text-[var(--ink-primary)] sm:text-4xl">
            Orienting China’s Major Hubs Before Booking Flights
          </h2>
        </div>
        <p class="text-sm leading-relaxed text-[var(--ink-secondary)] lg:col-span-4">
          Filter by trip length and select any hub below to inspect direct bullet-train times, 240-hour transit
          eligibility, and city stay guides.
        </p>
      </div>

      <ChinaCorridorOverviewMap />
    </section>

    <!-- Band 3: All 6 Interactive Visual Exhibits Spotlight -->
    <section
      aria-labelledby="exhibit-spotlight-heading"
      class="border-t border-[var(--border-hairline)] py-16 lg:py-24"
    >
      <div class="grid gap-10 border border-[var(--border-hairline)] bg-[var(--bg-muted)] p-6 sm:p-10 lg:grid-cols-12 lg:items-start lg:p-12">
        <div class="space-y-5 lg:col-span-5">
          <p class="editorial-eyebrow text-[var(--accent-seal)]">
            INTERACTIVE EXHIBITS · 06 VISUAL PLANNING TOOLS
          </p>
          <h2 id="exhibit-spotlight-heading" class="font-serif text-3xl font-normal text-[var(--ink-primary)] sm:text-4xl">
            Architectural Diagrams, Rail Profiles &amp; Budget Ledgers
          </h2>
          <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
            Explore palace elevations, bullet-train mountain passes, seasonal weather windows, and daily CNY/USD cost
            breakdowns—designed for instant loading on mobile travel connections.
          </p>
          <div class="pt-1">
            <NuxtLink
              to="/exhibits/"
              class="inline-flex items-center border border-[var(--ink-primary)] bg-[var(--ink-primary)] px-4 py-2 text-sm font-semibold text-[var(--bg-surface)] transition-colors hover:border-[var(--accent-seal)] hover:bg-[var(--accent-seal)]"
            >
              Browse All 6 Exhibits + Visa Tool →
            </NuxtLink>
          </div>
        </div>

        <ol class="grid gap-3 sm:grid-cols-2 lg:col-span-7">
          <li
            v-for="ex in exhibitIndex"
            :key="ex.to"
            class="exhibition-card p-4 transition-colors hover:border-[var(--accent-seal)]"
          >
            <NuxtLink :to="ex.to" class="group flex h-full flex-col justify-between gap-3">
              <div class="space-y-1.5">
                <p class="editorial-eyebrow text-[var(--accent-pine)]">
                  EXHIBIT {{ ex.num }}
                </p>
                <p class="font-serif text-lg font-normal leading-snug text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-seal)]">
                  {{ ex.title }}
                </p>
              </div>
              <span class="font-mono text-[11px] tracking-[0.12em] text-[var(--accent-seal)] uppercase">
                Open →
              </span>
            </NuxtLink>
          </li>
        </ol>
      </div>
    </section>

    <!-- Band 4: Seven Landmark Dossiers in Strict Sequential Order (FIG. 02 → FIG. 08, Zero Dead Space) -->
    <section
      aria-labelledby="landmarks-essay-heading"
      class="border-t border-[var(--border-hairline)] py-16 lg:py-24"
    >
      <div class="space-y-12">
        <div class="grid gap-6 border-b border-[var(--border-hairline)] pb-8 lg:grid-cols-12 lg:items-end">
          <div class="space-y-2 lg:col-span-8">
            <p class="editorial-eyebrow text-[var(--accent-pine)]">
              CHAPTER 02 · PLACES, ARCHITECTURE &amp; LANDSCAPE
            </p>
            <h2 id="landmarks-essay-heading" class="font-serif text-3xl font-normal text-[var(--ink-primary)] sm:text-4xl">
              Seven Landmark Dossiers Across China
            </h2>
            <p class="max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
              Every dossier pairs morning crowd-timing windows, gate orientation schematics, and one-tap full-screen
              Chinese driver cards.
            </p>
          </div>
          <div class="lg:col-span-4 lg:text-right">
            <NuxtLink to="/culture/" class="editorial-link font-mono text-xs tracking-[0.12em] text-[var(--accent-seal)] uppercase">
              Open Complete Culture Archive →
            </NuxtLink>
          </div>
        </div>

        <!-- Row 1 (7/5 Asymmetric Split): FIG. 02 Forbidden City + FIG. 03 Terracotta Army -->
        <div class="grid gap-10 lg:grid-cols-12 lg:items-start">
          <article class="space-y-3.5 lg:col-span-7">
            <figure class="space-y-2">
              <NuxtLink :to="leadForbiddenCity.path" class="editorial-plate-frame block aspect-[16/9]">
                <img
                  :src="leadForbiddenCity.plate.src"
                  :alt="leadForbiddenCity.plate.alt"
                  :width="leadForbiddenCity.plate.width"
                  :height="leadForbiddenCity.plate.height"
                  loading="lazy"
                  decoding="async"
                  class="editorial-plate-img h-full w-full object-cover"
                >
              </NuxtLink>
              <figcaption class="editorial-figure-caption flex items-baseline justify-between gap-2">
                <span>{{ leadForbiddenCity.plate.caption }}</span>
                <span class="editorial-eyebrow shrink-0 text-[var(--ink-secondary)]">{{ leadForbiddenCity.plate.plateNumber }}</span>
              </figcaption>
            </figure>
            <div class="space-y-2">
              <p class="editorial-eyebrow text-[var(--accent-pine)]">{{ leadForbiddenCity.region }}</p>
              <h3 class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
                <NuxtLink :to="leadForbiddenCity.path" class="transition-colors hover:text-[var(--accent-seal)]">
                  {{ leadForbiddenCity.name }}
                </NuxtLink>
              </h3>
              <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
                {{ leadForbiddenCity.seo.description }}
              </p>
              <NuxtLink :to="leadForbiddenCity.path" class="editorial-link inline-block text-xs font-semibold text-[var(--accent-seal)]">
                Read Forbidden City Dossier →
              </NuxtLink>
            </div>
          </article>

          <article class="space-y-3.5 lg:col-span-5">
            <figure class="space-y-2">
              <NuxtLink :to="companionTerracotta.path" class="editorial-plate-frame block aspect-[16/9]">
                <img
                  :src="companionTerracotta.plate.src"
                  :alt="companionTerracotta.plate.alt"
                  :width="companionTerracotta.plate.width"
                  :height="companionTerracotta.plate.height"
                  loading="lazy"
                  decoding="async"
                  class="editorial-plate-img h-full w-full object-cover"
                >
              </NuxtLink>
              <figcaption class="editorial-figure-caption flex items-baseline justify-between gap-2">
                <span>{{ companionTerracotta.region }}</span>
                <span class="editorial-eyebrow shrink-0 text-[var(--ink-secondary)]">{{ companionTerracotta.plate.plateNumber }}</span>
              </figcaption>
            </figure>
            <div class="space-y-2">
              <p class="editorial-eyebrow text-[var(--accent-pine)]">{{ companionTerracotta.region }}</p>
              <h3 class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
                <NuxtLink :to="companionTerracotta.path" class="transition-colors hover:text-[var(--accent-seal)]">
                  {{ companionTerracotta.shortTitle }}
                </NuxtLink>
              </h3>
              <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
                {{ companionTerracotta.seo.description }}
              </p>
              <NuxtLink :to="companionTerracotta.path" class="editorial-link inline-block text-xs font-semibold text-[var(--accent-seal)]">
                Read Terracotta Army Dossier →
              </NuxtLink>
            </div>
          </article>
        </div>

        <!-- Row 2 (6/6 Landscape Split): FIG. 04 Zhangjiajie + FIG. 05 Li River -->
        <div class="grid gap-10 border-t border-[var(--border-hairline)] pt-12 md:grid-cols-2">
          <article
            v-for="item in naturePair"
            :key="item.slug"
            class="space-y-3.5"
          >
            <figure class="space-y-2">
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
              <figcaption class="editorial-figure-caption flex items-baseline justify-between gap-2">
                <span>{{ item.region }}</span>
                <span class="editorial-eyebrow shrink-0 text-[var(--ink-secondary)]">{{ item.plate.plateNumber }}</span>
              </figcaption>
            </figure>
            <div class="space-y-2">
              <h3 class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
                <NuxtLink :to="item.path" class="transition-colors hover:text-[var(--accent-seal)]">
                  {{ item.shortTitle }}
                </NuxtLink>
              </h3>
              <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
                {{ item.seo.description }}
              </p>
              <NuxtLink :to="item.path" class="editorial-link inline-block text-xs font-semibold text-[var(--accent-seal)]">
                Open Dossier →
              </NuxtLink>
            </div>
          </article>
        </div>

        <!-- Row 3 (4/4/4 Regional Trio): FIG. 06 Chengdu Panda Base + FIG. 07 Suzhou Gardens + FIG. 08 Mutianyu Wall -->
        <div class="grid gap-8 border-t border-[var(--border-hairline)] pt-12 md:grid-cols-3">
          <article
            v-for="item in regionalTrio"
            :key="item.slug"
            class="space-y-3"
          >
            <figure class="space-y-2">
              <NuxtLink :to="item.path" class="editorial-plate-frame block aspect-[16/9]">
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
              <figcaption class="editorial-figure-caption flex items-baseline justify-between gap-2">
                <span>{{ item.region }}</span>
                <span class="editorial-eyebrow shrink-0 text-[var(--ink-secondary)]">{{ item.plate.plateNumber }}</span>
              </figcaption>
            </figure>
            <div class="space-y-1.5">
              <h3 class="font-serif text-xl font-normal text-[var(--ink-primary)]">
                <NuxtLink :to="item.path" class="transition-colors hover:text-[var(--accent-seal)]">
                  {{ item.shortTitle }}
                </NuxtLink>
              </h3>
              <p class="text-xs leading-relaxed text-[var(--ink-secondary)]">
                {{ item.seo.description }}
              </p>
              <NuxtLink :to="item.path" class="editorial-link inline-block text-xs font-semibold text-[var(--accent-seal)]">
                Open Guide →
              </NuxtLink>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Band 5: Six-City Corridor Matrix -->
    <section
      aria-labelledby="corridor-table-heading"
      class="border-t border-[var(--border-hairline)] py-16 lg:py-24"
    >
      <div class="space-y-6">
        <div class="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div class="space-y-2 lg:col-span-8">
            <p class="editorial-eyebrow text-[var(--accent-pine)]">
              CHAPTER 03 · SIX-HUB REFERENCE TABLE
            </p>
            <h2 id="corridor-table-heading" class="font-serif text-3xl font-normal text-[var(--ink-primary)] sm:text-4xl">
              China’s Six Core Rail Hubs at a Glance
            </h2>
          </div>
          <div class="lg:col-span-4 lg:text-right">
            <NuxtLink to="/cities/" class="editorial-link font-mono text-xs tracking-[0.12em] text-[var(--accent-pine)] uppercase">
              Explore All 6 City Basecamps →
            </NuxtLink>
          </div>
        </div>

        <p class="editorial-eyebrow text-[var(--ink-secondary)] md:hidden">
          Swipe table horizontally →
        </p>

        <div class="exhibition-card overflow-x-auto">
          <table class="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr class="border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] font-mono text-[11px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
                <th scope="col" class="px-4 py-3.5 font-medium">Hub &amp; Landmark</th>
                <th scope="col" class="px-4 py-3.5 font-medium">Ideal Nights</th>
                <th scope="col" class="px-4 py-3.5 font-medium">Landscape Character</th>
                <th scope="col" class="px-4 py-3.5 font-medium">Corridor Connection</th>
                <th scope="col" class="px-4 py-3.5 font-medium">Companion Guide</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--border-hairline)]">
              <tr v-for="row in corridorSummaryRows" :key="row.stop" class="bg-[var(--bg-surface)]">
                <th scope="row" class="bg-[var(--bg-surface)] px-4 py-3.5 font-semibold text-[var(--ink-primary)]">
                  <NuxtLink :to="row.landmarkTo" class="editorial-link text-[var(--ink-primary)]">
                    {{ row.stop }}
                  </NuxtLink>
                </th>
                <td class="px-4 py-3.5 font-semibold text-[var(--accent-pine)]">{{ row.nights }}</td>
                <td class="px-4 py-3.5 text-[var(--ink-secondary)]">{{ row.terrain }}</td>
                <td class="px-4 py-3.5 text-[var(--ink-primary)]">{{ row.railLeg }}</td>
                <td class="px-4 py-3.5">
                  <NuxtLink :to="row.stayTo" class="editorial-link text-xs font-semibold text-[var(--accent-seal)]">
                    {{ row.stayLabel }} →
                  </NuxtLink>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- Band 6: Asymmetric 5-Col City Basecamps + 7-Col Numbered Field Guides Ledger -->
    <section
      aria-labelledby="logistics-hub-heading"
      class="border-t border-[var(--border-hairline)] py-16 lg:py-24"
    >
      <div class="grid gap-12 lg:grid-cols-12 lg:items-start">
        <!-- 5-Col City Basecamps -->
        <div class="space-y-6 lg:col-span-5">
          <div class="space-y-2">
            <p class="editorial-eyebrow text-[var(--accent-pine)]">
              CHAPTER 04 · 06 CITY BASECAMPS
            </p>
            <h2 id="logistics-hub-heading" class="font-serif text-3xl font-normal text-[var(--ink-primary)]">
              Neighborhood Stays &amp; Field Logistics
            </h2>
          </div>

          <div class="divide-y divide-[var(--border-hairline)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
            <article
              v-for="stay in stays"
              :key="stay.slug"
              class="space-y-2 p-5"
            >
              <p class="editorial-eyebrow text-[var(--accent-pine)]">
                NEIGHBORHOOD GUIDE · {{ stay.city }}
              </p>
              <h3 class="font-serif text-xl font-normal text-[var(--ink-primary)]">
                <NuxtLink :to="stay.path" class="transition-colors hover:text-[var(--accent-seal)]">
                  {{ stay.breadcrumbLabel }}
                </NuxtLink>
              </h3>
              <p class="text-xs leading-relaxed text-[var(--ink-secondary)]">
                {{ stay.description }}
              </p>
              <div class="pt-0.5">
                <NuxtLink :to="stay.path" class="editorial-link text-xs font-semibold text-[var(--accent-seal)]">
                  Compare Districts →
                </NuxtLink>
              </div>
            </article>
          </div>
        </div>

        <!-- 7-Col Numbered Field Guides Ledger + Connectivity Card -->
        <div class="space-y-10 lg:col-span-7 lg:border-l lg:border-[var(--border-hairline)] lg:pl-10">
          <div class="flex flex-wrap items-baseline justify-between gap-2">
            <p class="editorial-eyebrow text-[var(--accent-pine)]">
              06 OPERATIONAL FIELD GUIDES
            </p>
            <NuxtLink to="/guides/" class="editorial-link font-mono text-[11px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
              All Field Guides →
            </NuxtLink>
          </div>

          <ol class="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
            <li
              v-for="(guide, idx) in guides"
              :key="guide.slug"
              class="grid gap-4 py-6 sm:grid-cols-12"
            >
              <span class="editorial-eyebrow text-[var(--accent-seal)] sm:col-span-2">
                {{ String(idx + 1).padStart(2, '0') }} · {{ guide.articleSection }}
              </span>
              <div class="space-y-2 sm:col-span-10">
                <h3 class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
                  <NuxtLink :to="guide.path" class="transition-colors hover:text-[var(--accent-seal)]">
                    {{ guide.breadcrumbLabel }}
                  </NuxtLink>
                </h3>
                <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {{ guide.description }}
                </p>
                <NuxtLink :to="guide.path" class="editorial-link inline-block text-xs font-semibold text-[var(--accent-seal)]">
                  Read Field Guide →
                </NuxtLink>
              </div>
            </li>
          </ol>

          <AffiliateCard placement-id="home-esim-airalo" page-slug="home" />
        </div>
      </div>
    </section>

    <!-- Band 7: 4-Col Sticky Heading + 8-Col Crawlable Native <details> FAQ -->
    <section
      aria-labelledby="home-faq-heading"
      class="border-t border-[var(--border-hairline)] pt-16 lg:pt-24"
    >
      <div class="grid gap-12 lg:grid-cols-12 lg:items-start">
        <div class="space-y-2 lg:sticky lg:top-8 lg:col-span-4">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            CHAPTER 05 · PLANNING FAQ
          </p>
          <h2 id="home-faq-heading" class="font-serif text-3xl font-normal text-[var(--ink-primary)]">
            Frequently Asked Questions
          </h2>
          <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
            Quick answers on 10-day vs. 14-day pacing, source verification, pre-departure connectivity, and Trip Stack sharing.
          </p>
        </div>

        <div class="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] lg:col-span-8">
          <details
            v-for="(item, index) in faqItems"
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
      </div>
    </section>
  </div>
</template>
