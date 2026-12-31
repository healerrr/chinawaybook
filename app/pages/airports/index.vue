<script setup lang="ts">
import {
  AIRPORT_REGION_GROUPS,
  AIRPORTS_INDEX_PATH,
  AIRPORTS_INDEX_TRIP_STACK,
  getAllAirportSummaries,
} from '~/utils/content/airport-summaries'
import { AIRPORTS_INDEX_FAQS } from '~/utils/content/airports'
import { getEditorialPhoto } from '~/utils/content/photos'
import {
  buildBreadcrumbSchema,
  buildFaqPageSchema,
  buildWebPageSchema,
} from '~/utils/seo'

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const siteName = config.public.siteName

const path = AIRPORTS_INDEX_PATH
const title = 'China Arrival Airports & Transfer Guides (11 Hubs + HK Rail)'
const description =
  'Compare 11 major Chinese international airports (PEK, PKX, PVG, SHA, CAN, SZX, TFU, CKG, HGH, XIY, KMG): express rail fares, cutoffs, night buses & taxi cards.'

const airportPhoto = getEditorialPhoto('beijing-daxing-airport')
const airports = getAllAirportSummaries()

const airportsByRegion = AIRPORT_REGION_GROUPS.map(region => ({
  region,
  items: airports.filter(item => item.regionGroup === region),
}))

usePageSeo({
  title,
  description,
  path,
  ogImage: airportPhoto.src,
  ogImageAlt: airportPhoto.alt,
  jsonLd: [
    buildWebPageSchema({
      type: 'CollectionPage',
      siteUrl,
      siteName,
      path,
      title,
      description,
    }),
    buildFaqPageSchema([...AIRPORTS_INDEX_FAQS]),
    buildBreadcrumbSchema(siteUrl, [
      { name: 'Home', path: '/' },
      { name: 'Arrival Airports', path },
    ]),
  ],
})

const relatedLinks = [
  {
    title: 'I’ve Just Landed — Interactive First 24 Hours Hub',
    category: 'Arrival Survival',
    description: 'Step-by-step first 60 minutes checklist, airport Wi-Fi kiosks, Alipay Metro QR, and emergency hotlines.',
    to: '/first-day/',
    meta: 'Quick Triage',
  },
  {
    title: 'Offline Chinese Phrase Cards (PNG Export)',
    category: 'Travel Tool',
    description: 'Generate custom 1080×1440 Chinese hotel address cards for offline use with airport taxi drivers.',
    to: '/tools/chinese-phrase-cards/',
    meta: 'Works Offline',
  },
  {
    title: '240-Hour Visa-Free Transit & 30-Day Entry Calculator',
    category: 'Entry Rules',
    description: 'Verify whether your passport, entry airport, and onward third-region route qualify under official NIA rules.',
    to: '/tools/240-hour-visa-free-checker/',
    meta: '57 Nations · 65 Ports',
  },
  {
    title: 'China High-Speed Rail & 12306 Ticket Guide',
    category: 'Intercity Rail',
    description: 'Connect smoothly from arrival airports to China’s 350 km/h Fuxing bullet trains using your foreign passport.',
    to: '/guides/china-high-speed-rail/',
    meta: '14-Day Release Tool',
  },
]
</script>

<template>
  <article class="space-y-16">
    <!-- Archival Directory Masthead -->
    <header class="space-y-6 border-b border-[var(--border-hairline)] pb-10">
      <nav aria-label="Breadcrumb" class="editorial-eyebrow flex flex-wrap items-center gap-2 text-[var(--ink-secondary)]">
        <NuxtLink to="/" class="transition-colors hover:text-[var(--ink-primary)]">
          Home
        </NuxtLink>
        <span aria-hidden="true">/</span>
        <span class="text-[var(--accent-seal)]">Arrival Airports</span>
      </nav>

      <div class="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div class="max-w-3xl space-y-4">
          <p class="editorial-eyebrow text-[var(--accent-seal)]">
            CHINA AIRPORTS DIRECTORY · 11 INTERNATIONAL HUBS + HK WEST KOWLOON RAIL PORT · VERIFIED DEC 2026
          </p>

          <h1 class="font-serif text-3xl font-normal tracking-[-0.025em] text-[var(--ink-primary)] sm:text-5xl">
            China Arrival Airports &amp; Downtown Transfer Guides
          </h1>

          <p class="editorial-prose text-[var(--ink-secondary)]">
            Choose your arrival airport below for express rail fares, exact metro cutoff times, after-midnight night
            buses, official metered taxi ranges, 240-hour transit rules, and single-destination Chinese driver cards.
          </p>

          <div class="flex flex-wrap items-center gap-2.5 pt-1">
            <a
              href="#airport-matrix"
              class="inline-flex items-center border border-[var(--accent-seal)] bg-[var(--accent-seal)] px-4 py-2 font-mono text-xs tracking-[0.1em] text-[var(--bg-surface)] uppercase transition-colors hover:bg-[var(--accent-seal-hover)]"
            >
              Compare All 11 Airports ↓
            </a>
            <NuxtLink
              to="/first-day/"
              class="inline-flex items-center border border-[var(--ink-primary)] bg-[var(--ink-primary)] px-4 py-2 font-mono text-xs tracking-[0.1em] text-[var(--bg-surface)] uppercase transition-colors hover:border-[var(--accent-pine)] hover:bg-[var(--accent-pine)]"
            >
              First 24 Hours Checklist →
            </NuxtLink>
            <NuxtLink
              to="/tools/chinese-phrase-cards/"
              class="inline-flex items-center border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 font-mono text-xs tracking-[0.1em] text-[var(--ink-primary)] uppercase transition-colors hover:border-[var(--accent-pine)] hover:text-[var(--accent-pine)]"
            >
              Offline Hotel Card (PNG)
            </NuxtLink>
          </div>
        </div>

        <div class="shrink-0 lg:pt-6">
          <TripStackButton :item="AIRPORTS_INDEX_TRIP_STACK" />
        </div>
      </div>
    </header>

    <!-- Grouped Regional Airport Cards -->
    <section aria-labelledby="regional-airports-heading" class="space-y-10">
      <div class="space-y-1.5">
        <p class="editorial-eyebrow text-[var(--accent-pine)]">
          01 · BROWSE BY REGION
        </p>
        <h2 id="regional-airports-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
          Dedicated Transfer Guides for China’s Major Entry Ports
        </h2>
      </div>

      <div class="space-y-10">
        <div v-for="group in airportsByRegion" :key="group.region" class="space-y-4">
          <div class="flex items-baseline justify-between border-b border-[var(--border-hairline)] pb-2">
            <h3 class="font-serif text-xl font-normal text-[var(--ink-primary)]">
              {{ group.region }}
            </h3>
            <span class="editorial-eyebrow text-[var(--ink-secondary)]">
              {{ group.items.length }} {{ group.items.length === 1 ? 'AIRPORT' : 'AIRPORTS' }}
            </span>
          </div>

          <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <NuxtLink
              v-for="airport in group.items"
              :key="airport.slug"
              :to="airport.path"
              class="exhibition-card group flex flex-col justify-between gap-4 p-5 transition-colors hover:border-[var(--accent-seal)]"
            >
              <div class="space-y-2">
                <div class="flex items-center justify-between gap-2">
                  <span class="font-mono text-xs font-medium tracking-[0.12em] text-[var(--accent-seal)] uppercase">
                    {{ airport.code }} · {{ airport.distanceKm }}
                  </span>
                  <span class="border border-[var(--accent-pine)]/40 bg-[var(--accent-pine-soft)] px-2 py-0.5 font-mono text-[10px] tracking-[0.08em] text-[var(--accent-pine)] uppercase">
                    240h Port
                  </span>
                </div>

                <div>
                  <p class="font-serif text-xl font-normal text-[var(--ink-primary)] group-hover:text-[var(--accent-seal)]">
                    {{ airport.shortName }}
                  </p>
                  <p class="text-xs text-[var(--ink-secondary)]">
                    {{ airport.chineseName }} · {{ airport.province }}
                  </p>
                </div>

                <dl class="space-y-1 border-t border-[var(--border-hairline)] pt-2.5 text-xs">
                  <div class="flex justify-between gap-2">
                    <dt class="text-[var(--ink-secondary)]">Fastest Rail:</dt>
                    <dd class="text-right font-medium text-[var(--ink-primary)]">{{ airport.railFareShort }}</dd>
                  </div>
                  <div class="flex justify-between gap-2">
                    <dt class="text-[var(--ink-secondary)]">Rail Cutoff:</dt>
                    <dd class="text-right font-mono text-[11px] text-[var(--ink-primary)]">{{ airport.railCutoff }}</dd>
                  </div>
                  <div class="flex justify-between gap-2">
                    <dt class="text-[var(--ink-secondary)]">Metered Taxi:</dt>
                    <dd class="text-right font-mono text-[11px] text-[var(--ink-primary)]">{{ airport.taxiRange }}</dd>
                  </div>
                </dl>
              </div>

              <div class="flex items-center justify-between border-t border-[var(--border-hairline)] pt-3 text-xs">
                <span class="truncate text-[11px] text-[var(--ink-secondary)]">{{ airport.nightOptionShort }}</span>
                <span class="shrink-0 font-mono text-[11px] font-medium text-[var(--accent-seal)]">Guide →</span>
              </div>
            </NuxtLink>
          </div>
        </div>

        <!-- Hong Kong West Kowloon Cross-Border Rail Port Companion Card -->
        <div class="exhibition-card flex flex-col justify-between gap-4 border-l-2 border-l-[var(--accent-pine)] bg-[var(--bg-surface)] p-5 sm:flex-row sm:items-center">
          <div class="space-y-1">
            <p class="editorial-eyebrow text-[var(--accent-pine)]">
              CROSS-BORDER HIGH-SPEED RAIL PORT · WKL · 240H APPROVED
            </p>
            <h3 class="font-serif text-xl font-normal text-[var(--ink-primary)]">
              Entering Mainland China by Train from Hong Kong West Kowloon?
            </h3>
            <p class="text-xs leading-relaxed text-[var(--ink-secondary)]">
              Both Hong Kong exit and Mainland China immigration (including 240-hour visa-free transit permits) are
              completed inside West Kowloon Station before boarding 14–47 minute Fuxing bullet trains to Shenzhen or Guangzhou.
            </p>
          </div>
          <NuxtLink
            to="/first-day/#wkl"
            class="shrink-0 border border-[var(--ink-primary)] bg-[var(--ink-primary)] px-4 py-2.5 font-mono text-xs tracking-[0.1em] text-[var(--bg-surface)] uppercase transition-colors hover:border-[var(--accent-seal)] hover:bg-[var(--accent-seal)]"
          >
            West Kowloon Guide →
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Complete SSR Comparison Matrix Table -->
    <section id="airport-matrix" aria-labelledby="airport-matrix-heading" class="scroll-mt-8 space-y-4 border-t border-[var(--border-hairline)] pt-12">
      <div class="space-y-1.5">
        <p class="editorial-eyebrow text-[var(--accent-pine)]">
          02 · SIDE-BY-SIDE COMPARISON
        </p>
        <h2 id="airport-matrix-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
          All 11 Chinese Entry Airports: Rail Fares, Cutoffs &amp; Late-Night Options
        </h2>
        <p class="text-sm text-[var(--ink-secondary)]">
          All times are China Standard Time (UTC+8). Always verify final train schedules directly with official airport
          and metro authorities before late-evening landings.
        </p>
      </div>

      <p class="editorial-eyebrow text-[var(--ink-secondary)] md:hidden">
        Swipe horizontally · Airport stays pinned on left →
      </p>

      <div class="exhibition-card overflow-x-auto">
        <table class="w-full min-w-[780px] border-collapse text-left text-sm">
          <thead>
            <tr class="border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] font-mono text-[11px] tracking-[0.1em] text-[var(--ink-secondary)] uppercase">
              <th scope="col" class="sticky left-0 z-10 w-44 border-r border-[var(--border-hairline)] bg-[var(--bg-muted)] px-4 py-3.5 font-medium">
                Airport
              </th>
              <th scope="col" class="px-4 py-3.5 font-medium">Express Rail / Metro</th>
              <th scope="col" class="px-4 py-3.5 font-medium">Rail Cutoff</th>
              <th scope="col" class="px-4 py-3.5 font-medium">Metered Taxi</th>
              <th scope="col" class="px-4 py-3.5 font-medium">After Midnight</th>
              <th scope="col" class="px-4 py-3.5 text-right font-medium">Guide</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[var(--border-hairline)]">
            <tr v-for="airport in airports" :key="`matrix-${airport.slug}`" class="bg-[var(--bg-surface)] align-top">
              <th scope="row" class="sticky left-0 z-10 border-r border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3.5 font-semibold text-[var(--ink-primary)]">
                <span class="block font-mono text-[11px] text-[var(--accent-seal)]">{{ airport.code }} · {{ airport.distanceKm }}</span>
                <NuxtLink :to="airport.path" class="hover:text-[var(--accent-seal)]">
                  {{ airport.shortName }}
                </NuxtLink>
              </th>
              <td class="px-4 py-3.5 text-xs text-[var(--ink-primary)]">
                <span class="block font-medium">{{ airport.fastestRailShort }}</span>
                <span class="font-mono text-[11px] text-[var(--accent-pine)]">{{ airport.railFareShort }}</span>
              </td>
              <td class="px-4 py-3.5 font-mono text-xs whitespace-nowrap text-[var(--ink-primary)]">
                {{ airport.railCutoff }}
              </td>
              <td class="px-4 py-3.5 font-mono text-xs whitespace-nowrap text-[var(--ink-secondary)]">
                {{ airport.taxiRange }}
              </td>
              <td class="px-4 py-3.5 text-xs text-[var(--ink-secondary)]">
                {{ airport.nightOptionShort }}
              </td>
              <td class="px-4 py-3.5 text-right font-mono text-xs whitespace-nowrap">
                <NuxtLink :to="airport.path" class="editorial-link text-[var(--accent-seal)]">
                  Open →
                </NuxtLink>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Official Policy Disclaimer -->
    <section aria-label="Official airport verification notice" class="border border-[var(--border-hairline)] bg-[var(--bg-muted)] p-5 text-xs leading-relaxed text-[var(--ink-secondary)]">
      <p class="editorial-eyebrow mb-1.5 text-[var(--accent-pine)]">
        OFFICIAL VERIFICATION NOTICE
      </p>
      <p>
        Transit fares, last-train cutoffs, night shuttle departures, and 240-hour visa-free port rules are compiled from
        official Chinese airport authorities and the National Immigration Administration (NIA) as of December 2026. Always
        verify live schedules and entry eligibility directly with your airline and official Chinese transport portals
        before departure.
      </p>
    </section>

    <!-- Native <details> FAQ -->
    <section id="airports-faq" aria-labelledby="airports-faq-heading" class="space-y-5 border-t border-[var(--border-hairline)] pt-12">
      <div class="space-y-1.5">
        <p class="editorial-eyebrow text-[var(--accent-pine)]">
          03 · FREQUENTLY ASKED QUESTIONS
        </p>
        <h2 id="airports-faq-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
          China Airport Arrivals &amp; Transfers FAQ
        </h2>
      </div>

      <div class="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
        <details
          v-for="(item, index) in AIRPORTS_INDEX_FAQS"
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

    <RelatedLinksGrid
      :links="relatedLinks"
      heading="Continue Planning Your Arrival in China"
      eyebrow="CONNECTED TOOLS & FIELD GUIDES"
    />
  </article>
</template>
