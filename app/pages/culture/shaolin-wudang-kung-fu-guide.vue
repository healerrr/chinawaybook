<script setup lang="ts">
import type { ArticleSidebarMeta, ArticleTocItem } from '~/components/EditorialArticleShell.vue'
import {
  getMartialArtsSites,
  MARTIAL_ARTS_BILINGUAL_CARDS,
  MARTIAL_ARTS_FAQS,
  MARTIAL_ARTS_PATH,
  MARTIAL_ARTS_TRIP_STACK,
  SHAOLIN_VS_WUDANG_COMPARISON,
} from '~/utils/content/martial-arts'
import { getEditorialPhoto } from '~/utils/content/photos'
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildFaqPageSchema,
  buildWebPageSchema,
} from '~/utils/seo'

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const siteName = config.public.siteName

const path = MARTIAL_ARTS_PATH
const title = 'Shaolin, Wudang & China’s Martial Arts Mountains — Guide'
const description =
  'Independent rail guide to Shaolin Temple, Wudang Mountain, Mount Emei, and Foshan—with Ming architecture, 240h visa rules, show times, and Chinese cards.'

const shaolinPhoto = getEditorialPhoto('shaolin-pagoda-forest')
const wudangPhoto = getEditorialPhoto('wudang-purple-cloud')

usePageSeo({
  title,
  description,
  path,
  ogType: 'article',
  ogImage: shaolinPhoto.src,
  ogImageAlt: shaolinPhoto.alt,
  jsonLd: [
    buildArticleSchema({
      siteUrl,
      siteName,
      path,
      headline: title,
      description,
      imagePath: shaolinPhoto.src,
      datePublished: '2026-12-29',
      dateModified: '2026-12-30',
      section: 'Culture & Martial Arts Heritage',
    }),
    buildWebPageSchema({
      siteUrl,
      siteName,
      path,
      title,
      description,
    }),
    buildFaqPageSchema(MARTIAL_ARTS_FAQS),
    buildBreadcrumbSchema(siteUrl, [
      { name: 'Home', path: '/' },
      { name: 'Culture', path: '/culture/' },
      { name: 'Shaolin & Wudang Guide', path },
    ]),
  ],
})

const sites = getMartialArtsSites()

const toc: ArticleTocItem[] = [
  { id: 'overview', label: 'Architecture & Living Lineage' },
  { id: 'four-mountains', label: 'Four Martial Arts Sites' },
  { id: 'shaolin-vs-wudang', label: 'Shaolin vs. Wudang Table' },
  { id: 'rail-visa-table', label: 'Rail, Tickets & 240h Matrix' },
  { id: 'training-scams', label: 'Classes, Scams & Official Rules' },
  { id: 'bilingual-cards', label: 'Chinese Driver & Gate Cards' },
  { id: 'faq', label: 'Frequently Asked Questions' },
]

const sidebarMeta: ArticleSidebarMeta[] = [
  { label: 'Sites Audited', value: 'Shaolin · Wudang · Emei · Foshan' },
  { label: '240h Transit', value: 'All 4 Sites Permitted' },
  { label: 'Primary Hubs', value: 'Luoyang · Wuhan · Chengdu · Guangzhou' },
  { label: 'Last Verified', value: 'Dec 2026 (NIA / 12306)' },
]
</script>

<template>
  <div class="space-y-14 lg:space-y-16">
    <!-- Breadcrumb & Editorial Masthead -->
    <header class="space-y-6 border-b border-[var(--border-hairline)] pb-12">
      <nav aria-label="Breadcrumb" class="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
        <NuxtLink to="/" class="editorial-link text-[var(--ink-secondary)] hover:text-[var(--accent-seal)]">
          Home
        </NuxtLink>
        <span aria-hidden="true">/</span>
        <NuxtLink to="/culture/" class="editorial-link text-[var(--ink-secondary)] hover:text-[var(--accent-seal)]">
          Culture
        </NuxtLink>
        <span aria-hidden="true">/</span>
        <span class="text-[var(--ink-primary)]">Shaolin &amp; Wudang Guide</span>
      </nav>

      <div class="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div class="space-y-4 lg:col-span-8">
          <p class="editorial-eyebrow text-[var(--accent-seal)]">
            CULTURE DOSSIER · MARTIAL ARTS ARCHITECTURE &amp; RAIL LOGISTICS · VERIFIED DEC 2026
          </p>
          <h1 class="font-serif text-4xl font-normal tracking-[-0.025em] text-[var(--ink-primary)] sm:text-5xl">
            Shaolin, Wudang &amp; China’s Martial Arts Mountains
          </h1>
          <p class="editorial-prose text-[var(--ink-secondary)]">
            Beyond film folklore, China’s historic martial arts centers are architectural monuments—from Songshan’s
            240-stupa brick Pagoda Forest and Ming Yongle’s cliff-bolted Taoist bronze halls to Foshan’s Song-era
            Wing Chun guilds. All four major sites connect smoothly by rail and fall inside China’s 240-hour visa-free
            transit boundaries.
          </p>
        </div>

        <div class="space-y-3 lg:col-span-4 lg:text-right">
          <TripStackButton :item="MARTIAL_ARTS_TRIP_STACK" />
          <p class="font-mono text-[11px] tracking-[0.1em] text-[var(--accent-pine)] uppercase">
            4 / 4 SITES ELIGIBLE FOR 240H TRANSIT
          </p>
        </div>
      </div>

      <!-- Documentary Hero Plate: Shaolin Pagoda Forest -->
      <EditorialPhotoFigure
        :priority="true"
        :media="{
          src: shaolinPhoto.src,
          width: shaolinPhoto.width,
          height: shaolinPhoto.height,
          alt: shaolinPhoto.alt,
          caption: shaolinPhoto.caption,
          badge: `${shaolinPhoto.figureNumber} · ${shaolinPhoto.location}`,
          credit: shaolinPhoto.credit,
          license: shaolinPhoto.license,
          sourceUrl: shaolinPhoto.sourceUrl,
        }"
      />

      <!-- 4-Column Quick Spec Bar -->
      <dl class="grid gap-px border border-[var(--border-hairline)] bg-[var(--border-hairline)] sm:grid-cols-2 lg:grid-cols-4">
        <div class="bg-[var(--bg-surface)] px-5 py-4">
          <dt class="editorial-eyebrow text-[var(--ink-secondary)]">NORTHERN CHAN LINEAGE</dt>
          <dd class="mt-1 font-serif text-lg font-normal text-[var(--ink-primary)]">Shaolin Temple (Henan)</dd>
          <dd class="text-xs text-[var(--ink-secondary)]">Via Luoyang Longmen HSR + 1h 15m</dd>
        </div>
        <div class="bg-[var(--bg-surface)] px-5 py-4">
          <dt class="editorial-eyebrow text-[var(--ink-secondary)]">TAOIST INTERNAL ARTS</dt>
          <dd class="mt-1 font-serif text-lg font-normal text-[var(--ink-primary)]">Wudang Mountain (Hubei)</dd>
          <dd class="text-xs text-[var(--ink-secondary)]">Direct Wudangshan West HSR</dd>
        </div>
        <div class="bg-[var(--bg-surface)] px-5 py-4">
          <dt class="editorial-eyebrow text-[var(--ink-secondary)]">SOUTHWEST HIGHLANDS</dt>
          <dd class="mt-1 font-serif text-lg font-normal text-[var(--ink-primary)]">Mount Emei (Sichuan)</dd>
          <dd class="text-xs text-[var(--ink-secondary)]">1h 15m HSR from Chengdu East</dd>
        </div>
        <div class="bg-[var(--bg-surface)] px-5 py-4">
          <dt class="editorial-eyebrow text-[var(--ink-secondary)]">SOUTHERN WING CHUN</dt>
          <dd class="mt-1 font-serif text-lg font-normal text-[var(--ink-primary)]">Foshan Ancestral Temple</dd>
          <dd class="text-xs text-[var(--ink-secondary)]">35m Guangfo Metro from Guangzhou</dd>
        </div>
      </dl>
    </header>

    <!-- 720px Main Reading Measure + 300px Sticky TOC & Ad Rail -->
    <EditorialArticleShell
      :toc="toc"
      :meta-items="sidebarMeta"
    >
      <!-- Section 01: Editorial Framing -->
      <section id="overview" class="scroll-mt-8 space-y-5">
        <div class="space-y-2">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            01 · ARCHITECTURAL &amp; GEOGRAPHIC CONTEXT
          </p>
          <h2 class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            Why Monastic Architecture Defines China’s Martial Traditions
          </h2>
        </div>

        <p class="text-base leading-relaxed text-[var(--ink-secondary)]">
          International travelers often approach Shaolin and Wudang expecting staged demonstrations alone, yet their
          most lasting impression is architectural. In 1412, Ming Emperor Yongle dispatched the same imperial design
          ministry constructing Beijing’s <NuxtLink to="/landmarks/forbidden-city/" class="editorial-link text-[var(--ink-primary)]">Forbidden City</NuxtLink>
          south to Hubei’s Wudang Mountains, ordering 300,000 artisans to anchor gilded bronze halls and vermilion
          courtyards onto sheer 1,600-meter peaks.
        </p>

        <p class="text-base leading-relaxed text-[var(--ink-secondary)]">
          Across the provincial border in Henan, Shaolin Monastery predates the Forbidden City by nine centuries.
          Walking fifteen minutes west of the tour-bus courtyards reveals the Pagoda Forest—more than 240 inscribed
          brick stupas recording Tang, Song, Yuan, Ming, and Qing abbots—backed by the quiet quartz-sandstone cliffs
          of Songshan’s Sanhuangzhai trail.
        </p>

        <p class="text-base leading-relaxed text-[var(--ink-secondary)]">
          Pairing either mountain with Sichuan’s Mount Emei or Guangdong’s Foshan Ancestral Temple turns a standard
          city circuit into a coherent study of how Buddhist meditation, Taoist cosmology, and Cantonese urban guilds
          shaped distinct physical disciplines across China’s geography.
        </p>

        <EditorialPhotoFigure
          class="pt-2"
          :media="{
            src: wudangPhoto.src,
            width: wudangPhoto.width,
            height: wudangPhoto.height,
            alt: wudangPhoto.alt,
            caption: wudangPhoto.caption,
            badge: `${wudangPhoto.figureNumber} · ${wudangPhoto.location}`,
            credit: wudangPhoto.credit,
            license: wudangPhoto.license,
            sourceUrl: wudangPhoto.sourceUrl,
          }"
        />
      </section>

      <!-- Section 02: Four Site Field Dossiers -->
      <section id="four-mountains" class="scroll-mt-8 space-y-8 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-2">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            02 · FOUR LIVING LINEAGES
          </p>
          <h2 class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            Field Dossiers: Shaolin, Wudang, Mount Emei &amp; Foshan
          </h2>
        </div>

        <div class="space-y-8">
          <article
            v-for="site in sites"
            :key="site.id"
            class="exhibition-card space-y-5 p-6 sm:p-7"
          >
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
              <span class="editorial-eyebrow text-[var(--accent-seal)]">
                {{ site.index }} · {{ site.province.toUpperCase() }} · {{ site.coordinates }}
              </span>
              <span class="border border-[var(--accent-pine)] bg-[var(--accent-pine-soft)] px-2.5 py-0.5 font-mono text-[10px] tracking-[0.1em] text-[var(--accent-pine)] uppercase">
                240h Transit Permitted
              </span>
            </div>

            <div class="space-y-1.5">
              <h3 class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
                {{ site.name }}
                <span class="ml-1.5 font-sans text-base font-normal text-[var(--ink-secondary)]">
                  {{ site.chineseName }}
                </span>
              </h3>
              <p class="font-mono text-xs tracking-[0.06em] text-[var(--accent-pine)]">
                {{ site.lineage }} · Founded {{ site.founded }}
              </p>
            </div>

            <p class="text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              {{ site.summary }}
            </p>

            <dl class="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs sm:text-sm">
              <div class="grid gap-1 px-4 py-3 sm:grid-cols-12">
                <dt class="editorial-eyebrow text-[var(--ink-secondary)] sm:col-span-4">ARCHITECTURE</dt>
                <dd class="text-[var(--ink-primary)] sm:col-span-8">{{ site.architecturalFocus }}</dd>
              </div>
              <div class="grid gap-1 px-4 py-3 sm:grid-cols-12">
                <dt class="editorial-eyebrow text-[var(--ink-secondary)] sm:col-span-4">RAIL &amp; TRANSFER</dt>
                <dd class="text-[var(--ink-primary)] sm:col-span-8">{{ site.railGateway }}</dd>
              </div>
              <div class="grid gap-1 px-4 py-3 sm:grid-cols-12">
                <dt class="editorial-eyebrow text-[var(--ink-secondary)] sm:col-span-4">TICKETS &amp; PASS</dt>
                <dd class="text-[var(--ink-secondary)] sm:col-span-8">{{ site.ticketSummary }}</dd>
              </div>
              <div class="grid gap-1 px-4 py-3 sm:grid-cols-12">
                <dt class="editorial-eyebrow text-[var(--ink-secondary)] sm:col-span-4">240H TRANSIT</dt>
                <dd class="font-medium text-[var(--accent-pine)] sm:col-span-8">{{ site.visa240h }}</dd>
              </div>
            </dl>

            <div class="border-l-2 border-[var(--accent-pine)] bg-[var(--bg-muted)] px-4 py-3 text-xs leading-relaxed text-[var(--ink-secondary)]">
              <strong class="font-semibold text-[var(--ink-primary)]">Field strategy:</strong> {{ site.fieldTip }}
            </div>

            <div class="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs">
              <span class="font-mono text-[11px] text-[var(--ink-secondary)]">
                IDEAL STAY: <strong class="font-semibold text-[var(--ink-primary)]">{{ site.idealStay }}</strong>
              </span>
              <NuxtLink :to="site.pairedRoutePath" class="editorial-link font-semibold text-[var(--accent-seal)]">
                {{ site.pairedRouteLabel }} →
              </NuxtLink>
            </div>
          </article>
        </div>
      </section>

      <!-- Section 03: Shaolin vs Wudang Decision Table -->
      <section id="shaolin-vs-wudang" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-2">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            03 · CHOOSING BETWEEN THE TWO PEAKS
          </p>
          <h2 class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            Shaolin Temple vs. Wudang Mountain: Head-to-Head
          </h2>
          <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
            Most two-week itineraries only have room for one mountain monastery detour. Compare logistics, architectural
            character, and crowd intensity before locking in rail tickets.
          </p>
        </div>

        <p class="editorial-eyebrow text-[var(--ink-secondary)] md:hidden">
          Swipe table horizontally →
        </p>

        <div class="exhibition-card overflow-x-auto">
          <table class="w-full min-w-[620px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr class="border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] font-mono text-[10px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
                <th scope="col" class="px-4 py-3 font-medium">Dimension</th>
                <th scope="col" class="px-4 py-3 font-medium">Shaolin Temple (Henan)</th>
                <th scope="col" class="px-4 py-3 font-medium">Wudang Mountain (Hubei)</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--border-hairline)]">
              <tr v-for="row in SHAOLIN_VS_WUDANG_COMPARISON" :key="row.dimension" class="bg-[var(--bg-surface)]">
                <th scope="row" class="bg-[var(--bg-surface)] px-4 py-3 font-semibold text-[var(--ink-primary)]">
                  {{ row.dimension }}
                </th>
                <td class="px-4 py-3 text-[var(--ink-secondary)]">{{ row.shaolin }}</td>
                <td class="px-4 py-3 text-[var(--ink-secondary)]">{{ row.wudang }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- Section 04: 4-Site Rail, Station & 240h Summary Table -->
      <section id="rail-visa-table" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-2">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            04 · HIGH-SPEED RAIL &amp; TRANSIT MATRIX
          </p>
          <h2 class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            Station Connections, Stay Length &amp; 240-Hour Visa Eligibility
          </h2>
        </div>

        <p class="editorial-eyebrow text-[var(--ink-secondary)] md:hidden">
          Swipe table horizontally →
        </p>

        <div class="exhibition-card overflow-x-auto">
          <table class="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr class="border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] font-mono text-[10px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
                <th scope="col" class="px-4 py-3 font-medium">Destination</th>
                <th scope="col" class="px-4 py-3 font-medium">Chinese Rail Route</th>
                <th scope="col" class="px-4 py-3 font-medium">Ideal Stay</th>
                <th scope="col" class="px-4 py-3 font-medium">240h TWOV Scope</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--border-hairline)]">
              <tr v-for="site in sites" :key="`matrix-${site.id}`" class="bg-[var(--bg-surface)]">
                <th scope="row" class="bg-[var(--bg-surface)] px-4 py-3 font-semibold text-[var(--ink-primary)]">
                  {{ site.name }}
                  <span class="block text-[11px] font-normal text-[var(--ink-secondary)]">{{ site.province }}</span>
                </th>
                <td class="px-4 py-3 text-[var(--ink-primary)]">{{ site.stationZh }}</td>
                <td class="px-4 py-3 text-[var(--ink-secondary)]">{{ site.idealStay }}</td>
                <td class="px-4 py-3 font-medium text-[var(--accent-pine)]">{{ site.visa240h }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- Section 05: Training Ethics, Anti-Scam Notes & Official Disclaimer -->
      <section id="training-scams" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-2">
          <p class="editorial-eyebrow text-[var(--accent-seal)]">
            05 · TRAINING REALITIES &amp; ANTI-SCAM PROTOCOL
          </p>
          <h2 class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            Short-Term Kung Fu &amp; Tai Chi Classes vs. Roadside Traps
          </h2>
        </div>

        <p class="text-base leading-relaxed text-[var(--ink-secondary)]">
          Both Dengfeng (below Shaolin) and Wudangshan Town host dozens of licensed residential martial arts academies
          welcoming international students for structured training blocks ranging from one week to six months. If you
          only have a single afternoon, expect an introductory cultural session—stance fundamentals, breath work, or
          basic Tai Chi posture—booked through your hotel or a vetted local academy rather than street brokers outside
          the gate.
        </p>

        <p class="text-base leading-relaxed text-[var(--ink-secondary)]">
          Three recurring tourist traps are easy to sidestep: (1) drivers at Luoyang Railway Station quoting inflated
          "private temple access" detours to roadside commercial halls, (2) unsolicited "monk fortune-telling" or
          oversized incense bundles priced at 200–600 CNY inside temple forecourts, and (3) missing the final ~17:00
          public return bus from Shaolin back to Luoyang without a pre-arranged return car.
        </p>

        <aside
          aria-label="Official verification notice"
          class="border-l-2 border-[var(--accent-seal)] bg-[var(--bg-muted)] px-5 py-4 text-xs leading-relaxed text-[var(--ink-secondary)]"
        >
          <p class="editorial-eyebrow text-[var(--accent-seal)]">
            OFFICIAL VERIFICATION NOTICE
          </p>
          <p class="mt-1.5">
            Scenic admission bundles, cable-car maintenance closures (especially winter ice days on Wudang and Mount
            Emei), daily martial arts demonstration times, and 240-hour visa-free transit port rules can shift
            seasonally. Always verify live schedules, passport reservation requirements, and transit boundaries directly
            via official scenic portals, China Railway 12306, and National Immigration Administration (NIA) releases
            before departure.
          </p>
        </aside>

        <AffiliateCard
          placement-id="guide-trains-trip"
          page-slug="shaolin-wudang-kung-fu-guide"
        />
      </section>

      <!-- Section 06: 4 Full-Screen Offline Chinese Station & Gate Cards -->
      <BilingualTaxiCard
        :cards="MARTIAL_ARTS_BILINGUAL_CARDS"
        eyebrow="06 · BILINGUAL STATION & GATE CARDS"
        heading="Show-to-Driver Chinese Cards for Shaolin, Wudang & Foshan"
        intro="Tap any card below to display large Chinese characters and Pinyin for DiDi drivers, taxi stands, or station attendants—preventing detours to old railway terminals or unofficial roadside stops."
      />

      <!-- Section 07: Native Crawlable <details> FAQ -->
      <section id="faq" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-2">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            07 · FREQUENTLY ASKED QUESTIONS
          </p>
          <h2 class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            Planning Shaolin, Wudang &amp; Martial Arts Travel Independently
          </h2>
        </div>

        <div class="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          <details
            v-for="(item, idx) in MARTIAL_ARTS_FAQS"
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
</template>
