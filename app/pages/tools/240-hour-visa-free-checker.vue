<script setup lang="ts">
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
const title = '240-Hour China Visa-Free Transit Calculator'
const description =
  'Calculate your exact China 240-hour visa-free transit departure deadline across 57 countries, 65 ports, and 24 provinces using the 00:00 next-day CST rule.'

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
      'Yes. Eligible 240-hour transit travelers may move freely across the permitted stay areas of all 24 participating provinces and municipalities (such as Beijing, Shaanxi, Shanghai, Hunan, Guangxi, and Guangdong) and depart from any open port within those approved areas.',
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
      'While 18 of the 24 provinces permit province-wide stays (including Beijing, Shanghai, Guangdong, Hunan, and Shaanxi), 6 provinces restrict stays to designated administrative areas (for example, 12 cities in Guangxi including Guilin and Nanning, 11 cities in Sichuan including Chengdu, and 9 cities/prefectures in Yunnan including Kunming, Dali, and Lijiang). Always keep your itinerary inside permitted administrative boundaries.',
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
      { name: '240-Hour Visa-Free Transit Calculator', path },
    ]),
  ],
})

const visaToolTripStackItem: TripStackItem = {
  path,
  title: '240-Hour Visa-Free Transit Calculator',
  category: 'tool',
  region: 'National Immigration Rules',
  summary: 'Check 57 eligible passports, 65 open ports, and your 00:00 next-day CST departure deadline.',
}

const nextStepLinks = [
  {
    title: '10-Day Classic China 3D Route',
    category: 'Flagship Itinerary',
    description: 'See how Beijing, Xi’an, Zhangjiajie, and Guilin fit cleanly inside a 240-hour transit window with onward exit to Hong Kong.',
    to: '/itineraries/10-day-classic-china/',
    meta: '4 Cities · 3D Fly-Through',
  },
  {
    title: 'China High-Speed Rail Guide',
    category: 'Field Logistics',
    description: 'Book Fuxing bullet trains 15 days ahead with a foreign passport and navigate manual or e-gate boarding lanes smoothly.',
    to: '/guides/china-high-speed-rail/',
    meta: 'Seat Classes & 12306 Tips',
  },
  {
    title: 'China eSIM Comparison (Airalo vs Holafly)',
    category: 'Connectivity',
    description: 'Compare international-routed eSIMs so Google Maps, Gmail, Alipay, and translation work the second you clear immigration.',
    to: '/guides/china-esim-comparison/',
    meta: 'Install Before Departure',
  },
  {
    title: 'Where to Stay in Beijing',
    category: 'Neighborhood Stays',
    description: 'Compare Wangfujing, Dongcheng hutongs, Qianmen, and Sanlitun for effortless PEK/PKX airport arrivals and Forbidden City walks.',
    to: '/stays/beijing-where-to-stay/',
    meta: '4 Vetted Districts',
  },
]

const regionOrder: CountryRegion[] = ['Europe', 'Americas', 'Oceania', 'Asia']
const countriesByRegion = getEligibleCountriesByRegion()
const groupedPorts = getPortsGroupedByProvince()

const clockExamples = [
  { label: 'Early Morning Arrival', date: '2026-04-10', time: '00:15', note: 'Maximizes arrival-day bonus time' },
  { label: 'Afternoon Arrival', date: '2026-04-10', time: '14:30', note: 'Same deadline as early arrival' },
  { label: 'Late-Night Arrival', date: '2026-04-10', time: '23:55', note: 'Clock begins 5 minutes later at 00:00' },
  { label: 'Non-Leap Feb Rollover', date: '2025-02-20', time: '14:30', note: '28-day February handled accurately' },
  { label: 'Leap-Year Feb 29 Rollover', date: '2028-02-20', time: '14:30', note: 'Includes Feb 29 in 10-day count' },
  { label: 'Year-End Cross-Year Stay', date: '2026-12-25', time: '18:00', note: 'Spans December into January 2027' },
].map((example) => ({
  ...example,
  timeline: calculate240HourTimeline(example.date, example.time)!,
}))
</script>

<template>
  <div class="space-y-14">
    <!-- Hero Header -->
    <header class="max-w-4xl space-y-4">
      <nav aria-label="Breadcrumb" class="flex items-center gap-2 text-xs font-semibold text-muted">
        <NuxtLink to="/" class="hover:text-ink">
          Home
        </NuxtLink>
        <span aria-hidden="true">/</span>
        <span class="text-teal">240-Hour Visa-Free Transit Calculator</span>
      </nav>

      <p class="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-teal uppercase">
        <span class="inline-block h-2 w-2 rounded-full bg-cinnabar" aria-hidden="true" />
        {{ VISA_RULES.policy.summaryCounts.eligibleCountries }} Countries ·
        {{ VISA_RULES.policy.summaryCounts.approvedPorts }} Ports ·
        {{ VISA_RULES.policy.summaryCounts.permittedProvinces }} Provinces
      </p>

      <h1 class="text-3xl font-bold tracking-tight text-ink sm:text-5xl">
        240-Hour China Visa-Free Transit Calculator
      </h1>

      <p class="text-lg leading-relaxed text-muted">
        Verify whether your passport, Mainland China entry port, and onward third-country/region itinerary qualify for
        China’s 10-day (240-hour) visa-free transit scheme—and calculate your exact departure deadline counted from
        <strong>00:00 China Standard Time (UTC+8) the day after arrival</strong>.
      </p>

      <div class="pt-1">
        <TripStackButton :item="visaToolTripStackItem" />
      </div>
    </header>

    <!-- Interactive Calculator + Official Disclaimer + 3-Step Affiliate Checklist (Full SSR) -->
    <VisaCheckerWidget />

    <!-- Reference Section 1: 00:00 Next-Day Clock Table -->
    <section aria-labelledby="clock-rules-heading" class="space-y-5">
      <div class="max-w-3xl space-y-2">
        <p class="text-xs font-bold tracking-widest text-teal uppercase">
          Timing Mechanics
        </p>
        <h2 id="clock-rules-heading" class="text-2xl font-bold text-ink">
          How the 00:00 Next-Day 240-Hour Countdown Works
        </h2>
        <p class="text-sm leading-relaxed text-muted">
          Because China does not observe Daylight Saving Time and operates on a single national time zone
          (<code>UTC+8</code>), your 240-hour stay always equals <strong>10 full calendar days starting at 00:00 the day after
            landing</strong>. Notice below how arrival time changes your arrival-day bonus hours without shifting your final
          departure date:
        </p>
      </div>

      <div class="exhibition-card overflow-x-auto">
        <table class="w-full min-w-[680px] border-collapse text-left text-sm">
          <thead>
            <tr class="border-b border-border bg-surface-subtle/70 text-xs font-bold tracking-wider text-muted uppercase">
              <th scope="col" class="px-4 py-3">
                Scenario
              </th>
              <th scope="col" class="px-4 py-3">
                Arrival (CST)
              </th>
              <th scope="col" class="px-4 py-3">
                240h Clock Starts
              </th>
              <th scope="col" class="px-4 py-3">
                Latest Departure Deadline
              </th>
              <th scope="col" class="px-4 py-3">
                Arrival-Day Bonus
              </th>
              <th scope="col" class="px-4 py-3">
                Key Takeaway
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border">
            <tr v-for="row in clockExamples" :key="row.label" class="bg-surface">
              <td class="px-4 py-3 font-semibold text-ink">
                {{ row.label }}
              </td>
              <td class="px-4 py-3 font-mono text-xs text-ink">
                {{ row.timeline.arrivalDate }} {{ row.timeline.arrivalTime }}
              </td>
              <td class="px-4 py-3 font-mono text-xs text-muted">
                {{ row.timeline.clockStartDate }} 00:00
              </td>
              <td class="px-4 py-3 font-mono text-xs font-bold text-cinnabar">
                {{ row.timeline.deadlineLastMinuteDate }} 23:59
              </td>
              <td class="px-4 py-3 font-semibold text-teal">
                +{{ row.timeline.arrivalDayBonusFormatted }}
              </td>
              <td class="px-4 py-3 text-xs text-muted">
                {{ row.note }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Reference Section 2: 57 Eligible Nationalities -->
    <section aria-labelledby="countries-heading" class="space-y-5">
      <div class="max-w-3xl space-y-2">
        <p class="text-xs font-bold tracking-widest text-teal uppercase">
          Passport Eligibility Matrix
        </p>
        <h2 id="countries-heading" class="text-2xl font-bold text-ink">
          All {{ VISA_RULES.policy.summaryCounts.eligibleCountries }} Eligible Nationalities for 240-Hour Transit
        </h2>
        <p class="text-sm leading-relaxed text-muted">
          Ordinary passport holders from the {{ VISA_RULES.policy.summaryCounts.eligibleCountries }} countries below qualify
          for China’s 240-hour visa-free transit policy when holding confirmed onward travel to a third country or region.
        </p>
      </div>

      <div class="exhibition-card overflow-x-auto">
        <table class="w-full min-w-[640px] border-collapse text-left text-sm">
          <thead>
            <tr class="border-b border-border bg-surface-subtle/70 text-xs font-bold tracking-wider text-muted uppercase">
              <th scope="col" class="w-40 px-4 py-3">
                Region
              </th>
              <th scope="col" class="w-24 px-4 py-3">
                Count
              </th>
              <th scope="col" class="px-4 py-3">
                Eligible Passports
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border">
            <tr v-for="region in regionOrder" :key="region" class="bg-surface align-top">
              <th scope="row" class="px-4 py-3.5 font-bold text-ink">
                {{ region }}
              </th>
              <td class="px-4 py-3.5 font-semibold text-teal">
                {{ countriesByRegion[region].length }}
              </td>
              <td class="px-4 py-3.5 leading-relaxed text-muted">
                <span
                  v-for="(country, index) in countriesByRegion[region]"
                  :key="country.code"
                >
                  <span class="text-ink">{{ country.name }}</span><span v-if="country.note" class="text-xs text-teal"> ({{ country.note }})</span><span v-if="index < countriesByRegion[region].length - 1">, </span>
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Reference Section 3: 65 Approved Ports Across 24 Provinces -->
    <section aria-labelledby="ports-heading" class="space-y-5">
      <div class="max-w-3xl space-y-2">
        <p class="text-xs font-bold tracking-widest text-teal uppercase">
          Port &amp; Cross-Province Directory
        </p>
        <h2 id="ports-heading" class="text-2xl font-bold text-ink">
          All {{ VISA_RULES.policy.summaryCounts.approvedPorts }} Approved Entry Ports Across {{ VISA_RULES.policy.summaryCounts.permittedProvinces }} Provinces
        </h2>
        <p class="text-sm leading-relaxed text-muted">
          Includes international airports, passenger seaports, cross-border high-speed rail stations (including Hong Kong’s
          West Kowloon Station Port and Yunnan’s Mohan Railway Port), and designated Greater Bay Area land crossings.
        </p>
      </div>

      <div class="exhibition-card overflow-x-auto">
        <table class="w-full min-w-[720px] border-collapse text-left text-sm">
          <thead>
            <tr class="border-b border-border bg-surface-subtle/70 text-xs font-bold tracking-wider text-muted uppercase">
              <th scope="col" class="w-52 px-4 py-3">
                Province / Municipality
              </th>
              <th scope="col" class="px-4 py-3">
                Designated Entry Ports ({{ VISA_RULES.policy.summaryCounts.approvedPorts }})
              </th>
              <th scope="col" class="w-72 px-4 py-3">
                Permitted Stay Area
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border">
            <tr v-for="group in groupedPorts" :key="group.province.id" class="bg-surface align-top">
              <th scope="row" class="px-4 py-3.5 font-bold text-ink">
                <div>{{ group.province.name }}</div>
                <span
                  class="mt-1 inline-block rounded px-2 py-0.5 text-[11px] font-semibold uppercase"
                  :class="
                    group.province.stayScope === 'whole-province'
                      ? 'bg-teal-soft text-teal'
                      : 'bg-cinnabar-soft text-cinnabar'
                  "
                >
                  {{ group.province.stayScope === 'whole-province' ? 'Whole Province' : 'Designated Cities' }}
                </span>
              </th>
              <td class="px-4 py-3.5">
                <ul class="space-y-1 text-xs leading-relaxed text-ink">
                  <li v-for="port in group.ports" :key="port.id">
                    <span class="font-semibold">{{ port.name }}</span>
                    <span class="ml-1.5 font-mono text-[11px] text-muted">({{ port.code }} · {{ port.transportMode }})</span>
                  </li>
                </ul>
              </td>
              <td class="px-4 py-3.5 text-xs leading-relaxed text-muted">
                {{ group.province.allowedAreas }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Reference Section 4: Crawlable Native <details> FAQ -->
    <section aria-labelledby="faq-heading" class="space-y-5">
      <div class="max-w-3xl space-y-1">
        <p class="text-xs font-bold tracking-widest text-teal uppercase">
          Common Immigration Questions
        </p>
        <h2 id="faq-heading" class="text-2xl font-bold text-ink">
          240-Hour Visa-Free Transit FAQ
        </h2>
      </div>

      <div class="space-y-3">
        <details
          v-for="(item, index) in faqItems"
          :key="item.question"
          class="exhibition-card group p-5"
          :open="index === 0"
        >
          <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-ink">
            <span>{{ item.question }}</span>
            <span class="shrink-0 text-sm font-bold text-teal transition-transform group-open:rotate-45" aria-hidden="true">
              +
            </span>
          </summary>
          <p class="mt-3 border-t border-border pt-3 text-sm leading-relaxed text-muted">
            {{ item.answer }}
          </p>
        </details>
      </div>
    </section>

    <!-- Connected Planning Next Steps -->
    <RelatedLinksGrid
      eyebrow="After Checking Eligibility"
      heading="Plan Your 10-Day Route, Rail, eSIM & First-Night Stay"
      :links="nextStepLinks"
    />
  </div>
</template>
