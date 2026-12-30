<script setup lang="ts">
import { computed, ref } from 'vue'
import type { ArticleSidebarMeta, ArticleTocItem } from '~/components/EditorialArticleShell.vue'
import { resolveCityHotelAffiliate } from '~/data/affiliates'
import {
  getCityDossierBySlug,
  getRelatedCityDossiers,
} from '~/utils/content/city-dossiers'
import { UNDERRATED_CITIES_PATH } from '~/utils/content/daily-cities'
import type { BilingualCardItem } from '~/utils/content/taxi-cards'
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildFaqPageSchema,
  buildWebPageSchema,
} from '~/utils/seo'
import { VISA_RULES } from '~/utils/visa-calculator'

const route = useRoute()
const slug = String(route.params.slug || '').trim().toLowerCase()
const city = getCityDossierBySlug(slug)

if (!city) {
  throw createError({
    statusCode: 404,
    statusMessage: 'City guide not found',
  })
}

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const siteName = config.public.siteName

const path = city.path
const title = city.seoTitle
const description = city.seoDescription

usePageSeo({
  title,
  description,
  path,
  ogType: 'article',
  ogImage: city.photo.src,
  ogImageAlt: city.photo.alt,
  jsonLd: [
    buildWebPageSchema({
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
      imagePath: city.photo.src,
      datePublished: '2026-12-30',
      dateModified: '2026-12-30',
      section: `${city.region} China · ${city.province}`,
    }),
    buildFaqPageSchema(city.faqs),
    buildBreadcrumbSchema(siteUrl, [
      { name: 'Home', path: '/' },
      { name: 'Cities', path: '/cities/' },
      { name: '20 Underrated Cities', path: UNDERRATED_CITIES_PATH },
      { name: city.name, path },
    ]),
  ],
})

const activeModalCard = ref<BilingualCardItem | null>(null)
const hotelAffiliate = computed(() => resolveCityHotelAffiliate(city.id))
const nearbyCities = getRelatedCityDossiers(city.id)

const toc: ArticleTocItem[] = [
  { id: 'why-go', label: `Why Visit ${city.name}` },
  { id: 'key-sights', label: 'Key Sights & Entry Table' },
  { id: 'two-day-plan', label: 'Sample 2-Day Rail Pacing' },
  { id: 'where-to-stay', label: 'Where to Stay' },
  { id: 'getting-around', label: 'Rail Station & Driver Cards' },
  { id: 'regional-table', label: 'What to Eat' },
  { id: 'city-faq', label: `${city.name} Travel FAQ` },
]

const sidebarMeta: ArticleSidebarMeta[] = [
  { label: 'PROVINCE', value: city.province },
  { label: 'RAIL ACCESS', value: `${city.hsrTime} (${city.nearestHub})` },
  { label: 'IDEAL STAY', value: `${city.idealNights} · ${city.bestMonths}` },
  { label: '240H TRANSIT', value: city.visa240h === 'permitted' ? 'Permitted' : '30-Day / L-Visa' },
]

const relatedLinks = [
  ...nearbyCities.slice(0, 3).map(neighbor => ({
    title: `${neighbor.name} (${neighbor.chineseName}) Travel Guide`,
    category: `${neighbor.region} · ${neighbor.province}`,
    description: neighbor.tagline,
    to: neighbor.path,
    meta: `${neighbor.hsrTime} · ${neighbor.idealNights}`,
  })),
  {
    title: city.pairedRouteLabel,
    category: 'Paired Planning Guide',
    description: `Connect ${city.name} cleanly with your main China arrival hub, rail transfer strategy, and stay basecamp.`,
    to: city.pairedRoutePath,
    meta: 'Linear Rail Pairing',
  },
]
</script>

<template>
  <article class="space-y-14 lg:space-y-16">
    <!-- Breadcrumb + Archival City Masthead -->
    <header class="space-y-6 border-b border-[var(--border-hairline)] pb-10">
      <nav aria-label="Breadcrumb" class="editorial-eyebrow flex flex-wrap items-center gap-2 text-[var(--ink-secondary)]">
        <NuxtLink to="/" class="transition-colors hover:text-[var(--ink-primary)]">
          Home
        </NuxtLink>
        <span aria-hidden="true">/</span>
        <NuxtLink to="/cities/" class="transition-colors hover:text-[var(--ink-primary)]">
          Cities
        </NuxtLink>
        <span aria-hidden="true">/</span>
        <NuxtLink :to="UNDERRATED_CITIES_PATH" class="transition-colors hover:text-[var(--ink-primary)]">
          20 Underrated Cities
        </NuxtLink>
        <span aria-hidden="true">/</span>
        <span class="text-[var(--accent-seal)]">{{ city.name }}</span>
      </nav>

      <div class="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div class="max-w-3xl space-y-3.5">
          <div class="flex flex-wrap items-center gap-2.5">
            <p class="editorial-eyebrow text-[var(--accent-pine)]">
              CITY {{ city.index }} · {{ city.region.toUpperCase() }} · {{ city.province.toUpperCase() }} · {{ city.coordinates }}
            </p>
            <span
              class="border px-2 py-0.5 font-mono text-[10px] tracking-[0.1em] uppercase"
              :class="
                city.visa240h === 'permitted'
                  ? 'border-[var(--accent-pine)] bg-[var(--accent-pine-soft)] text-[var(--accent-pine)]'
                  : 'border-[var(--accent-seal)] bg-[var(--accent-seal-soft)] text-[var(--accent-seal)]'
              "
            >
              {{ city.visa240h === 'permitted' ? '240h Transit Permitted' : '30-Day / L-Visa Required' }}
            </span>
          </div>

          <h1 class="font-serif text-3xl font-normal tracking-[-0.025em] text-[var(--ink-primary)] sm:text-5xl">
            {{ city.name }} Travel Guide
            <span class="ml-2 font-sans text-2xl font-normal text-[var(--ink-secondary)] sm:text-3xl">
              {{ city.chineseName }}
            </span>
          </h1>

          <p class="font-serif text-lg italic leading-snug text-[var(--ink-primary)] sm:text-xl">
            {{ city.tagline }}
          </p>

          <p class="editorial-prose text-[var(--ink-secondary)]">
            {{ city.summary }}
          </p>

          <div class="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              class="cursor-pointer border border-[var(--ink-primary)] bg-[var(--ink-primary)] px-4 py-2 font-mono text-xs tracking-[0.1em] text-[var(--bg-surface)] uppercase transition-colors hover:border-[var(--accent-seal)] hover:bg-[var(--accent-seal)]"
              @click="activeModalCard = city.driverCards[0]!"
            >
              Show {{ city.hsrStationZh }} Card →
            </button>
            <NuxtLink
              to="/tools/240-hour-visa-free-checker/"
              class="inline-flex items-center border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 font-mono text-xs tracking-[0.1em] text-[var(--ink-primary)] uppercase transition-colors hover:border-[var(--accent-pine)] hover:text-[var(--accent-pine)]"
            >
              Verify Entry Eligibility →
            </NuxtLink>
            <a
              href="#two-day-plan"
              class="inline-flex items-center border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2 font-mono text-xs tracking-[0.1em] text-[var(--accent-pine)] uppercase transition-colors hover:border-[var(--accent-pine)]"
            >
              2-Day Plan ↓
            </a>
          </div>
        </div>

        <div class="shrink-0 lg:pt-6">
          <TripStackButton :item="city.tripStack" />
        </div>
      </div>

      <!-- Compact Practical Field Spec Strip -->
      <dl class="grid gap-px border border-[var(--border-hairline)] bg-[var(--border-hairline)] sm:grid-cols-2 lg:grid-cols-4">
        <div class="bg-[var(--bg-surface)] p-4">
          <dt class="editorial-eyebrow text-[var(--ink-secondary)]">HIGH-SPEED RAIL</dt>
          <dd class="mt-1 font-serif text-lg text-[var(--ink-primary)]">{{ city.hsrTime }}</dd>
          <dd class="text-xs text-[var(--ink-secondary)]">from {{ city.nearestHub }}</dd>
        </div>
        <div class="bg-[var(--bg-surface)] p-4">
          <dt class="editorial-eyebrow text-[var(--ink-secondary)]">PRIMARY STATION</dt>
          <dd class="mt-1 font-sans text-base font-semibold text-[var(--ink-primary)]">{{ city.hsrStationZh }}</dd>
          <dd class="font-mono text-[11px] text-[var(--ink-secondary)]">{{ city.hsrStationEn }}</dd>
        </div>
        <div class="bg-[var(--bg-surface)] p-4">
          <dt class="editorial-eyebrow text-[var(--ink-secondary)]">IDEAL PACE &amp; SEASON</dt>
          <dd class="mt-1 font-serif text-lg text-[var(--accent-pine)]">{{ city.idealNights }}</dd>
          <dd class="text-xs text-[var(--ink-secondary)]">Best: {{ city.bestMonths }}</dd>
        </div>
        <div class="bg-[var(--bg-surface)] p-4">
          <dt class="editorial-eyebrow text-[var(--ink-secondary)]">240H TRANSIT NOTE</dt>
          <dd
            class="mt-1 font-mono text-xs font-semibold uppercase"
            :class="city.visa240h === 'permitted' ? 'text-[var(--accent-pine)]' : 'text-[var(--accent-seal)]'"
          >
            {{ city.visa240h === 'permitted' ? '240h Eligible Zone' : '30-Day / L-Visa Needed' }}
          </dd>
          <dd class="mt-0.5 text-xs leading-snug text-[var(--ink-secondary)]">{{ city.visaNote }}</dd>
        </div>
      </dl>

      <EditorialPhotoFigure
        :priority="true"
        :media="{
          src: city.photo.src,
          width: city.photo.width,
          height: city.photo.height,
          alt: city.photo.alt,
          caption: `FIG. ${city.index} — ${city.photo.caption}`,
          badge: `${city.name} · ${city.province}`,
          credit: city.photo.credit,
          license: city.photo.license,
          sourceUrl: city.photo.sourceUrl,
        }"
      />
    </header>

    <!-- 720px Editorial Reading Column + 300px Sticky TOC & Ad Rail -->
    <EditorialArticleShell :toc="toc" :meta-items="sidebarMeta">
      <!-- 01 · Why Visit -->
      <section id="why-go" aria-labelledby="why-go-heading" class="scroll-mt-8 space-y-4">
        <p class="editorial-eyebrow text-[var(--accent-pine)]">
          01 · FIELD OVERVIEW
        </p>
        <h2 id="why-go-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
          Why Add {{ city.name }} to Your China Rail Route
        </h2>
        <div class="editorial-prose space-y-4 text-[var(--ink-primary)]">
          <p v-for="(paragraph, idx) in city.whyGo" :key="`why-${idx}`">
            {{ paragraph }}
          </p>
        </div>
      </section>

      <!-- 02 · Key Sights & Entry Table -->
      <section id="key-sights" aria-labelledby="sights-heading" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-1.5">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            02 · ARCHITECTURE, WALKING &amp; TIMING
          </p>
          <h2 id="sights-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            Key Sights, Timing Windows &amp; Ticket Notes in {{ city.name }}
          </h2>
        </div>

        <p class="editorial-eyebrow text-[var(--ink-secondary)] md:hidden">
          Swipe table horizontally →
        </p>

        <div class="exhibition-card overflow-x-auto">
          <table class="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr class="border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] font-mono text-[11px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
                <th scope="col" class="w-48 px-4 py-3.5 font-medium">Site (Chinese)</th>
                <th scope="col" class="w-36 px-4 py-3.5 font-medium">Best Window</th>
                <th scope="col" class="w-36 px-4 py-3.5 font-medium">Typical Entry</th>
                <th scope="col" class="px-4 py-3.5 font-medium">Field Tactic</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--border-hairline)]">
              <tr v-for="sight in city.sights" :key="sight.name" class="bg-[var(--bg-surface)] align-top">
                <th scope="row" class="bg-[var(--bg-surface)] px-4 py-3.5 font-semibold text-[var(--ink-primary)]">
                  {{ sight.name }}
                  <span class="mt-0.5 block font-sans text-xs font-normal text-[var(--ink-secondary)]">
                    {{ sight.chineseName }}
                  </span>
                </th>
                <td class="px-4 py-3.5 font-mono text-xs text-[var(--accent-pine)]">
                  {{ sight.timingWindow }}
                </td>
                <td class="px-4 py-3.5 font-mono text-xs text-[var(--ink-primary)]">
                  {{ sight.entryFee }}
                </td>
                <td class="px-4 py-3.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {{ sight.insiderNote }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- 03 · Sample 2-Day Pacing Plan -->
      <section id="two-day-plan" aria-labelledby="plan-heading" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-1.5">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            03 · RECOMMENDED PACING · {{ city.idealNights.toUpperCase() }}
          </p>
          <h2 id="plan-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            How to Structure Two Days in {{ city.name }}
          </h2>
        </div>

        <div class="space-y-5">
          <article
            v-for="dayPlan in city.twoDayPlan"
            :key="dayPlan.day"
            class="exhibition-card space-y-4 p-5 sm:p-6"
          >
            <div class="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
              <span class="editorial-eyebrow text-[var(--accent-seal)]">{{ dayPlan.day }}</span>
              <h3 class="font-serif text-xl font-normal text-[var(--ink-primary)]">
                {{ dayPlan.title }}
              </h3>
            </div>

            <dl class="space-y-3 text-sm leading-relaxed">
              <div class="grid gap-1 sm:grid-cols-12 sm:gap-4">
                <dt class="editorial-eyebrow text-[var(--accent-pine)] sm:col-span-3">MORNING</dt>
                <dd class="text-[var(--ink-secondary)] sm:col-span-9">{{ dayPlan.morning }}</dd>
              </div>
              <div class="grid gap-1 border-t border-[var(--border-hairline)] pt-3 sm:grid-cols-12 sm:gap-4">
                <dt class="editorial-eyebrow text-[var(--accent-pine)] sm:col-span-3">AFTERNOON</dt>
                <dd class="text-[var(--ink-secondary)] sm:col-span-9">{{ dayPlan.afternoon }}</dd>
              </div>
              <div class="grid gap-1 border-t border-[var(--border-hairline)] pt-3 sm:grid-cols-12 sm:gap-4">
                <dt class="editorial-eyebrow text-[var(--accent-seal)] sm:col-span-3">EVENING</dt>
                <dd class="text-[var(--ink-secondary)] sm:col-span-9">{{ dayPlan.evening }}</dd>
              </div>
            </dl>
          </article>
        </div>
      </section>

      <!-- 04 · Where to Stay + City-Matched Hotel Affiliate -->
      <section id="where-to-stay" aria-labelledby="stay-heading" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-1.5">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            04 · NEIGHBORHOOD BASECAMPS
          </p>
          <h2 id="stay-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            Where to Stay in {{ city.name }}
          </h2>
        </div>

        <div class="grid gap-5 md:grid-cols-2">
          <article
            v-for="area in city.whereToStay"
            :key="area.name"
            class="exhibition-card flex flex-col justify-between gap-3 p-5"
          >
            <div class="space-y-2">
              <p class="editorial-eyebrow text-[var(--accent-seal)]">{{ area.chineseName }}</p>
              <h3 class="font-serif text-xl font-normal text-[var(--ink-primary)]">{{ area.name }}</h3>
              <p class="text-xs leading-relaxed text-[var(--ink-secondary)]">
                <strong class="font-semibold text-[var(--ink-primary)]">Best for:</strong> {{ area.bestFor }}
              </p>
              <p class="text-xs leading-relaxed text-[var(--ink-secondary)]">
                <strong class="font-semibold text-[var(--ink-primary)]">Station transfer:</strong> {{ area.stationTransfer }}
              </p>
            </div>
            <p class="border-t border-[var(--border-hairline)] pt-2.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
              {{ area.bookingNote }}
            </p>
          </article>
        </div>

        <AffiliateCard
          placement-id="visa-step3-trip-hotels"
          :page-slug="`city-${city.id}`"
          :path-override="hotelAffiliate.hotelPath"
          :query-override="hotelAffiliate.hotelQuery"
          :title-override="hotelAffiliate.title"
          :description-override="hotelAffiliate.description"
          :cta-label-override="hotelAffiliate.ctaLabel"
          :badge-override="hotelAffiliate.badge"
        />
      </section>

      <!-- 05 · Rail Stations, Local Transit & Bilingual Driver Cards -->
      <section id="getting-around" aria-labelledby="transit-heading" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-1.5">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            05 · STATION TRANSFERS &amp; CHINESE DRIVER CARDS
          </p>
          <h2 id="transit-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            Reaching {{ city.name }} by Rail &amp; Getting Around Locally
          </h2>
        </div>

        <p class="editorial-prose text-[var(--ink-primary)]">
          {{ city.gettingAround }}
        </p>

        <p class="border-l-2 border-l-[var(--accent-seal)] bg-[var(--bg-muted)] px-4 py-3 text-xs leading-relaxed text-[var(--ink-primary)]">
          <strong class="font-mono tracking-[0.08em] text-[var(--accent-seal)] uppercase">Station Note ·</strong>
          {{ city.stationCaution }}
        </p>

        <div class="grid gap-4 sm:grid-cols-2">
          <article
            v-for="card in city.driverCards"
            :key="card.id"
            class="exhibition-card flex flex-col justify-between gap-4 p-5"
          >
            <div class="space-y-2">
              <span class="editorial-eyebrow text-[var(--accent-pine)]">{{ card.badge }}</span>
              <h3 class="font-serif text-base font-normal text-[var(--ink-primary)]">{{ card.englishTitle }}</h3>
              <div class="space-y-1 border-y border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2.5">
                <p class="font-sans text-lg font-semibold text-[var(--ink-primary)]">{{ card.chineseMain }}</p>
                <p class="font-mono text-[11px] text-[var(--accent-pine)]">{{ card.pinyin }}</p>
              </div>
            </div>

            <button
              type="button"
              class="w-full cursor-pointer border border-[var(--ink-primary)] bg-[var(--ink-primary)] px-3.5 py-2 font-mono text-[11px] tracking-[0.1em] text-[var(--bg-surface)] uppercase transition-colors hover:border-[var(--accent-seal)] hover:bg-[var(--accent-seal)]"
              @click="activeModalCard = card"
            >
              Show Full-Screen Card →
            </button>
          </article>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-secondary)]">
          <span>Want an offline 1080×1440 PNG card with your exact {{ city.name }} hotel address?</span>
          <NuxtLink to="/tools/chinese-phrase-cards/" class="editorial-link font-semibold text-[var(--accent-seal)]">
            Open Offline Phrase Card Generator →
          </NuxtLink>
        </div>

        <AffiliateCard
          placement-id="guide-trains-trip"
          :page-slug="`city-${city.id}`"
          :title-override="`Check Live Bullet Trains to ${city.name} (${city.hsrStationZh})`"
          :description-override="`Search English schedules and foreign-passport e-tickets connecting ${city.nearestHub} and ${city.hsrStationEn} (${city.hsrTime}) up to 15 days ahead.`"
          :cta-label-override="`Check ${city.name} Rail Schedules`"
          :badge-override="`${city.name} · High-Speed Rail`"
          compact
        />
      </section>

      <!-- 06 · Regional Table -->
      <section id="regional-table" aria-labelledby="food-heading" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-1.5">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            06 · REGIONAL TABLE
          </p>
          <h2 id="food-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            Three Local Dishes to Order in {{ city.name }}
          </h2>
        </div>

        <dl class="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          <div
            v-for="dish in city.dishes"
            :key="dish.name"
            class="grid gap-1.5 bg-[var(--bg-surface)] px-4 py-4 sm:grid-cols-12 sm:gap-4"
          >
            <dt class="sm:col-span-5">
              <span class="block font-serif text-lg font-normal text-[var(--ink-primary)]">{{ dish.name }}</span>
              <span class="font-sans text-xs text-[var(--accent-seal)]">{{ dish.chineseName }}</span>
            </dt>
            <dd class="text-xs leading-relaxed text-[var(--ink-secondary)] sm:col-span-7">
              {{ dish.note }}
            </dd>
          </div>
        </dl>

        <p class="text-xs text-[var(--ink-secondary)]">
          Navigating table QR menus or severe food allergies? See our
          <NuxtLink to="/guides/china-food-dietary-qr-ordering/" class="editorial-link font-semibold text-[var(--accent-pine)]">
            China Dining, QR Ordering &amp; Allergy Cards Guide →
          </NuxtLink>
        </p>
      </section>

      <!-- Official Verification Disclaimer -->
      <aside
        role="note"
        aria-label="Official immigration and railway verification notice"
        class="exhibition-card border-l-2 border-l-[var(--accent-seal)] bg-[var(--bg-muted)] p-5 text-xs leading-relaxed text-[var(--ink-secondary)]"
      >
        <p class="editorial-eyebrow text-[var(--accent-seal)]">
          OFFICIAL VERIFICATION NOTICE · VERIFIED DEC 2026
        </p>
        <p class="mt-1.5">
          <strong class="text-[var(--ink-primary)]">{{ city.name }} Entry Rule:</strong> {{ city.visaNote }}
          Always verify current permitted ports, regional travel boundaries, train timetables, and scenic ticket
          release windows directly via the
          <a
            :href="VISA_RULES.policy.authorityUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="editorial-link font-semibold text-[var(--accent-pine)]"
          >
            NIA 240-Hour Transit Notice ↗
          </a>,
          <a
            :href="VISA_RULES.unilateral30DayPolicy.authorityUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="editorial-link font-semibold text-[var(--accent-pine)]"
          >
            NIA 30-Day Visa-Free Notice ↗
          </a>, and China Railway 12306 before booking non-refundable travel.
        </p>
      </aside>

      <!-- 07 · Unique City FAQ -->
      <section id="city-faq" aria-labelledby="city-faq-heading" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-1.5">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            07 · FREQUENTLY ASKED QUESTIONS
          </p>
          <h2 id="city-faq-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            {{ city.name }} Planning Questions
          </h2>
        </div>

        <div class="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          <details
            v-for="(item, idx) in city.faqs"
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

    <!-- Connected Regional Rail Neighbors -->
    <RelatedLinksGrid
      :links="relatedLinks"
      :heading="`Continue Your Route Beyond ${city.name}`"
      eyebrow="CONNECTED RAIL STOPS & BASECAMPS"
    />

    <BilingualCardModal
      :card="activeModalCard"
      @close="activeModalCard = null"
    />
  </article>
</template>
