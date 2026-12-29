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

const title = 'ChinaWaybook — Editorial China Travel, Geography & Field Guides'
const description =
  'ChinaWaybook is an English digital magazine and field guide to China travel: high-speed rail corridors, 240h visa tools, interactive SVG exhibits, and stays.'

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
      'Every field guide is audited against primary institutional releases—including China’s National Immigration Administration (NIA), China Railway 12306 schedules, and official palace and park reservation portals—and stamped with its last verification date.',
  },
  {
    question: 'What are the top three things to set up before flying to China?',
    answer:
      'First, verify your visa or 240-hour transit eligibility and book an onward third-country/region ticket if using transit. Second, install a China eSIM with international routing so maps, menu translation, and messaging work on landing. Third, bind two foreign Visa/Mastercards inside Alipay and WeChat Pay.',
  },
  {
    question: 'How does Your Trip Stack work across ChinaWaybook?',
    answer:
      'Select + Save to Trip Stack on any itinerary, landmark dossier, stay district guide, or field manual to pin it into your reading drawer. You can copy a shareable Trip Stack link for travel companions, export a Markdown checklist, or print an offline travel sheet.',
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

const leadLandmark = landmarksBySlug['forbidden-city']!
const portraitPhotos = [
  landmarksBySlug['zhangjiajie']!,
  landmarksBySlug['li-river']!,
]
const southwestEastFeature = [
  landmarksBySlug['chengdu-panda-base']!,
  landmarksBySlug['suzhou-classical-gardens']!,
]
const architecturalPlates = [
  landmarksBySlug['terracotta-army']!,
  landmarksBySlug['great-wall-mutianyu']!,
]

const stays = getAllStays()
const guides = getAllGuides()

const stackedDispatches = [
  {
    index: '01',
    kicker: 'ENTRY COMPLIANCE · 57 COUNTRIES · 65 PORTS',
    title: '240-Hour China Visa-Free Transit Calculator',
    summary: 'Verify eligible nationalities, approved ports across 24 provinces, and your exact next-day 00:00 CST departure cutoff.',
    to: '/tools/240-hour-visa-free-checker/',
    cta: 'Check Eligibility →',
  },
  {
    index: '02',
    kicker: 'INTERACTIVE LEDGER · CNY / USD · ZERO TIPPING',
    title: 'China Daily Budget & High-Speed Rail Fare Estimator',
    summary: 'Model solo vs. couple spend across 6 cities, 3 hotel tiers, 2nd/1st/Business rail cabins, and the 200 RMB Alipay threshold.',
    to: '/exhibits/china-trip-budget-estimator/',
    cta: 'Estimate Trip Cost →',
  },
  {
    index: '03',
    kicker: 'DINING SURVIVAL · FULL-SCREEN CHINESE CARDS',
    title: 'How to Order Food in China: QR Menus, Vegan & Allergies',
    summary: 'Decode table-corner WeChat/Alipay QR menus with built-in translation plus offline show-to-server Chinese dietary cards.',
    to: '/guides/china-food-dietary-qr-ordering/',
    cta: 'Open Dining Guide →',
  },
  {
    index: '04',
    kicker: '14-DAY FLAGSHIP · 5 REGIONS · 350 KM/H RAIL',
    title: '14-Day Grand China Rail Loop (Beijing to Shanghai & Chengdu)',
    summary: 'Unite Beijing, Xi’an, Chengdu’s Giant Panda Base, Li River karst, Shanghai, and Suzhou gardens on one coherent overland track.',
    to: '/itineraries/14-day-grand-china/',
    cta: 'Read 14-Day Loop →',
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
    <!-- Band 1: Asymmetric 7-Col Lead Story + 5-Col Stacked Dispatches -->
    <section aria-labelledby="lead-dispatch-heading" class="pb-20 lg:pb-24">
      <div class="grid gap-12 lg:grid-cols-12 lg:items-start">
        <!-- 7-Col Lead Story -->
        <article class="space-y-6 lg:col-span-7">
          <figure class="space-y-3">
            <NuxtLink :to="classicItinerary.path" class="editorial-plate-frame block aspect-[16/10]">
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
                {{ corridorPlate.plateNumber }} · VERIFIED DEC 2026
              </span>
            </figcaption>
          </figure>

          <div class="space-y-4">
            <p class="editorial-eyebrow text-[var(--accent-seal)]">
              LEAD DISPATCH · ISSUE 01 · BEIJING 39.9°N — GUILIN 24.9°N
            </p>

            <h1 id="lead-dispatch-heading" class="font-serif text-4xl font-normal tracking-[-0.025em] text-[var(--ink-primary)] sm:text-5xl">
              Reading China by Rail, Courtyard &amp; Terrain
            </h1>

            <p class="editorial-prose text-[var(--ink-secondary)]">
              Independent English field dossiers covering China’s 350 km/h high-speed rail corridors, 240-hour visa-free
              transit windows, architectural landmarks, offline Chinese driver cards, and cashless dining mechanics.
            </p>

            <div class="flex flex-wrap items-center gap-5 pt-2">
              <NuxtLink
                :to="classicItinerary.path"
                class="inline-flex items-center border border-[var(--accent-seal)] bg-[var(--accent-seal)] px-5 py-2.5 text-sm font-semibold text-[var(--bg-surface)] transition-colors hover:bg-[var(--accent-seal-hover)]"
              >
                10-Day Classic Route →
              </NuxtLink>
              <NuxtLink
                :to="grandItinerary.path"
                class="inline-flex items-center border border-[var(--ink-primary)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-seal)] hover:text-[var(--accent-seal)]"
              >
                14-Day Grand Loop →
              </NuxtLink>
              <NuxtLink
                to="/itineraries/"
                class="editorial-link text-sm font-semibold text-[var(--ink-primary)]"
              >
                Compare All 3 Routes
              </NuxtLink>
            </div>
          </div>
        </article>

        <!-- 5-Col Stacked Dispatches -->
        <aside
          aria-label="Featured dispatches and interactive tools"
          class="divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)] lg:col-span-5 lg:border-t-0 lg:border-l lg:pl-10"
        >
          <article
            v-for="(item, idx) in stackedDispatches"
            :key="item.to"
            class="space-y-2"
            :class="idx === 0 ? 'pt-6 pb-6 lg:pt-0' : 'py-6'"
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
    </section>

    <!-- Band 2: Interactive Archival SVG China 7-Hub Corridor Atlas -->
    <section
      aria-labelledby="atlas-band-heading"
      class="border-t border-[var(--border-hairline)] py-20 lg:py-24"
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

    <!-- Band 3: All 6 Zero-WebGL Interactive Exhibits Spotlight -->
    <section
      aria-labelledby="exhibit-spotlight-heading"
      class="border-t border-[var(--border-hairline)] py-20 lg:py-24"
    >
      <div class="grid gap-10 border border-[var(--border-hairline)] bg-[var(--bg-muted)] p-6 sm:p-10 lg:grid-cols-12 lg:items-start lg:p-12">
        <div class="space-y-5 lg:col-span-5">
          <p class="editorial-eyebrow text-[var(--accent-seal)]">
            INTERACTIVE EXHIBITS · 06 ZERO-WEBGL FEATURES
          </p>
          <h2 id="exhibit-spotlight-heading" class="font-serif text-3xl font-normal text-[var(--ink-primary)] sm:text-4xl">
            Architectural Diagrams, Rail Profiles &amp; Budget Ledgers
          </h2>
          <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
            Every interactive feature is drafted in pure vector SVG—loading instantaneously over international mobile
            connections with full static field essays underneath.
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
                Launch →
              </span>
            </NuxtLink>
          </li>
        </ol>
      </div>
    </section>

    <!-- Band 4: 4-Col Sticky Intro + 8-Col Visual Essay Covering All 7 Landmarks -->
    <section
      aria-labelledby="landmarks-essay-heading"
      class="border-t border-[var(--border-hairline)] py-20 lg:py-28"
    >
      <div class="grid gap-12 lg:grid-cols-12 lg:items-start">
        <aside class="space-y-5 lg:sticky lg:top-8 lg:col-span-4">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            CHAPTER 02 · PLACES &amp; ARCHITECTURE
          </p>
          <h2 id="landmarks-essay-heading" class="font-serif text-3xl font-normal text-[var(--ink-primary)] sm:text-4xl">
            Seven Landmark Dossiers Across China
          </h2>
          <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
            Every landmark dossier pairs real morning atmosphere, site topology diagrams, official entry timing windows,
            and one-tap full-screen Chinese taxi cards for arrival gates.
          </p>
          <div class="border-t border-[var(--border-hairline)] pt-4">
            <NuxtLink to="/culture/" class="editorial-link text-sm font-semibold text-[var(--accent-seal)]">
              Open All 7 Culture Dossiers →
            </NuxtLink>
          </div>
        </aside>

        <div class="space-y-14 lg:col-span-8">
          <!-- Essay Lead Frame: Forbidden City Real Dawn Photography (16:10) -->
          <article class="space-y-4">
            <figure class="space-y-2.5">
              <NuxtLink :to="leadLandmark.path" class="editorial-plate-frame block aspect-[16/10]">
                <img
                  :src="leadLandmark.plate.src"
                  :alt="leadLandmark.plate.alt"
                  :width="leadLandmark.plate.width"
                  :height="leadLandmark.plate.height"
                  loading="lazy"
                  decoding="async"
                  class="editorial-plate-img h-full w-full object-cover"
                >
              </NuxtLink>
              <figcaption class="editorial-figure-caption flex flex-wrap items-baseline justify-between gap-2">
                <span>{{ leadLandmark.plate.caption }}</span>
                <span class="editorial-eyebrow text-[var(--ink-secondary)]">{{ leadLandmark.plate.plateNumber }}</span>
              </figcaption>
            </figure>

            <div class="space-y-2.5">
              <p class="editorial-eyebrow text-[var(--accent-pine)]">{{ leadLandmark.region }}</p>
              <h3 class="font-serif text-3xl font-normal text-[var(--ink-primary)]">
                <NuxtLink :to="leadLandmark.path" class="transition-colors hover:text-[var(--accent-seal)]">
                  {{ leadLandmark.name }}
                </NuxtLink>
              </h3>
              <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
                {{ leadLandmark.heroLead }}
              </p>
              <NuxtLink :to="leadLandmark.path" class="editorial-link inline-block text-sm font-semibold text-[var(--accent-seal)]">
                Read Forbidden City Field Dossier →
              </NuxtLink>
            </div>
          </article>

          <!-- Paired Editorial Portrait Frames (4:5 Full-Bleed Dawn Photos: Zhangjiajie & Li River) -->
          <div class="grid gap-10 border-t border-[var(--border-hairline)] pt-12 sm:grid-cols-2">
            <article
              v-for="item in portraitPhotos"
              :key="item.slug"
              class="space-y-4"
            >
              <figure class="space-y-2.5">
                <NuxtLink :to="item.path" class="editorial-plate-frame block aspect-[4/5]">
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
                <figcaption class="editorial-figure-caption">
                  {{ item.plate.plateNumber }} — {{ item.region }}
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

          <!-- Southwest & Jiangnan Pair: Chengdu Giant Panda Photo + Suzhou Classical Gardens Plate (16:9) -->
          <div class="grid gap-10 border-t border-[var(--border-hairline)] pt-12 sm:grid-cols-2">
            <article
              v-for="item in southwestEastFeature"
              :key="item.slug"
              class="space-y-4"
            >
              <figure class="space-y-2.5">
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
                <figcaption class="editorial-figure-caption">
                  {{ item.plate.plateNumber }} — {{ item.region }}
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

          <!-- Closing Architectural & Archaeological Plates (16:9 Uncropped: Terracotta Army & Mutianyu Great Wall) -->
          <div class="grid gap-10 border-t border-[var(--border-hairline)] pt-12 sm:grid-cols-2">
            <article
              v-for="item in architecturalPlates"
              :key="item.slug"
              class="space-y-4"
            >
              <figure class="space-y-2.5">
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
                <figcaption class="editorial-figure-caption">
                  {{ item.plate.plateNumber }} — {{ item.region }}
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
        </div>
      </div>
    </section>

    <!-- Band 5: Six-City Corridor Matrix -->
    <section
      aria-labelledby="corridor-table-heading"
      class="border-t border-[var(--border-hairline)] py-20 lg:py-24"
    >
      <div class="space-y-8">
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
      class="border-t border-[var(--border-hairline)] py-20 lg:py-28"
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
      class="border-t border-[var(--border-hairline)] pt-20 lg:pt-28"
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
