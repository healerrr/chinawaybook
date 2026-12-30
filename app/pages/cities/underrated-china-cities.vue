<script setup lang="ts">
import { computed, ref } from 'vue'
import type { ArticleSidebarMeta, ArticleTocItem } from '~/components/EditorialArticleShell.vue'
import {
  DAILY_CITIES_FAQS,
  DAILY_CITY_REGIONS,
  filterDailyCities,
  getAllDailyCities,
  toDailyCityBilingualCard,
  UNDERRATED_CITIES_PATH,
  UNDERRATED_CITIES_TRIP_STACK,
  type DailyCityEntry,
  type DailyCityRegion,
} from '~/utils/content/daily-cities'
import { getEditorialPhoto } from '~/utils/content/photos'
import type { BilingualCardItem } from '~/utils/content/taxi-cards'
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildFaqPageSchema,
  buildWebPageSchema,
} from '~/utils/seo'

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const siteName = config.public.siteName

const path = UNDERRATED_CITIES_PATH
const title = '20 Underrated Chinese Cities by High-Speed Rail — Atlas'
const description =
  'Explore 20 underrated Chinese cities reachable by rail—from Jingdezhen and Quanzhou to Datong, Dali, and Chongqing—with HSR times and 240h visa rules.'

const huangshanPhoto = getEditorialPhoto('huangshan-mist')

usePageSeo({
  title,
  description,
  path,
  ogType: 'article',
  ogImage: huangshanPhoto.src,
  ogImageAlt: huangshanPhoto.alt,
  jsonLd: [
    buildWebPageSchema({
      type: 'CollectionPage',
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
      imagePath: huangshanPhoto.src,
      datePublished: '2026-12-29',
      dateModified: '2026-12-30',
      section: 'Cities & Rail Atlas',
    }),
    buildFaqPageSchema(DAILY_CITIES_FAQS),
    buildBreadcrumbSchema(siteUrl, [
      { name: 'Home', path: '/' },
      { name: 'Cities', path: '/cities/' },
      { name: '20 Underrated Cities', path },
    ]),
  ],
})

const allCities = getAllDailyCities()
const selectedRegion = ref<DailyCityRegion | 'All'>('All')
const only240h = ref(false)
const activeModalCard = ref<BilingualCardItem | null>(null)

const filteredCities = computed(() =>
  filterDailyCities({
    region: selectedRegion.value,
    only240h: only240h.value,
  }),
)

function openCityStation(city: DailyCityEntry) {
  activeModalCard.value = toDailyCityBilingualCard(city)
}

const toc: ArticleTocItem[] = [
  { id: 'rail-matrix', label: '20-City Rail & 240h Table' },
  { id: 'pairing-strategies', label: 'Linear Corridor Pairings' },
  { id: 'station-traps', label: 'Station Traps & Official Rules' },
  { id: 'faq', label: 'Frequently Asked Questions' },
]

const sidebarMeta: ArticleSidebarMeta[] = [
  { label: 'Curated Cities', value: '20 Regional Stops' },
  { label: '240h Permitted', value: '18 of 20 Cities' },
  { label: 'Regions Covered', value: '5 Distinct Zones' },
  { label: 'Last Audited', value: 'Dec 2026 (NIA / 12306)' },
]

const pairingClusters = [
  {
    code: 'PAIRING 01 · NORTHERN CORRIDOR',
    heading: 'Beijing + Datong (2h HSR) or Xi’an + Luoyang (1h 25m HSR)',
    body: 'Instead of flying across China to chase second-tier history, add Datong north of Beijing for 5th-century Yungang cliff carvings and the Hanging Temple—both legally inside Shanxi’s 240-hour transit zone. Between Beijing and Xi’an, insert a 1-night Luoyang stopover right off Luoyang Longmen HSR Station for illuminated Tang grottoes along the Yi River.',
    to: '/itineraries/10-day-classic-china/',
    cta: 'Compare 10-Day Classic Route →',
  },
  {
    code: 'PAIRING 02 · JIANGNAN CRAFT & MOUNTAINS',
    heading: 'Shanghai + Hangzhou (45m) → Huangshan (2h 40m) → Jingdezhen (45m)',
    body: 'Eastern China’s dense Fuxing network links West Lake tea valleys, Huizhou whitewashed horse-head-wall villages beneath Mount Huangshan, and Jingdezhen’s living porcelain studios on one tight triangle—all 240-hour transit permitted across Zhejiang, Anhui, and Jiangxi’s Jingdezhen zone. Shaoxing adds quiet residential canals 20 minutes from Hangzhou.',
    to: '/stays/shanghai-where-to-stay/',
    cta: 'Read Shanghai Basecamp Guide →',
  },
  {
    code: 'PAIRING 03 · KARST & WESTERN BASINS',
    heading: 'Chengdu + Leshan (50m) + Chongqing (1h 15m) or Zhangjiajie + Fenghuang (55m)',
    body: 'Sichuan and Chongqing share high-frequency intercity trains that let you see the 71-meter Leshan Giant Buddha in a morning and dine above Chongqing’s river confluence by twilight. Further east, western Hunan’s rail extension puts Fenghuang’s wooden stilt-house lanes just 55 minutes south of Zhangjiajie West.',
    to: '/itineraries/14-day-grand-china/',
    cta: 'See 14-Day Grand Rail Loop →',
  },
  {
    code: 'PAIRING 04 · SOUTHEAST COAST & OVERLAND SILK ROAD',
    heading: 'Hong Kong / Shenzhen → Chaozhou (2h 30m) → Xiamen → Quanzhou (25m)',
    body: 'Entering via Hong Kong West Kowloon or Shenzhen opens a warm winter coastal rail arc through Chaoshan beef-hotpot alleys, Gulangyu Island, and Quanzhou’s UNESCO Maritime Silk Road temples—entirely inside Guangdong and Fujian’s 240-hour zones. Save Pingyao (Shanxi) and Dunhuang (Gansu) for 30-day visa-free passports or L-visa trips.',
    to: '/tools/240-hour-visa-free-checker/',
    cta: 'Check 240-Hour Visa Eligibility →',
  },
]
</script>

<template>
  <div class="space-y-16 lg:space-y-20">
    <!-- Breadcrumb + Editorial Masthead -->
    <header class="space-y-6 border-b border-[var(--border-hairline)] pb-12">
      <nav aria-label="Breadcrumb" class="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
        <NuxtLink to="/" class="editorial-link text-[var(--ink-secondary)] hover:text-[var(--accent-seal)]">
          Home
        </NuxtLink>
        <span aria-hidden="true">/</span>
        <NuxtLink to="/cities/" class="editorial-link text-[var(--ink-secondary)] hover:text-[var(--accent-seal)]">
          Cities
        </NuxtLink>
        <span aria-hidden="true">/</span>
        <span class="text-[var(--ink-primary)]">20 Underrated Cities</span>
      </nav>

      <div class="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div class="space-y-4 lg:col-span-8">
          <p class="editorial-eyebrow text-[var(--accent-seal)]">
            REGIONAL RAIL ATLAS · 20 VETTED DESTINATIONS · VERIFIED DEC 2026
          </p>
          <h1 class="font-serif text-4xl font-normal tracking-[-0.025em] text-[var(--ink-primary)] sm:text-5xl">
            20 Underrated Chinese Cities by High-Speed Rail
          </h1>
          <p class="editorial-prose text-[var(--ink-secondary)]">
            Beyond Beijing, Xi’an, Shanghai, Chengdu, Zhangjiajie, and Guilin sits a second tier of porcelain kilns,
            walled merchant towns, highland lakes, and Maritime Silk Road ports—most connected by 20 to 180-minute
            bullet trains and cleared for 240-hour visa-free transit.
          </p>
        </div>

        <div class="space-y-3 lg:col-span-4 lg:text-right">
          <TripStackButton :item="UNDERRATED_CITIES_TRIP_STACK" />
          <p class="font-mono text-[11px] tracking-[0.1em] text-[var(--ink-secondary)] uppercase">
            18 CITIES 240H-PERMITTED · 2 REQUIRE 30-DAY / L-VISA
          </p>
        </div>
      </div>

      <EditorialPhotoFigure
        :priority="true"
        :media="{
          src: huangshanPhoto.src,
          width: huangshanPhoto.width,
          height: huangshanPhoto.height,
          alt: huangshanPhoto.alt,
          caption: huangshanPhoto.caption,
          badge: `${huangshanPhoto.figureNumber} · ${huangshanPhoto.location}`,
          credit: huangshanPhoto.credit,
          license: huangshanPhoto.license,
          sourceUrl: huangshanPhoto.sourceUrl,
        }"
      />
    </header>

    <!-- Band 1: Interactive Daily Rotating City Dispatch -->
    <div id="daily-dispatch" class="scroll-mt-8 space-y-4">
      <div class="flex flex-wrap items-baseline justify-between gap-2">
        <p class="editorial-eyebrow text-[var(--accent-pine)]">
          01 · TODAY’S FEATURED DISPATCH
        </p>
        <p class="text-xs text-[var(--ink-secondary)]">
          Rotates daily at 00:00 China Standard Time (UTC+8) · Use Prev, Next, or Shuffle to inspect any stop
        </p>
      </div>
      <DailyCityDispatch :show-directory-link="false" />
    </div>

    <!-- Band 2: Filterable 20-City Directory Grid -->
    <section
      id="city-directory"
      aria-labelledby="directory-heading"
      class="scroll-mt-8 space-y-8 border-t border-[var(--border-hairline)] pt-14"
    >
      <div class="grid gap-6 lg:grid-cols-12 lg:items-end">
        <div class="space-y-2 lg:col-span-7">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            02 · COMPLETE 20-CITY INDEX
          </p>
          <h2 id="directory-heading" class="font-serif text-3xl font-normal text-[var(--ink-primary)] sm:text-4xl">
            Filter by Region &amp; 240-Hour Transit Eligibility
          </h2>
        </div>
        <div class="lg:col-span-5 lg:text-right">
          <p class="font-mono text-xs tracking-[0.11em] text-[var(--ink-secondary)] uppercase">
            SHOWING <strong class="font-semibold text-[var(--ink-primary)]">{{ filteredCities.length }}</strong> OF {{ allCities.length }} CITIES
          </p>
        </div>
      </div>

      <!-- Tactile 1px Filter Bar -->
      <div class="flex flex-wrap items-center justify-between gap-4 border-y border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3.5 sm:px-5">
        <div class="flex flex-wrap items-center gap-2" role="group" aria-label="Filter cities by geographic region">
          <button
            type="button"
            class="cursor-pointer border px-3 py-1.5 font-mono text-[11px] tracking-[0.1em] uppercase transition-colors"
            :class="
              selectedRegion === 'All'
                ? 'border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--bg-surface)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--accent-seal)] hover:text-[var(--accent-seal)]'
            "
            @click="selectedRegion = 'All'"
          >
            All Regions ({{ allCities.length }})
          </button>

          <button
            v-for="region in DAILY_CITY_REGIONS"
            :key="region"
            type="button"
            class="cursor-pointer border px-3 py-1.5 font-mono text-[11px] tracking-[0.1em] uppercase transition-colors"
            :class="
              selectedRegion === region
                ? 'border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--bg-surface)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--accent-seal)] hover:text-[var(--accent-seal)]'
            "
            @click="selectedRegion = region"
          >
            {{ region }}
          </button>
        </div>

        <label class="inline-flex cursor-pointer items-center gap-2.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink-primary)]">
          <input
            v-model="only240h"
            type="checkbox"
            class="h-3.5 w-3.5 accent-[var(--accent-pine)]"
          >
          <span class="font-mono text-[11px] tracking-[0.08em] uppercase">240h Transit Permitted Only (18)</span>
        </label>
      </div>

      <!-- 2-Column Magazine Index Grid -->
      <div class="grid gap-6 md:grid-cols-2">
        <article
          v-for="city in filteredCities"
          :key="city.id"
          class="exhibition-card flex flex-col justify-between gap-5 p-6"
        >
          <div class="space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
              <span class="editorial-eyebrow text-[var(--accent-pine)]">
                {{ city.index }} · {{ city.region }} · {{ city.province }}
              </span>
              <span
                class="border px-2 py-0.5 font-mono text-[10px] tracking-[0.1em] uppercase"
                :class="
                  city.visa240h === 'permitted'
                    ? 'border-[var(--accent-pine)] bg-[var(--accent-pine-soft)] text-[var(--accent-pine)]'
                    : 'border-[var(--accent-seal)] bg-[var(--accent-seal-soft)] text-[var(--accent-seal)]'
                "
              >
                {{ city.visa240h === 'permitted' ? '240h Permitted' : '30-Day / L-Visa' }}
              </span>
            </div>

            <div class="space-y-1.5">
              <div class="flex flex-wrap items-baseline justify-between gap-2">
                <h3 class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
                  <NuxtLink :to="`/cities/${city.id}/`" class="transition-colors hover:text-[var(--accent-seal)]">
                    {{ city.name }}
                  </NuxtLink>
                  <span class="ml-1.5 font-sans text-base font-normal text-[var(--ink-secondary)]">
                    {{ city.chineseName }}
                  </span>
                </h3>
                <span class="font-mono text-[11px] text-[var(--ink-secondary)]">
                  {{ city.coordinates }}
                </span>
              </div>
              <p class="font-serif text-sm italic text-[var(--ink-primary)]">
                {{ city.tagline }}
              </p>
            </div>

            <EditorialPhotoFigure
              :media="{
                src: city.photo.src,
                width: city.photo.width,
                height: city.photo.height,
                alt: city.photo.alt,
                caption: city.photo.caption,
                credit: city.photo.credit,
                license: city.photo.license,
                sourceUrl: city.photo.sourceUrl,
              }"
            />

            <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
              {{ city.summary }}
            </p>

            <dl class="grid grid-cols-2 gap-3 border-y border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-3 text-xs">
              <div>
                <dt class="editorial-eyebrow text-[var(--ink-secondary)]">RAIL ACCESS</dt>
                <dd class="mt-0.5 font-semibold text-[var(--ink-primary)]">{{ city.hsrTime }}</dd>
                <dd class="text-[var(--ink-secondary)]">from {{ city.nearestHub }}</dd>
              </div>
              <div>
                <dt class="editorial-eyebrow text-[var(--ink-secondary)]">PACE &amp; WINDOW</dt>
                <dd class="mt-0.5 font-semibold text-[var(--accent-pine)]">{{ city.idealNights }}</dd>
                <dd class="text-[var(--ink-secondary)]">{{ city.bestMonths }}</dd>
              </div>
              <div class="col-span-2 border-t border-[var(--border-hairline)] pt-2">
                <dt class="editorial-eyebrow text-[var(--ink-secondary)]">HIGHLIGHT &amp; DISH</dt>
                <dd class="mt-0.5 text-[var(--ink-primary)]">
                  <strong class="font-semibold">{{ city.signatureSite }}</strong> — {{ city.localDish }}
                </dd>
              </div>
            </dl>

            <p class="text-xs leading-relaxed text-[var(--ink-secondary)]">
              <strong class="font-semibold text-[var(--ink-primary)]">Transit note:</strong> {{ city.visaNote }}
            </p>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-2.5 pt-1">
            <div class="flex flex-wrap items-center gap-2">
              <NuxtLink
                :to="`/cities/${city.id}/`"
                class="inline-flex items-center border border-[var(--accent-seal)] bg-[var(--accent-seal)] px-3.5 py-1.5 font-mono text-[11px] tracking-[0.1em] text-[var(--bg-surface)] uppercase transition-colors hover:bg-[var(--accent-seal-hover)]"
              >
                Full {{ city.name }} Guide →
              </NuxtLink>
              <button
                type="button"
                class="cursor-pointer border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1.5 font-mono text-[11px] tracking-[0.08em] text-[var(--ink-primary)] uppercase transition-colors hover:border-[var(--accent-pine)] hover:text-[var(--accent-pine)]"
                @click="openCityStation(city)"
              >
                {{ city.hsrStationZh }} Card
              </button>
            </div>

            <NuxtLink
              :to="city.pairedRoutePath"
              class="editorial-link text-xs font-semibold text-[var(--accent-pine)]"
            >
              {{ city.pairedRouteLabel }} →
            </NuxtLink>
          </div>
        </article>
      </div>
    </section>

    <!-- Band 3: 720px Long-Form Editorial Field Guide + 300px Sticky TOC & Ad Rail -->
    <div class="border-t border-[var(--border-hairline)] pt-14">
      <EditorialArticleShell
        :toc="toc"
        :meta-items="sidebarMeta"
      >
        <!-- Full Static SSR 20-City Comparison Table -->
        <section id="rail-matrix" class="scroll-mt-8 space-y-5">
          <div class="space-y-2">
            <p class="editorial-eyebrow text-[var(--accent-pine)]">
              03 · COMPLETE RAIL &amp; VISA LEDGER
            </p>
            <h2 class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
              All 20 Cities: Bullet-Train Times, Stations &amp; 240h Transit Status
            </h2>
            <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
              Every destination below appears in full static HTML for quick printing or offline reference. Times reflect
              typical fastest G-series or D-series direct runs between major hub terminals.
            </p>
          </div>

          <p class="editorial-eyebrow text-[var(--ink-secondary)] md:hidden">
            Swipe table horizontally →
          </p>

          <div class="exhibition-card overflow-x-auto">
            <table class="w-full min-w-[680px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr class="border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] font-mono text-[10px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
                  <th scope="col" class="px-3.5 py-3 font-medium">City (Province)</th>
                  <th scope="col" class="px-3.5 py-3 font-medium">Hub &amp; Rail Time</th>
                  <th scope="col" class="px-3.5 py-3 font-medium">Chinese Station</th>
                  <th scope="col" class="px-3.5 py-3 font-medium">240h Transit</th>
                  <th scope="col" class="px-3.5 py-3 font-medium">Stay &amp; Season</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[var(--border-hairline)]">
                <tr v-for="city in allCities" :key="`row-${city.id}`" class="bg-[var(--bg-surface)]">
                  <th scope="row" class="bg-[var(--bg-surface)] px-3.5 py-3 font-semibold text-[var(--ink-primary)]">
                    <NuxtLink :to="`/cities/${city.id}/`" class="editorial-link text-[var(--ink-primary)]">
                      {{ city.index }} · {{ city.name }}
                    </NuxtLink>
                    <span class="block text-[11px] font-normal text-[var(--ink-secondary)]">
                      {{ city.province }}
                    </span>
                  </th>
                  <td class="px-3.5 py-3 text-[var(--ink-primary)]">
                    <span class="font-semibold">{{ city.hsrTime }}</span>
                    <span class="block text-[11px] text-[var(--ink-secondary)]">from {{ city.nearestHub }}</span>
                  </td>
                  <td class="px-3.5 py-3 text-[var(--ink-primary)]">
                    <span class="font-medium">{{ city.hsrStationZh }}</span>
                    <span class="block font-mono text-[10px] text-[var(--ink-secondary)]">{{ city.hsrStationPinyin }}</span>
                  </td>
                  <td class="px-3.5 py-3">
                    <span
                      class="font-mono text-[10px] tracking-[0.08em] uppercase"
                      :class="city.visa240h === 'permitted' ? 'font-semibold text-[var(--accent-pine)]' : 'font-semibold text-[var(--accent-seal)]'"
                    >
                      {{ city.visa240h === 'permitted' ? 'Permitted' : '30d / L-Visa' }}
                    </span>
                  </td>
                  <td class="px-3.5 py-3 text-[var(--ink-secondary)]">
                    <span class="font-medium text-[var(--ink-primary)]">{{ city.idealNights }}</span>
                    <span class="block text-[11px]">{{ city.bestMonths }}</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <!-- Linear Corridor Pairing Strategies (Editorial Context) -->
        <section id="pairing-strategies" class="scroll-mt-8 space-y-6 border-t border-[var(--border-hairline)] pt-12">
          <div class="space-y-2">
            <p class="editorial-eyebrow text-[var(--accent-pine)]">
              04 · ROUTING DISCIPLINE
            </p>
            <h2 class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
              How to Bolt Smaller Cities onto a First or Second China Trip
            </h2>
            <p class="text-base leading-relaxed text-[var(--ink-secondary)]">
              The fastest way to exhaust a two-week China trip is trying to zigzag diagonally across five time zones of
              geography. China’s high-speed rail corridors reward linear clusters: pick one primary anchor hub, then attach
              one or two neighboring regional cities less than three hours down the same track.
            </p>
          </div>

          <div class="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
            <article v-for="cluster in pairingClusters" :key="cluster.code" class="space-y-2.5 py-6">
              <p class="editorial-eyebrow text-[var(--accent-seal)]">
                {{ cluster.code }}
              </p>
              <h3 class="font-serif text-xl font-normal text-[var(--ink-primary)]">
                {{ cluster.heading }}
              </h3>
              <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
                {{ cluster.body }}
              </p>
              <NuxtLink :to="cluster.to" class="editorial-link inline-block text-xs font-semibold text-[var(--accent-pine)]">
                {{ cluster.cta }}
              </NuxtLink>
            </article>
          </div>
        </section>

        <!-- Station Traps & Official Verification Disclaimer -->
        <section id="station-traps" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
          <div class="space-y-2">
            <p class="editorial-eyebrow text-[var(--accent-seal)]">
              05 · FIELD LOGISTICS &amp; OFFICIAL VERIFICATION
            </p>
            <h2 class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
              Station Naming Traps &amp; 240-Hour Boundary Compliance
            </h2>
            <p class="text-base leading-relaxed text-[var(--ink-secondary)]">
              In Tier-2 cities, booking the wrong rail terminal costs 40 minutes of taxi fare. Confirm exact Chinese
              characters before departing your hotel: Pingyao’s bullet trains call at <strong class="font-semibold text-[var(--ink-primary)]">Pingyao Ancient Town Station (平遥古城站)</strong>
              rather than old Pingyao Station; Chaozhou relies on regional <strong class="font-semibold text-[var(--ink-primary)]">Chaoshan Station (潮汕站)</strong>
              35 minutes outside the historic district; and Quanzhou’s main station sits much closer to West Street than
              Quanzhou South or Quanzhou East.
            </p>
          </div>

          <aside
            aria-label="Official immigration and railway verification notice"
            class="border-l-2 border-[var(--accent-seal)] bg-[var(--bg-muted)] px-5 py-4 text-xs leading-relaxed text-[var(--ink-secondary)]"
          >
            <p class="editorial-eyebrow text-[var(--accent-seal)]">
              OFFICIAL VERIFICATION NOTICE
            </p>
            <p class="mt-1.5">
              China’s 240-hour visa-free transit zones—especially single-city designations in Shanxi (Taiyuan &amp; Datong),
              Jiangxi (Nanchang &amp; Jingdezhen), Heilongjiang (Harbin), Sichuan, and Yunnan—as well as 12306 train
              timetables can change without prior notice. Always verify current permitted ports, regional travel boundaries,
              and train schedules directly against official National Immigration Administration (NIA) and China Railway
              12306 announcements before purchasing non-refundable tickets.
            </p>
          </aside>

          <AffiliateCard
            placement-id="guide-trains-trip"
            page-slug="underrated-china-cities"
          />
        </section>

        <!-- Native Crawlable <details> FAQ -->
        <section id="faq" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
          <div class="space-y-2">
            <p class="editorial-eyebrow text-[var(--accent-pine)]">
              06 · FREQUENTLY ASKED QUESTIONS
            </p>
            <h2 class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
              Planning Smaller Chinese Cities Independently
            </h2>
          </div>

          <div class="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
            <details
              v-for="(item, idx) in DAILY_CITIES_FAQS"
              :key="item.question"
              class="group bg-[var(--bg-surface)] px-5 py-4"
              :open="idx === 0"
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
    </div>

    <BilingualCardModal
      :card="activeModalCard"
      @close="activeModalCard = null"
    />
  </div>
</template>
