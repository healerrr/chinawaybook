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
  'ChinaWaybook is an English digital magazine and field guide to China travel, offering high-speed rail itineraries, 240-hour transit tools, and city essays.'

const faqItems: FaqSchemaItem[] = [
  {
    question: 'Can first-time international visitors see Beijing, Xi’an, Zhangjiajie, and Guilin in 10 days?',
    answer:
      'Yes. Linking these four stops north-to-south by high-speed rail and one short connector leg fits cleanly inside a 10-day itinerary—and aligns with China’s 240-hour visa-free transit window when you enter from one country and depart onward to a third country or region such as Hong Kong.',
  },
  {
    question: 'How does ChinaWaybook verify visa-free transit, rail schedules, and museum access rules?',
    answer:
      'Every field guide is audited against primary institutional releases—including China’s National Immigration Administration (NIA), China Railway 12306 schedules, and official palace and park reservation portals—and updated on a scheduled review cadence.',
  },
  {
    question: 'What are the top three things to set up before flying to China?',
    answer:
      'First, verify your visa or 240-hour transit eligibility and book an onward third-country/region ticket if using transit. Second, install a China eSIM with international routing so maps, email, and translation work immediately on landing. Third, verify your passport and bind a foreign Visa or Mastercard inside both Alipay and WeChat Pay.',
  },
  {
    question: 'How does Your Trip Stack work across ChinaWaybook?',
    answer:
      'Select + Save to Trip Stack on any itinerary, landmark guide, stay district breakdown, or logistics checklist to pin it to your slide-out Trip Stack drawer. Your reading shortlist is stored privately in your own browser with no account required.',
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
const landmarks = getAllLandmarks().map((landmark) => ({
  ...landmark,
  plate: getEditorialPlate(landmark.plateId),
}))
const leadLandmark = landmarks[0]!
const pairedLandmarks = landmarks.slice(2, 4)
const closingLandmark = landmarks[1]!

const stays = getAllStays()
const guides = getAllGuides()

const stackedDispatches = [
  {
    index: '01',
    kicker: 'INTERACTIVE EXHIBIT · BEIJING 39.9°N',
    title: 'Walking the Forbidden City’s 1,450-Meter Imperial Axis',
    summary: 'Scrub south to north across architectural ridge heights, marble terraces, and midday crowd bottlenecks in pure vector SVG.',
    to: '/exhibits/forbidden-city-axis/',
    cta: 'Launch Exhibit →',
  },
  {
    index: '02',
    kicker: 'ENTRY COMPLIANCE · 57 COUNTRIES · 65 PORTS',
    title: '240-Hour China Visa-Free Transit Calculator',
    summary: 'Verify eligible nationalities, approved entry ports across 24 provinces, and your exact next-day 00:00 CST departure cutoff.',
    to: '/tools/240-hour-visa-free-checker/',
    cta: 'Check Eligibility →',
  },
  {
    index: '03',
    kicker: 'TRANSPORT MANUAL · CHINA RAILWAY 12306',
    title: 'Foreign-Passport High-Speed Rail Boarding Guide',
    summary: 'Exact 15-day release windows, passport e-gate lanes, station security buffers, and second- versus first-class seat layouts.',
    to: '/guides/china-high-speed-rail/',
    cta: 'Read Rail Guide →',
  },
] as const

const corridorSummaryRows = [
  {
    stop: 'Beijing · Forbidden City',
    nights: '3 Nights',
    terrain: 'Imperial Axial Courtyard',
    railLeg: 'Start (PEK / PKX Arrival)',
    landmarkTo: '/landmarks/forbidden-city/',
    stayTo: '/stays/beijing-where-to-stay/',
    stayLabel: 'Beijing Stays',
  },
  {
    stop: 'Xi’an · Terracotta Army',
    nights: '2 Nights',
    terrain: 'Subterranean Excavation Vaults',
    railLeg: '4h 15m–4h 40m HSR from Beijing West',
    landmarkTo: '/landmarks/terracotta-army/',
    stayTo: '/stays/xian-where-to-stay/',
    stayLabel: 'Xi’an Stays',
  },
  {
    stop: 'Zhangjiajie · Wulingyuan',
    nights: '2 Nights',
    terrain: '3,000+ Quartz-Sandstone Pillars',
    railLeg: 'Direct Flight or Scenic Rail Connector',
    landmarkTo: '/landmarks/zhangjiajie/',
    stayTo: '/stays/zhangjiajie-where-to-stay/',
    stayLabel: 'Zhangjiajie Stays',
  },
  {
    stop: 'Guilin & Yangshuo · Li River',
    nights: '3 Nights',
    terrain: '83 km Limestone Karst Waterway',
    railLeg: 'HSR South to Guilin / Hong Kong Exit',
    landmarkTo: '/landmarks/li-river/',
    stayTo: '/stays/guilin-yangshuo-where-to-stay/',
    stayLabel: 'Guilin Stays',
  },
]
</script>

<template>
  <div>
    <!-- Band 1: Asymmetric 7-Col Lead Story + 5-Col Stacked Dispatches -->
    <section aria-labelledby="lead-dispatch-heading" class="pb-20 lg:pb-28">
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
                {{ corridorPlate.plateNumber }} · 2,100 KM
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
              {{ classicItinerary.heroLead }}
            </p>

            <div class="flex flex-wrap items-center gap-6 pt-2">
              <NuxtLink
                :to="classicItinerary.path"
                class="inline-flex items-center border border-[var(--accent-seal)] bg-[var(--accent-seal)] px-5 py-2.5 text-sm font-semibold text-[var(--bg-surface)] transition-colors hover:bg-[var(--accent-seal-hover)]"
              >
                Read the 10-Day Rail Blueprint →
              </NuxtLink>
              <NuxtLink
                to="/itineraries/"
                class="editorial-link text-sm font-semibold text-[var(--ink-primary)]"
              >
                All Itineraries →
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
            class="space-y-2.5"
            :class="idx === 0 ? 'pt-6 pb-7 lg:pt-0' : 'py-7'"
          >
            <p class="editorial-eyebrow text-[var(--accent-pine)]">
              {{ item.index }} · {{ item.kicker }}
            </p>
            <h2 class="font-serif text-2xl font-normal leading-snug text-[var(--ink-primary)]">
              <NuxtLink :to="item.to" class="transition-colors hover:text-[var(--accent-seal)]">
                {{ item.title }}
              </NuxtLink>
            </h2>
            <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
              {{ item.summary }}
            </p>
            <div class="pt-1">
              <NuxtLink :to="item.to" class="editorial-link text-xs font-semibold text-[var(--accent-seal)]">
                {{ item.cta }}
              </NuxtLink>
            </div>
          </article>
        </aside>
      </div>
    </section>

    <!-- Band 2: Interactive Exhibit Spotlight (5-Col Editorial Intro + 7-Col Archival SVG Preview) -->
    <section
      aria-labelledby="exhibit-spotlight-heading"
      class="border-t border-[var(--border-hairline)] py-20 lg:py-28"
    >
      <div class="grid gap-10 border border-[var(--border-hairline)] bg-[var(--bg-muted)] p-6 sm:p-10 lg:grid-cols-12 lg:items-center lg:p-12">
        <div class="space-y-5 lg:col-span-5">
          <p class="editorial-eyebrow text-[var(--accent-seal)]">
            INTERACTIVE ARCHIVE · ZERO-WEBGL EDITION
          </p>
          <h2 id="exhibit-spotlight-heading" class="font-serif text-3xl font-normal text-[var(--ink-primary)] sm:text-4xl">
            The Forbidden City Central Axis, Drawn to Scale
          </h2>
          <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
            Scrub all 1,450 meters from Meridian Gate to Jingshan Hilltop in an interactive vector plan and elevation
            profile. Compare roof-ridge heights against 11:30 tour-group bottlenecks before you walk a single step.
          </p>
          <div class="flex flex-wrap items-center gap-5 pt-2">
            <NuxtLink
              to="/exhibits/forbidden-city-axis/"
              class="inline-flex items-center border border-[var(--ink-primary)] bg-[var(--ink-primary)] px-4 py-2 text-sm font-semibold text-[var(--bg-surface)] transition-colors hover:border-[var(--accent-seal)] hover:bg-[var(--accent-seal)]"
            >
              Open Forbidden City Axis →
            </NuxtLink>
            <NuxtLink
              to="/exhibits/china-rail-corridor/"
              class="editorial-link text-sm font-semibold text-[var(--accent-seal)]"
            >
              2,120 km Rail Profile →
            </NuxtLink>
            <NuxtLink
              to="/exhibits/terracotta-vaults/"
              class="editorial-link text-sm font-semibold text-[var(--accent-pine)]"
            >
              Terracotta Vaults Cutaway →
            </NuxtLink>
          </div>
        </div>

        <div class="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 lg:col-span-7">
          <p class="editorial-eyebrow mb-3 text-[var(--ink-secondary)]">
            SCHEMATIC PREVIEW · SOUTH MERIDIAN GATE → JINGSHAN SUMMIT (+45.7 M)
          </p>
          <svg
            viewBox="0 0 640 190"
            class="h-auto w-full"
            role="img"
            aria-label="Architectural elevation schematic preview of Beijing's Forbidden City from Meridian Gate across the Three Great Halls to Jingshan Hill"
          >
            <line x1="28" y1="150" x2="612" y2="150" stroke="#DDD7CA" stroke-width="1" />
            <line x1="28" y1="74" x2="612" y2="74" stroke="#DDD7CA" stroke-width="0.75" stroke-dasharray="2 4" />
            <!-- Simplified Palace Footprint Silhouettes -->
            <rect x="48" y="88" width="38" height="62" fill="#ECE7DC" stroke="#181A1B" stroke-width="1.1" />
            <rect x="136" y="136" width="34" height="14" fill="#E6ECEA" stroke="#264540" stroke-width="1" />
            <rect x="228" y="84" width="66" height="66" fill="#9E2F26" fill-opacity="0.18" stroke="#9E2F26" stroke-width="1.25" />
            <rect x="358" y="108" width="52" height="42" fill="#ECE7DC" stroke="#181A1B" stroke-width="1.1" />
            <rect x="454" y="122" width="36" height="28" fill="#E6ECEA" stroke="#264540" stroke-width="1" />
            <path d="M 526 150 Q 566 56 606 150 Z" fill="#E6ECEA" stroke="#264540" stroke-width="1.15" />
            <!-- Elevation Curve -->
            <polyline
              points="67,88 153,136 261,84 384,108 472,122 566,64"
              fill="none"
              stroke="#9E2F26"
              stroke-width="1.75"
            />
            <g fill="#9E2F26">
              <circle cx="67" cy="88" r="3.5" />
              <circle cx="153" cy="136" r="3.5" />
              <circle cx="261" cy="84" r="4.5" />
              <circle cx="384" cy="108" r="3.5" />
              <circle cx="472" cy="122" r="3.5" />
              <circle cx="566" cy="64" r="3.5" />
            </g>
            <g fill="#575B5A" font-family="IBM Plex Mono, monospace" font-size="9" text-anchor="middle">
              <text x="67" y="170">01 WUMEN</text>
              <text x="153" y="170">02 BRIDGES</text>
              <text x="261" y="170" fill="#9E2F26">03 GREAT HALLS</text>
              <text x="384" y="170">04 INNER COURT</text>
              <text x="472" y="170">05 GARDEN</text>
              <text x="566" y="170">06 JINGSHAN</text>
            </g>
          </svg>
        </div>
      </div>
    </section>

    <!-- Band 3: 4-Col Sticky Intro + 8-Col Asymmetric Visual Essay -->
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
            Four Signature Corridor Landmarks
          </h2>
          <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
            From Ming imperial courtyards and subterranean Qin vaults to Hunan’s quartz-sandstone needles and the Li
            River karst basin, each dossier pairs site geometry with grounded entry timing.
          </p>
          <div class="border-t border-[var(--border-hairline)] pt-4">
            <NuxtLink to="/culture/" class="editorial-link text-sm font-semibold text-[var(--accent-seal)]">
              View Complete Culture Archive →
            </NuxtLink>
          </div>
        </aside>

        <div class="space-y-14 lg:col-span-8">
          <!-- Essay Lead Frame (16:9 Uncropped Archival Architectural Plate) -->
          <article class="space-y-4">
            <figure class="space-y-2.5">
              <NuxtLink :to="leadLandmark.path" class="editorial-plate-frame block aspect-[16/9]">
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
                Read Field Dossier →
              </NuxtLink>
            </div>
          </article>

          <!-- Paired Editorial Portrait Frames (4:5) -->
          <div class="grid gap-10 border-t border-[var(--border-hairline)] pt-12 sm:grid-cols-2">
            <article
              v-for="item in pairedLandmarks"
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

          <!-- Closing Horizontal Frame (16:9 Uncropped Archaeological Plate) -->
          <article class="space-y-4 border-t border-[var(--border-hairline)] pt-12">
            <figure class="space-y-2.5">
              <NuxtLink :to="closingLandmark.path" class="editorial-plate-frame block aspect-[16/9]">
                <img
                  :src="closingLandmark.plate.src"
                  :alt="closingLandmark.plate.alt"
                  :width="closingLandmark.plate.width"
                  :height="closingLandmark.plate.height"
                  loading="lazy"
                  decoding="async"
                  class="editorial-plate-img h-full w-full object-cover"
                >
              </NuxtLink>
              <figcaption class="editorial-figure-caption flex flex-wrap items-baseline justify-between gap-2">
                <span>{{ closingLandmark.plate.caption }}</span>
                <span class="editorial-eyebrow text-[var(--ink-secondary)]">{{ closingLandmark.plate.plateNumber }}</span>
              </figcaption>
            </figure>

            <div class="space-y-2.5">
              <p class="editorial-eyebrow text-[var(--accent-pine)]">{{ closingLandmark.region }}</p>
              <h3 class="font-serif text-3xl font-normal text-[var(--ink-primary)]">
                <NuxtLink :to="closingLandmark.path" class="transition-colors hover:text-[var(--accent-seal)]">
                  {{ closingLandmark.name }}
                </NuxtLink>
              </h3>
              <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
                {{ closingLandmark.heroLead }}
              </p>
              <NuxtLink :to="closingLandmark.path" class="editorial-link inline-block text-sm font-semibold text-[var(--accent-seal)]">
                Read Terracotta Army Field Guide →
              </NuxtLink>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Band 4: North-to-South Corridor Matrix -->
    <section
      aria-labelledby="corridor-table-heading"
      class="border-t border-[var(--border-hairline)] py-20 lg:py-28"
    >
      <div class="space-y-8">
        <div class="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div class="space-y-2 lg:col-span-8">
            <p class="editorial-eyebrow text-[var(--accent-pine)]">
              CHAPTER 03 · CORRIDOR REFERENCE TABLE
            </p>
            <h2 id="corridor-table-heading" class="font-serif text-3xl font-normal text-[var(--ink-primary)] sm:text-4xl">
              Classic North-to-South Corridor at a Glance
            </h2>
          </div>
          <div class="lg:col-span-4 lg:text-right">
            <NuxtLink to="/cities/" class="editorial-link font-mono text-xs tracking-[0.12em] text-[var(--accent-pine)] uppercase">
              Explore All City Basecamps →
            </NuxtLink>
          </div>
        </div>

        <div class="exhibition-card overflow-x-auto">
          <table class="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr class="border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] font-mono text-[11px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
                <th scope="col" class="px-4 py-3.5 font-medium">Stop &amp; Landmark</th>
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

    <!-- Band 5: Asymmetric 5-Col City Basecamps + 7-Col Numbered Field Guides Ledger -->
    <section
      aria-labelledby="logistics-hub-heading"
      class="border-t border-[var(--border-hairline)] py-20 lg:py-28"
    >
      <div class="grid gap-12 lg:grid-cols-12 lg:items-start">
        <!-- 5-Col City Basecamps -->
        <div class="space-y-6 lg:col-span-5">
          <div class="space-y-2">
            <p class="editorial-eyebrow text-[var(--accent-pine)]">
              CHAPTER 04 · CITY BASECAMPS
            </p>
            <h2 id="logistics-hub-heading" class="font-serif text-3xl font-normal text-[var(--ink-primary)]">
              Neighborhood Stays &amp; Field Logistics
            </h2>
          </div>

          <div class="divide-y divide-[var(--border-hairline)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
            <article
              v-for="stay in stays"
              :key="stay.slug"
              class="space-y-2.5 p-6"
            >
              <p class="editorial-eyebrow text-[var(--accent-pine)]">
                NEIGHBORHOOD GUIDE · {{ stay.city }}
              </p>
              <h3 class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
                <NuxtLink :to="stay.path" class="transition-colors hover:text-[var(--accent-seal)]">
                  {{ stay.breadcrumbLabel }}
                </NuxtLink>
              </h3>
              <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
                {{ stay.description }}
              </p>
              <div class="pt-1">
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
              OPERATIONAL FIELD GUIDES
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

    <!-- Band 6: 4-Col Sticky Heading + 8-Col Crawlable Native <details> FAQ -->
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
            Quick answers on 10-day pacing, source verification, pre-departure connectivity, and local reading lists.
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
