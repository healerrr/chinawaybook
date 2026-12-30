<script setup lang="ts">
import { computed, ref } from 'vue'
import type { ArticleSidebarMeta, ArticleTocItem } from '~/components/EditorialArticleShell.vue'
import {
  VISA_RULES,
  calculate240HourTimeline,
  getEligibleCountriesByRegion,
  getPortsGroupedByProvince,
  type CountryRegion,
} from '~/utils/visa-calculator'
import {
  buildBreadcrumbSchema,
  buildFaqPageSchema,
  buildWebPageSchema,
  normalizeCanonicalUrl,
  type FaqSchemaItem,
} from '~/utils/seo'
import type { TripStackItem } from '~/utils/trip-stack'

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const siteName = config.public.siteName

const path = '/tools/240-hour-visa-free-checker/'
const title = 'China Visa-Free Transit & 30-Day Entry Calculator'
const description =
  'Check China 240-hour visa-free transit (57 countries, 65 ports) and 30-day unilateral visa-free entry (50 countries) with next-day 00:00 UTC+8 limits.'

const faqItems: FaqSchemaItem[] = [
  {
    question: 'When exactly does the 240-hour China visa-free transit clock start?',
    answer:
      'The 240-hour (10-day) stay window starts at 00:00 China Standard Time (UTC+8) on the calendar day immediately following your arrival—not at the exact hour your flight lands. Arriving early in the morning gives you nearly a full extra bonus day before the 240-hour countdown begins.',
  },
  {
    question: 'Do Hong Kong, Macao, and Taiwan count as a third country or region?',
    answer:
      'Yes. Under China’s National Immigration Administration (NIA) rules, Hong Kong SAR, Macao SAR, and Taiwan are treated as separate third regions for transit routing. For example, United States → Beijing → Hong Kong qualifies, whereas Hong Kong → Shenzhen → Hong Kong does not qualify because origin and onward regions are identical.',
  },
  {
    question: 'Can I travel across multiple provinces and exit from a different port?',
    answer:
      'Yes. Eligible 240-hour transit travelers may move freely across the permitted stay areas of all 24 participating provinces and municipalities (such as Beijing, Shaanxi, Shanghai, Hunan, Guangxi, Sichuan, and Guangdong) and depart from any open port within those approved areas.',
  },
  {
    question: 'Does a round-trip ticket from my home country to China qualify for 240-hour transit?',
    answer:
      'No. A direct round-trip itinerary such as London → Shanghai → London or Los Angeles → Beijing → Los Angeles does not qualify as transit to a third country or region. To use the 240-hour transit scheme, your immediate destination out of Mainland China must be a different country or region from the one you departed directly prior to entering.',
  },
  {
    question: 'What documents do I need to show at airline check-in and China border control?',
    answer:
      'Carry an original eligible passport valid for at least 3 months (6 months recommended by most airlines), a printed or digital confirmed interline ticket showing a fixed seat and departure date to a third country/region within 240 hours, and your first hotel reservation details for the arrival card.',
  },
  {
    question: 'What happens if I enter a province with designated-city restrictions like Guangxi, Sichuan, or Yunnan?',
    answer:
      'While 18 of the 24 provinces permit province-wide stays (including Beijing, Shanghai, Guangdong, Hunan, and Shaanxi), 6 provinces restrict stays to designated administrative areas (for example, 12 cities in Guangxi including Guilin and Nanning, 11 cities in Sichuan including Chengdu, and 9 cities/prefectures in Yunnan). Always keep your itinerary inside permitted administrative boundaries.',
  },
]

usePageSeo({
  title,
  description,
  path,
  jsonLd: [
    buildWebPageSchema({
      siteUrl,
      siteName,
      path,
      title,
      description,
    }),
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: `${title} — ${siteName}`,
      url: normalizeCanonicalUrl(siteUrl, path),
      applicationCategory: 'TravelApplication',
      operatingSystem: 'Web',
      inLanguage: 'en',
      description,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    buildFaqPageSchema(faqItems),
    buildBreadcrumbSchema(siteUrl, [
      { name: 'Home', path: '/' },
      { name: 'Exhibits & Tools', path: '/exhibits/' },
      { name: '240-Hour Visa-Free Transit Calculator', path },
    ]),
  ],
})

const visaToolTripStackItem: TripStackItem = {
  path,
  title: '240-Hour Visa-Free Transit Calculator',
  category: 'tool',
  region: '57 Countries · 65 Ports',
  summary: 'Check 57 eligible passports, 65 open ports, and your 00:00 next-day China Standard Time (UTC+8) departure cutoff.',
}

const tocItems: ArticleTocItem[] = [
  { id: 'clock-mechanics', label: '00:00 Next-Day Clock Table' },
  { id: 'eligible-passports', label: '57 Eligible Nationalities' },
  { id: 'approved-ports', label: '65 Approved Ports & Provinces' },
  { id: 'visa-faq', label: '240-Hour Immigration FAQ' },
]

const sidebarMeta: ArticleSidebarMeta[] = [
  { label: 'PASSPORTS', value: '57 Eligible Countries' },
  { label: 'OPEN PORTS', value: '65 Air / Rail / Sea' },
  { label: 'PROVINCES', value: '24 Cross-Province' },
  { label: 'VERIFIED', value: 'DEC 2026' },
]

const nextStepLinks = [
  {
    title: '10-Day Classic China Route',
    category: 'Flagship Itinerary',
    description: 'See how Beijing, Xi’an, Zhangjiajie, and Guilin fit cleanly inside a 240-hour transit window with onward exit to Hong Kong.',
    to: '/itineraries/10-day-classic-china/',
    meta: '4 Cities · High-Speed Rail',
  },
  {
    title: '7-Day Beijing, Xi’an & Shanghai Express',
    category: 'One-Week Express',
    description: 'Streamlined urban bullet-train triangle entering Beijing and exiting Shanghai with 3 days of 240h margin.',
    to: '/itineraries/7-day-beijing-xian-shanghai/',
    meta: '7 Days · 240h Ready',
  },
  {
    title: 'China eSIM Comparison (Airalo vs Holafly)',
    category: 'Connectivity',
    description: 'Compare international-routed eSIMs so maps, email, Alipay, and translation work the second you clear immigration.',
    to: '/guides/china-esim-comparison/',
    meta: 'Install Before Departure',
  },
  {
    title: 'China Travel Budget & Rail Estimator',
    category: 'Interactive Ledger',
    description: 'Estimate your 7- to 10-day CNY and USD costs across hotels, high-speed rail cabins, and zero-tipping dining.',
    to: '/exhibits/china-trip-budget-estimator/',
    meta: 'CNY / USD Breakdown',
  },
]

const regionOrder: CountryRegion[] = ['Europe', 'Americas', 'Oceania', 'Asia']
const countriesByRegion = getEligibleCountriesByRegion()
const groupedPorts = getPortsGroupedByProvince()
const portSearchQuery = ref<string>('')

const filteredPortGroups = computed(() => {
  const q = portSearchQuery.value.trim().toLowerCase()
  if (!q) {
    return groupedPorts
  }
  return groupedPorts
    .map((group) => {
      const provinceMatches =
        group.province.name.toLowerCase().includes(q)
        || group.province.allowedAreas.toLowerCase().includes(q)
      if (provinceMatches) {
        return group
      }
      const matchingPorts = group.ports.filter(
        p =>
          p.name.toLowerCase().includes(q)
          || p.code.toLowerCase().includes(q)
          || p.transportMode.toLowerCase().includes(q),
      )
      return matchingPorts.length > 0 ? { ...group, ports: matchingPorts } : null
    })
    .filter((g): g is (typeof groupedPorts)[number] => g !== null)
})

const clockExamples = [
  { label: 'Early Morning Arrival', date: '2026-04-10', time: '00:15', note: 'Maximizes arrival-day bonus time' },
  { label: 'Afternoon Arrival', date: '2026-04-10', time: '14:30', note: 'Same deadline as early arrival' },
  { label: 'Late-Night Arrival', date: '2026-12-25', time: '23:55', note: 'Clock begins 5 min later; crosses into 2027' },
  { label: 'Leap-Year Feb 29 Rollover', date: '2028-02-20', time: '14:30', note: 'Includes Feb 29 in 10-day count' },
].map((example) => ({
  ...example,
  timeline: calculate240HourTimeline(example.date, example.time)!,
}))
</script>

<template>
  <article class="space-y-16">
    <!-- Archival Masthead Header -->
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
        <span class="text-[var(--accent-pine)]">240-Hour Visa-Free Transit Calculator</span>
      </nav>

      <div class="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div class="max-w-3xl space-y-4">
          <p class="editorial-eyebrow inline-flex flex-wrap items-center gap-2 text-[var(--accent-pine)]">
            <span class="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent-seal)]" aria-hidden="true" />
            <span>
              {{ VISA_RULES.policy.summaryCounts.eligibleCountries }} COUNTRIES ·
              {{ VISA_RULES.policy.summaryCounts.approvedPorts }} PORTS ·
              {{ VISA_RULES.policy.summaryCounts.permittedProvinces }} PROVINCES · VERIFIED DEC 2026
            </span>
          </p>

          <h1 class="font-serif text-3xl font-normal tracking-[-0.025em] text-[var(--ink-primary)] sm:text-5xl">
            240-Hour China Visa-Free Transit Calculator
          </h1>

          <p class="editorial-prose text-[var(--ink-secondary)]">
            Verify whether your passport, Mainland China entry port, and onward third-country/region itinerary qualify
            for China’s 10-day (240-hour) visa-free transit policy—and calculate your exact departure cutoff counted
            from <strong class="font-semibold text-[var(--ink-primary)]">00:00 China Standard Time (UTC+8) the morning after arrival</strong>.
          </p>
        </div>

        <div class="shrink-0 lg:pt-6">
          <TripStackButton :item="visaToolTripStackItem" />
        </div>
      </div>
    </header>

    <!-- Full-Width Side-by-Side Interactive Calculator + Official Disclaimer + 3-Step Checklist -->
    <VisaCheckerWidget />

    <!-- 720px Reference Column + 300px Sticky TOC & Ad-Ready Sidebar -->
    <EditorialArticleShell :toc="tocItems" :meta-items="sidebarMeta">
      <!-- Reference Section 1: 00:00 Next-Day Clock Table -->
      <section id="clock-mechanics" aria-labelledby="clock-rules-heading" class="scroll-mt-8 space-y-5">
        <div class="space-y-2">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            01 · TIMING MECHANICS
          </p>
          <h2 id="clock-rules-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            How the 00:00 Next-Day 240-Hour Countdown Works
          </h2>
          <p class="text-base leading-relaxed text-[var(--ink-secondary)]">
            Because China operates on a single national time zone (<code>UTC+8</code>) with no Daylight Saving Time,
            your 240-hour stay always equals 10 full calendar days starting at 00:00 the day after landing.
          </p>
        </div>

        <p class="editorial-eyebrow text-[var(--ink-secondary)] md:hidden">
          Swipe table horizontally →
        </p>

        <div class="exhibition-card overflow-x-auto">
          <table class="w-full min-w-[660px] border-collapse text-left text-sm">
            <thead>
              <tr class="border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] font-mono text-[11px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
                <th scope="col" class="px-4 py-3.5 font-medium">Scenario</th>
                <th scope="col" class="px-4 py-3.5 font-medium">Arrival (UTC+8)</th>
                <th scope="col" class="px-4 py-3.5 font-medium">240h Clock Starts</th>
                <th scope="col" class="px-4 py-3.5 font-medium">Departure Cutoff</th>
                <th scope="col" class="px-4 py-3.5 font-medium">Arrival Bonus</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--border-hairline)]">
              <tr v-for="row in clockExamples" :key="row.label" class="bg-[var(--bg-surface)]">
                <th scope="row" class="bg-[var(--bg-surface)] px-4 py-3.5 font-semibold text-[var(--ink-primary)]">
                  {{ row.label }}
                </th>
                <td class="px-4 py-3.5 font-mono text-xs text-[var(--ink-primary)]">
                  {{ row.timeline.arrivalDate }} {{ row.timeline.arrivalTime }}
                </td>
                <td class="px-4 py-3.5 font-mono text-xs text-[var(--ink-secondary)]">
                  {{ row.timeline.clockStartDate }} 00:00
                </td>
                <td class="px-4 py-3.5 font-mono text-xs font-semibold text-[var(--accent-seal)]">
                  {{ row.timeline.deadlineLastMinuteDate }} 23:59
                </td>
                <td class="px-4 py-3.5 font-mono text-xs font-semibold text-[var(--accent-pine)]">
                  +{{ row.timeline.arrivalDayBonusFormatted }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- Reference Section 2: 57 Eligible Nationalities -->
      <section id="eligible-passports" aria-labelledby="countries-heading" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-2">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            02 · PASSPORT ELIGIBILITY MATRIX
          </p>
          <h2 id="countries-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            All {{ VISA_RULES.policy.summaryCounts.eligibleCountries }} Eligible Nationalities
          </h2>
          <p class="text-base leading-relaxed text-[var(--ink-secondary)]">
            Ordinary passport holders from the countries below qualify for 240-hour visa-free transit when holding a
            confirmed seat onward to a third country or region.
          </p>
        </div>

        <div class="exhibition-card overflow-x-auto">
          <table class="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead>
              <tr class="border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] font-mono text-[11px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
                <th scope="col" class="w-36 px-4 py-3.5 font-medium">Region</th>
                <th scope="col" class="w-20 px-4 py-3.5 font-medium">Count</th>
                <th scope="col" class="px-4 py-3.5 font-medium">Eligible Passports</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--border-hairline)]">
              <tr v-for="region in regionOrder" :key="region" class="bg-[var(--bg-surface)] align-top">
                <th scope="row" class="bg-[var(--bg-surface)] px-4 py-3.5 font-semibold text-[var(--ink-primary)]">
                  {{ region }}
                </th>
                <td class="px-4 py-3.5 font-mono text-xs font-semibold text-[var(--accent-pine)]">
                  {{ countriesByRegion[region].length }}
                </td>
                <td class="px-4 py-3.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  <span
                    v-for="(country, index) in countriesByRegion[region]"
                    :key="country.code"
                  >
                    <span class="text-[var(--ink-primary)]">{{ country.name }}</span><span v-if="country.note" class="text-[var(--accent-pine)]"> ({{ country.note }})</span><span v-if="index < countriesByRegion[region].length - 1">, </span>
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- Reference Section 3: 65 Approved Ports Across 24 Provinces (With Instant Filter) -->
      <section id="approved-ports" aria-labelledby="ports-heading" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-2">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            03 · PORT &amp; CROSS-PROVINCE DIRECTORY
          </p>
          <h2 id="ports-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            All {{ VISA_RULES.policy.summaryCounts.approvedPorts }} Approved Entry Ports Across {{ VISA_RULES.policy.summaryCounts.permittedProvinces }} Provinces
          </h2>
          <p class="text-base leading-relaxed text-[var(--ink-secondary)]">
            Filter by city, airport IATA code, or province below to confirm permitted administrative boundaries.
          </p>
        </div>

        <div class="flex items-center gap-3 border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2.5">
          <label for="port-filter-input" class="editorial-eyebrow shrink-0 text-[var(--accent-pine)]">
            FILTER PORTS
          </label>
          <input
            id="port-filter-input"
            v-model="portSearchQuery"
            type="search"
            placeholder="e.g. PEK, PVG, Chengdu, Guilin, West Kowloon..."
            class="w-full bg-transparent text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-secondary)] focus:outline-none"
          >
        </div>

        <p class="editorial-eyebrow text-[var(--ink-secondary)] md:hidden">
          Swipe table horizontally →
        </p>

        <div class="exhibition-card max-h-[560px] overflow-auto">
          <table class="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead class="sticky top-0 z-10">
              <tr class="border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] font-mono text-[11px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
                <th scope="col" class="w-48 px-4 py-3.5 font-medium">Province / Municipality</th>
                <th scope="col" class="px-4 py-3.5 font-medium">Approved Entry Ports</th>
                <th scope="col" class="w-64 px-4 py-3.5 font-medium">Permitted Stay Area</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--border-hairline)]">
              <tr v-for="group in filteredPortGroups" :key="group.province.id" class="bg-[var(--bg-surface)] align-top">
                <th scope="row" class="bg-[var(--bg-surface)] px-4 py-3.5 font-semibold text-[var(--ink-primary)]">
                  <div>{{ group.province.name }}</div>
                  <span
                    class="mt-1.5 inline-block border border-[var(--border-hairline)] px-2 py-0.5 font-mono text-[10px] tracking-[0.08em] uppercase"
                    :class="
                      group.province.stayScope === 'whole-province'
                        ? 'bg-[var(--bg-muted)] text-[var(--accent-pine)]'
                        : 'bg-[var(--accent-seal-soft)] text-[var(--accent-seal)]'
                    "
                  >
                    {{ group.province.stayScope === 'whole-province' ? 'Whole Province' : 'Designated Cities' }}
                  </span>
                </th>
                <td class="px-4 py-3.5">
                  <ul class="space-y-1 text-xs leading-relaxed text-[var(--ink-primary)]">
                    <li v-for="port in group.ports" :key="port.id">
                      <span class="font-semibold">{{ port.name }}</span>
                      <span class="ml-1.5 font-mono text-[11px] text-[var(--ink-secondary)]">({{ port.code }} · {{ port.transportMode }})</span>
                    </li>
                  </ul>
                </td>
                <td class="px-4 py-3.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {{ group.province.allowedAreas }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- Reference Section 4: Crawlable Native <details> FAQ -->
      <section id="visa-faq" aria-labelledby="faq-heading" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-1.5">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            04 · COMMON IMMIGRATION QUESTIONS
          </p>
          <h2 id="faq-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            240-Hour Visa-Free Transit FAQ
          </h2>
        </div>

        <div class="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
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
      </section>
    </EditorialArticleShell>

    <!-- Connected Planning Next Steps -->
    <RelatedLinksGrid
      eyebrow="AFTER CHECKING ELIGIBILITY"
      heading="Plan Your Route, Rail, Connectivity & Budget"
      :links="nextStepLinks"
    />
  </article>
</template>
