<script setup lang="ts">
import { getAllGuides } from '~/utils/content/guides'
import { getItineraryBySlug } from '~/utils/content/itineraries'
import { getAllLandmarks } from '~/utils/content/landmarks'
import { getAllStays } from '~/utils/content/stays'
import { getDioramaAsset } from '~/utils/diorama/assets'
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

const title = 'China 3D Travel Guide — Interactive Diorama Atlas & Visa-Free Trip Planner'
const description =
  'Plan an unforgettable China trip with museum-grade 3D landmark dioramas, a 240-hour visa-free transit calculator, high-speed rail guides, and curated stays.'

const faqItems: FaqSchemaItem[] = [
  {
    question: 'Can first-time international visitors see Beijing, Xi’an, Zhangjiajie, and Guilin in 10 days?',
    answer:
      'Yes. Linking these four stops north-to-south by high-speed rail and one short connector leg fits cleanly inside a 10-day itinerary—and aligns with China’s 240-hour visa-free transit window when you enter from one country and depart onward to a third country or region such as Hong Kong.',
  },
  {
    question: 'Do the 3D landmark dioramas slow down mobile browsers or consume heavy data?',
    answer:
      'No. Every 3D stage renders a lightweight 16:9 static exhibition poster first (under 50 KB WebP) so initial pages load immediately. On mobile devices, the Three.js viewer and compressed sub-100 KB GLB model download only when you explicitly tap Explore in 3D.',
  },
  {
    question: 'What are the top three things to set up before flying to China?',
    answer:
      'First, verify your visa or 240-hour transit eligibility and book an onward third-country/region ticket if using transit. Second, install a China eSIM with international routing so Google Maps, email, and translation work immediately on landing. Third, verify your passport and bind a foreign Visa or Mastercard inside both Alipay and WeChat Pay.',
  },
  {
    question: 'How does Your Trip Stack work across China 3D Guide?',
    answer:
      'Tap + Save to Trip Stack on any route, 3D landmark, stay district guide, or logistics checklist to pin it to your slide-out Trip Stack drawer. Your shortlist is stored privately in your own browser with no account signup required.',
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

const macroDiorama = getDioramaAsset('china-macro')
const classicItinerary = getItineraryBySlug('10-day-classic-china')
const landmarks = getAllLandmarks().map((landmark) => ({
  ...landmark,
  asset: getDioramaAsset(landmark.dioramaId),
}))
const stays = getAllStays()
const guides = getAllGuides()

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
    stayTo: '/itineraries/10-day-classic-china/',
    stayLabel: '10-Day Route',
  },
  {
    stop: 'Guilin & Yangshuo · Li River',
    nights: '3 Nights',
    terrain: '83 km Limestone Karst Waterway',
    railLeg: 'HSR South to Guilin / Hong Kong Exit',
    landmarkTo: '/landmarks/li-river/',
    stayTo: '/tools/240-hour-visa-free-checker/',
    stayLabel: '240h Exit Check',
  },
]
</script>

<template>
  <div class="space-y-16">
    <!-- Hero Exhibition Stage -->
    <section class="space-y-8">
      <div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div class="max-w-3xl space-y-4">
          <p class="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-teal uppercase">
            <span class="inline-block h-2 w-2 rounded-full bg-cinnabar" aria-hidden="true" />
            Museum Diorama Edition · English Overseas Guide
          </p>

          <h1 class="text-3xl font-bold tracking-tight text-ink sm:text-5xl">
            Understand China’s Geography, Landmarks &amp; Rail Routes in 3D
          </h1>

          <p class="text-lg leading-relaxed text-muted">
            China 3D Guide replaces flat wall-of-text travel blogs with interactive architectural dioramas, a verified
            240-hour visa-free transit calculator, and practical English logistics built for first-time international visitors.
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-3">
          <NuxtLink
            to="/tools/240-hour-visa-free-checker/"
            class="inline-flex items-center justify-center rounded-md bg-cinnabar px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-cinnabar-hover"
          >
            240-Hour Visa Checker →
          </NuxtLink>
          <NuxtLink
            to="/itineraries/10-day-classic-china/"
            class="inline-flex items-center justify-center rounded-md border border-border-strong bg-surface px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-teal hover:text-teal"
          >
            10-Day Classic Route
          </NuxtLink>
        </div>
      </div>

      <DioramaStage
        :title="macroDiorama.title"
        :caption="macroDiorama.caption"
        :model-url="macroDiorama.modelPath"
        :poster-src="macroDiorama.posterPath"
        :poster-alt="macroDiorama.posterAlt"
        fetch-priority="high"
        :initial-camera="macroDiorama.initialCamera"
        :hotspots="macroDiorama.hotspots"
        :camera-keyframes="classicItinerary.cameraKeyframes"
      />
    </section>

    <!-- Core Feature Strip: 240h Calculator + 10-Day Classic Route -->
    <section aria-labelledby="start-here-heading" class="space-y-6">
      <div class="space-y-1">
        <p class="text-xs font-bold tracking-widest text-teal uppercase">
          Start Here · Entry &amp; Spatial Route
        </p>
        <h2 id="start-here-heading" class="text-2xl font-bold text-ink">
          Verify Visa-Free Entry, Then Trace the 10-Day Corridor
        </h2>
      </div>

      <div class="grid gap-6 md:grid-cols-2">
        <article class="exhibition-card flex flex-col justify-between p-6">
          <div class="space-y-3">
            <p class="text-xs font-bold tracking-wider text-cinnabar uppercase">
              01 · Entry Compliance Tool
            </p>
            <h3 class="text-xl font-bold text-ink">
              240-Hour China Visa-Free Transit Calculator
            </h3>
            <p class="text-sm leading-relaxed text-muted">
              Check 57 eligible nationalities, 65 open ports across 24 provinces, and your exact departure deadline counted
              from 00:00 CST the day after arrival—plus a 3-step arrival checklist.
            </p>
          </div>
          <div class="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
            <NuxtLink
              to="/tools/240-hour-visa-free-checker/"
              class="text-sm font-bold text-cinnabar underline decoration-border-strong underline-offset-4 transition-colors hover:text-cinnabar-hover"
            >
              Launch Visa Calculator →
            </NuxtLink>
            <span class="text-xs font-semibold text-teal">57 Countries · 65 Ports</span>
          </div>
        </article>

        <article class="exhibition-card flex flex-col justify-between p-6">
          <div class="space-y-3">
            <p class="text-xs font-bold tracking-wider text-cinnabar uppercase">
              02 · Interactive Flagship Route
            </p>
            <h3 class="text-xl font-bold text-ink">
              {{ classicItinerary.name }}
            </h3>
            <p class="text-sm leading-relaxed text-muted">
              {{ classicItinerary.heroLead }}
            </p>
          </div>
          <div class="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
            <NuxtLink
              :to="classicItinerary.path"
              class="text-sm font-bold text-cinnabar underline decoration-border-strong underline-offset-4 transition-colors hover:text-cinnabar-hover"
            >
              Explore 10-Day Itinerary →
            </NuxtLink>
            <span class="text-xs font-semibold text-teal">Beijing → Xi’an → Zhangjiajie → Guilin</span>
          </div>
        </article>
      </div>
    </section>

    <!-- 4 Interactive 3D Landmark Diorama Gallery -->
    <section aria-labelledby="landmarks-gallery-heading" class="space-y-6">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <div class="space-y-1">
          <p class="text-xs font-bold tracking-widest text-teal uppercase">
            Architectural &amp; Topographic Collection
          </p>
          <h2 id="landmarks-gallery-heading" class="text-2xl font-bold text-ink">
            Four Signature 3D Landmark Dioramas
          </h2>
        </div>
        <p class="text-sm text-muted">
          Each page pairs a sub-100 KB compressed 3D model with gate strategies, ticketing tables, and FAQs.
        </p>
      </div>

      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <article
          v-for="landmark in landmarks"
          :key="landmark.slug"
          class="exhibition-card flex flex-col overflow-hidden"
        >
          <NuxtLink :to="landmark.path" class="block aspect-[16/9] overflow-hidden border-b border-border bg-surface-subtle">
            <img
              :src="landmark.asset.posterPath"
              :alt="landmark.asset.posterAlt"
              width="1280"
              height="720"
              loading="lazy"
              decoding="async"
              class="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
            >
          </NuxtLink>

          <div class="flex flex-1 flex-col justify-between p-5">
            <div class="space-y-2">
              <p class="text-xs font-bold tracking-wider text-teal uppercase">
                {{ landmark.region }}
              </p>
              <h3 class="text-base font-bold text-ink">
                <NuxtLink :to="landmark.path" class="transition-colors hover:text-cinnabar">
                  {{ landmark.shortTitle }}
                </NuxtLink>
              </h3>
              <p class="text-xs leading-relaxed text-muted">
                {{ landmark.seo.description }}
              </p>
            </div>

            <div class="mt-4 border-t border-border pt-3">
              <NuxtLink
                :to="landmark.path"
                class="text-xs font-bold text-cinnabar underline decoration-border-strong underline-offset-4 transition-colors hover:text-cinnabar-hover"
              >
                Inspect 3D Diorama →
              </NuxtLink>
            </div>
          </div>
        </article>
      </div>
    </section>

    <!-- Native SSR HTML Comparison Table of the 4-Stop Corridor -->
    <section aria-labelledby="corridor-table-heading" class="space-y-5">
      <div class="max-w-3xl space-y-1">
        <p class="text-xs font-bold tracking-widest text-teal uppercase">
          At-a-Glance Spatial Matrix
        </p>
        <h2 id="corridor-table-heading" class="text-2xl font-bold text-ink">
          Classic North-to-South Corridor Overview
        </h2>
      </div>

      <div class="exhibition-card overflow-x-auto">
        <table class="w-full min-w-[680px] border-collapse text-left text-sm">
          <thead>
            <tr class="border-b border-border bg-surface-subtle/70 text-xs font-bold tracking-wider text-muted uppercase">
              <th scope="col" class="px-4 py-3">
                Stop &amp; 3D Landmark
              </th>
              <th scope="col" class="px-4 py-3">
                Ideal Nights
              </th>
              <th scope="col" class="px-4 py-3">
                Spatial Character
              </th>
              <th scope="col" class="px-4 py-3">
                Corridor Connection
              </th>
              <th scope="col" class="px-4 py-3">
                Companion Guide
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border">
            <tr v-for="row in corridorSummaryRows" :key="row.stop" class="bg-surface">
              <th scope="row" class="bg-surface px-4 py-3 font-bold text-ink">
                <NuxtLink :to="row.landmarkTo" class="text-ink underline decoration-border-strong underline-offset-4 hover:text-cinnabar">
                  {{ row.stop }}
                </NuxtLink>
              </th>
              <td class="px-4 py-3 font-semibold text-teal">
                {{ row.nights }}
              </td>
              <td class="px-4 py-3 text-muted">
                {{ row.terrain }}
              </td>
              <td class="px-4 py-3 text-ink">
                {{ row.railLeg }}
              </td>
              <td class="px-4 py-3">
                <NuxtLink :to="row.stayTo" class="text-xs font-bold text-cinnabar underline underline-offset-4 hover:text-cinnabar-hover">
                  {{ row.stayLabel }} →
                </NuxtLink>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Neighborhood Stays & Field Logistics Directory -->
    <section aria-labelledby="logistics-hub-heading" class="space-y-6">
      <div class="space-y-1">
        <p class="text-xs font-bold tracking-widest text-teal uppercase">
          Field Logistics &amp; Neighborhood Stays
        </p>
        <h2 id="logistics-hub-heading" class="text-2xl font-bold text-ink">
          Solve Rail, Mobile Data, Payments &amp; Where to Stay
        </h2>
      </div>

      <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="guide in guides"
          :key="guide.slug"
          class="exhibition-card flex flex-col justify-between p-6"
        >
          <div class="space-y-2.5">
            <p class="text-xs font-bold tracking-wider text-teal uppercase">
              Field Guide · {{ guide.articleSection }}
            </p>
            <h3 class="text-lg font-bold text-ink">
              <NuxtLink :to="guide.path" class="transition-colors hover:text-cinnabar">
                {{ guide.breadcrumbLabel }}
              </NuxtLink>
            </h3>
            <p class="text-sm leading-relaxed text-muted">
              {{ guide.description }}
            </p>
          </div>
          <div class="mt-5 border-t border-border pt-3">
            <NuxtLink
              :to="guide.path"
              class="text-xs font-bold text-cinnabar underline decoration-border-strong underline-offset-4 transition-colors hover:text-cinnabar-hover"
            >
              Read Field Guide →
            </NuxtLink>
          </div>
        </article>

        <article
          v-for="stay in stays"
          :key="stay.slug"
          class="exhibition-card flex flex-col justify-between p-6"
        >
          <div class="space-y-2.5">
            <p class="text-xs font-bold tracking-wider text-teal uppercase">
              Neighborhood Stays · {{ stay.city }}
            </p>
            <h3 class="text-lg font-bold text-ink">
              <NuxtLink :to="stay.path" class="transition-colors hover:text-cinnabar">
                {{ stay.breadcrumbLabel }}
              </NuxtLink>
            </h3>
            <p class="text-sm leading-relaxed text-muted">
              {{ stay.description }}
            </p>
          </div>
          <div class="mt-5 border-t border-border pt-3">
            <NuxtLink
              :to="stay.path"
              class="text-xs font-bold text-cinnabar underline decoration-border-strong underline-offset-4 transition-colors hover:text-cinnabar-hover"
            >
              Compare Districts →
            </NuxtLink>
          </div>
        </article>
      </div>
    </section>

    <!-- Pre-Departure Affiliate Essential -->
    <section aria-labelledby="essentials-heading" class="space-y-5">
      <div class="space-y-1">
        <p class="text-xs font-bold tracking-widest text-teal uppercase">
          Pre-Departure Readiness
        </p>
        <h2 id="essentials-heading" class="text-2xl font-bold text-ink">
          Essential Connectivity Before You Land
        </h2>
      </div>

      <AffiliateCard placement-id="home-esim-airalo" page-slug="home" />
    </section>

    <!-- Crawlable Native <details> FAQ -->
    <section aria-labelledby="home-faq-heading" class="space-y-5">
      <div class="max-w-3xl space-y-1">
        <p class="text-xs font-bold tracking-widest text-teal uppercase">
          Planning Overview FAQ
        </p>
        <h2 id="home-faq-heading" class="text-2xl font-bold text-ink">
          Frequently Asked Questions About Planning China in 3D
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
  </div>
</template>
