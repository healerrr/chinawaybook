<script setup lang="ts">
import { getEditorialPlate } from '~/utils/content/plates'
import { buildBreadcrumbSchema, buildWebPageSchema } from '~/utils/seo'

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const siteName = config.public.siteName

const path = '/exhibits/'
const title = 'China Travel Tools & Interactive Visual Exhibits'
const description =
  'Practical China travel calculators and interactive architectural diagrams: 240h & 30-day visa checker, trip cost estimator, offline PNG cards & arrival hub.'

const palacePlate = getEditorialPlate('forbidden-city')
const corridorPlate = getEditorialPlate('china-macro')
const terracottaPlate = getEditorialPlate('terracotta-army')
const climatePlate = getEditorialPlate('li-river')
const suzhouPlate = getEditorialPlate('suzhou-gardens')
const pandaPlate = getEditorialPlate('chengdu-panda-base')

usePageSeo({
  title,
  description,
  path,
  ogImage: palacePlate.src,
  ogImageAlt: palacePlate.alt,
  jsonLd: [
    buildWebPageSchema({
      type: 'CollectionPage',
      siteUrl,
      siteName,
      path,
      title,
      description,
    }),
    buildBreadcrumbSchema(siteUrl, [
      { name: 'Home', path: '/' },
      { name: 'Exhibits', path },
    ]),
  ],
})
</script>

<template>
  <div class="space-y-20 lg:space-y-24">
    <header class="grid gap-8 border-b border-[var(--border-hairline)] pb-12 lg:grid-cols-12 lg:items-end">
      <div class="space-y-4 lg:col-span-8">
        <p class="editorial-eyebrow text-[var(--accent-seal)]">
          CHANNEL 04 · INTERACTIVE EXHIBITS &amp; TOOLS
        </p>
        <h1 class="font-serif text-4xl font-normal tracking-[-0.025em] text-[var(--ink-primary)] sm:text-5xl">
          Lightweight Architectural Diagrams &amp; Transit Calculators
        </h1>
        <p class="editorial-prose text-[var(--ink-secondary)]">
          Interactive architectural plans, high-speed rail elevation profiles, and trip cost calculators designed to load
          instantaneously on mobile travel connections—each paired with an in-depth static field essay.
        </p>
      </div>
      <div class="lg:col-span-4 lg:text-right">
        <p class="editorial-eyebrow text-[var(--accent-pine)]">
          04 TRAVEL TOOLS · 06 VISUAL EXHIBITS
        </p>
      </div>
    </header>

    <!-- Practical Travel Assistant Tools Strip -->
    <section aria-labelledby="practical-tools-heading" class="space-y-5">
      <div class="space-y-1">
        <p class="editorial-eyebrow text-[var(--accent-seal)]">
          CORE PRACTICAL PLANNING &amp; ARRIVAL TOOLS
        </p>
        <h2 id="practical-tools-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
          Entry, Cost, Offline Cards &amp; Landing-Day Utilities
        </h2>
      </div>

      <div class="grid gap-5 md:grid-cols-2">
        <NuxtLink to="/tools/240-hour-visa-free-checker/" class="exhibition-card group flex flex-col justify-between gap-3 p-6 hover:border-[var(--accent-seal)]">
          <div class="space-y-1.5">
            <p class="editorial-eyebrow text-[var(--accent-seal)]">TOOL 01 · ENTRY COMPLIANCE</p>
            <h3 class="font-serif text-2xl font-normal text-[var(--ink-primary)] group-hover:text-[var(--accent-seal)]">
              240-Hour Transit &amp; 30-Day Visa-Free Calculator
            </h3>
            <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
              Check 57 transit nationalities (65 ports), optional exit timestamps, and the 50-country 30-day unilateral policy with direct NIA citations.
            </p>
          </div>
          <span class="font-mono text-xs tracking-[0.08em] text-[var(--accent-pine)] uppercase">Open Entry Checker →</span>
        </NuxtLink>

        <NuxtLink to="/tools/chinese-phrase-cards/" class="exhibition-card group flex flex-col justify-between gap-3 p-6 hover:border-[var(--accent-seal)]">
          <div class="space-y-1.5">
            <p class="editorial-eyebrow text-[var(--accent-seal)]">TOOL 02 · OFFLINE PNG EXPORT</p>
            <h3 class="font-serif text-2xl font-normal text-[var(--ink-primary)] group-hover:text-[var(--accent-seal)]">
              Offline Chinese Phrase &amp; Hotel Address Card Generator
            </h3>
            <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
              Enter your hotel’s Chinese address or choose taxi, rail, peanut allergy, and celiac cards—save 1080×1440 PNG images for offline use.
            </p>
          </div>
          <span class="font-mono text-xs tracking-[0.08em] text-[var(--accent-pine)] uppercase">Create Offline PNG Cards →</span>
        </NuxtLink>

        <NuxtLink to="/exhibits/china-trip-budget-estimator/" class="exhibition-card group flex flex-col justify-between gap-3 p-6 hover:border-[var(--accent-seal)]">
          <div class="space-y-1.5">
            <p class="editorial-eyebrow text-[var(--accent-pine)]">TOOL 03 · CNY / USD LEDGER</p>
            <h3 class="font-serif text-2xl font-normal text-[var(--ink-primary)] group-hover:text-[var(--accent-seal)]">
              China Trip Cost &amp; High-Speed Rail Budget Calculator
            </h3>
            <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
              Model 5–21 day budgets across 6 cities, 3 hotel tiers, and Fuxing seat classes, save exact snapshots, and compare live city hotel rates.
            </p>
          </div>
          <span class="font-mono text-xs tracking-[0.08em] text-[var(--accent-pine)] uppercase">Model Trip Budget →</span>
        </NuxtLink>

        <NuxtLink to="/first-day/" class="exhibition-card group flex flex-col justify-between gap-3 p-6 hover:border-[var(--accent-seal)]">
          <div class="space-y-1.5">
            <p class="editorial-eyebrow text-[var(--accent-pine)]">TOOL 04 · LANDING DAY</p>
            <h3 class="font-serif text-2xl font-normal text-[var(--ink-primary)] group-hover:text-[var(--accent-seal)]">
              I’ve Just Landed — Airport Arrival &amp; First 24h Hub
            </h3>
            <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
              Pick PEK/PKX, PVG/SHA, CAN, TFU, XIY, or HK West Kowloon for express rail fares, late-night cutoffs, Alipay Metro QR, and NIA 12367 help.
            </p>
          </div>
          <span class="font-mono text-xs tracking-[0.08em] text-[var(--accent-pine)] uppercase">Open Arrival Hub →</span>
        </NuxtLink>
      </div>
    </section>

    <!-- Band 1: Asymmetric 7/5 Lead Exhibit 01 + Exhibits 02 & 03 -->
    <section aria-labelledby="exhibit-catalog-heading" class="grid gap-10 lg:grid-cols-12">
      <h2 id="exhibit-catalog-heading" class="sr-only">
        Published Architectural and Corridor Exhibits
      </h2>

      <!-- Exhibit 01 -->
      <article class="exhibition-card flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
        <div class="space-y-5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="editorial-eyebrow text-[var(--accent-seal)]">
              EXHIBIT 01 · ARCHITECTURAL PLAN + AUDIO
            </span>
            <span class="editorial-eyebrow text-[var(--accent-pine)]">
              BEIJING · 1,450 M AXIS
            </span>
          </div>

          <NuxtLink to="/exhibits/forbidden-city-axis/" class="editorial-plate-frame block aspect-[16/9]">
            <img
              :src="palacePlate.src"
              :alt="palacePlate.alt"
              :width="palacePlate.width"
              :height="palacePlate.height"
              fetchpriority="high"
              decoding="async"
              class="editorial-plate-img h-full w-full object-cover"
            >
          </NuxtLink>

          <h3 class="font-serif text-3xl font-normal text-[var(--ink-primary)]">
            <NuxtLink to="/exhibits/forbidden-city-axis/" class="transition-colors hover:text-[var(--accent-seal)]">
              The Forbidden City Central Axis: Plan &amp; Elevation Scrubber
            </NuxtLink>
          </h3>

          <p class="text-base leading-relaxed text-[var(--ink-secondary)]">
            Scrub south to north from Meridian Gate across the three-tiered white marble terraces to Jingshan Hilltop.
            Compare roof-ridge elevations, inspect midday tour-group bottlenecks, and read our 650-word architectural
            field essay below the stage.
          </p>
        </div>

        <div class="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-5">
          <NuxtLink
            to="/exhibits/forbidden-city-axis/"
            class="inline-flex items-center border border-[var(--accent-seal)] bg-[var(--accent-seal)] px-5 py-2.5 text-sm font-semibold text-[var(--bg-surface)] transition-colors hover:bg-[var(--accent-seal-hover)]"
          >
            Launch Exhibit 01 →
          </NuxtLink>
          <span class="editorial-eyebrow text-[var(--ink-secondary)]">6 STATIONS · PLAN &amp; AUDIO</span>
        </div>
      </article>

      <!-- Exhibit 02 & Exhibit 03 Stacked -->
      <div class="flex flex-col justify-between gap-6 lg:col-span-5">
        <article class="exhibition-card flex flex-1 flex-col justify-between p-6">
          <div class="space-y-3.5">
            <p class="editorial-eyebrow text-[var(--accent-seal)]">
              EXHIBIT 02 · TOPOGRAPHIC RAIL PROFILE
            </p>
            <NuxtLink to="/exhibits/china-rail-corridor/" class="editorial-plate-frame block aspect-[16/9]">
              <img
                :src="corridorPlate.src"
                :alt="corridorPlate.alt"
                :width="corridorPlate.width"
                :height="corridorPlate.height"
                loading="lazy"
                decoding="async"
                class="editorial-plate-img h-full w-full object-cover"
              >
            </NuxtLink>
            <h3 class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
              <NuxtLink to="/exhibits/china-rail-corridor/" class="transition-colors hover:text-[var(--accent-seal)]">
                China 2,120 km High-Speed Rail Corridor
              </NuxtLink>
            </h3>
            <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
              Scrub elevation and cruising speed from Beijing West across the 1,350 m Qinling barrier to Xi’an,
              Zhangjiajie, Guilin, and Hong Kong West Kowloon—comparing all-rail against hybrid flight routing.
            </p>
          </div>
          <div class="mt-5 border-t border-[var(--border-hairline)] pt-3.5">
            <NuxtLink to="/exhibits/china-rail-corridor/" class="editorial-link text-sm font-semibold text-[var(--accent-seal)]">
              Launch Rail Profile Exhibit →
            </NuxtLink>
          </div>
        </article>

        <article class="exhibition-card flex flex-1 flex-col justify-between p-6">
          <div class="space-y-3.5">
            <p class="editorial-eyebrow text-[var(--accent-seal)]">
              EXHIBIT 03 · ARCHAEOLOGICAL CUTAWAY
            </p>
            <NuxtLink to="/exhibits/terracotta-vaults/" class="editorial-plate-frame block aspect-[16/9]">
              <img
                :src="terracottaPlate.src"
                :alt="terracottaPlate.alt"
                :width="terracottaPlate.width"
                :height="terracottaPlate.height"
                loading="lazy"
                decoding="async"
                class="editorial-plate-img h-full w-full object-cover"
              >
            </NuxtLink>
            <h3 class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
              <NuxtLink to="/exhibits/terracotta-vaults/" class="transition-colors hover:text-[var(--accent-seal)]">
                Terracotta Army Vaults: Pits 1–3 &amp; Anti-Crowd Loop
              </NuxtLink>
            </h3>
            <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
              Inspect Qin military battle order across Pits 1, 2, 3, and Lishan Garden’s Bronze Chariots Museum,
              toggling the optimal 08:30 walking sequence ahead of Xi’an tour coaches.
            </p>
          </div>
          <div class="mt-5 border-t border-[var(--border-hairline)] pt-3.5">
            <NuxtLink to="/exhibits/terracotta-vaults/" class="editorial-link text-sm font-semibold text-[var(--accent-seal)]">
              Launch Terracotta Vaults Exhibit →
            </NuxtLink>
          </div>
        </article>
      </div>
    </section>

    <!-- Band 2: Exhibits 04, 05 & 06 (Asymmetric 5/7 Split) -->
    <section aria-labelledby="new-exhibits-heading" class="grid gap-10 border-t border-[var(--border-hairline)] pt-16 lg:grid-cols-12">
      <h2 id="new-exhibits-heading" class="sr-only">
        Climate, Budget, and Courtyard Architecture Exhibits
      </h2>

      <!-- Left 5 Cols: Exhibit 04 & Exhibit 05 -->
      <div class="flex flex-col justify-between gap-6 lg:col-span-5">
        <article class="exhibition-card flex flex-1 flex-col justify-between p-6">
          <div class="space-y-3.5">
            <p class="editorial-eyebrow text-[var(--accent-seal)]">
              EXHIBIT 04 · 12-MONTH SEASONAL MATRIX
            </p>
            <NuxtLink to="/exhibits/china-climate-calendar/" class="editorial-plate-frame block aspect-[16/9]">
              <img
                :src="climatePlate.src"
                :alt="climatePlate.alt"
                :width="climatePlate.width"
                :height="climatePlate.height"
                loading="lazy"
                decoding="async"
                class="editorial-plate-img h-full w-full object-cover"
              >
            </NuxtLink>
            <h3 class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
              <NuxtLink to="/exhibits/china-climate-calendar/" class="transition-colors hover:text-[var(--accent-seal)]">
                China 12-Month Climate &amp; Golden Week Planner
              </NuxtLink>
            </h3>
            <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
              Compare monthly temperatures, monsoon rainfall, and national holiday surges across five hubs before
              choosing your flight dates.
            </p>
          </div>
          <div class="mt-5 border-t border-[var(--border-hairline)] pt-3.5">
            <NuxtLink to="/exhibits/china-climate-calendar/" class="editorial-link text-sm font-semibold text-[var(--accent-seal)]">
              Launch Climate Matrix Exhibit →
            </NuxtLink>
          </div>
        </article>

        <article class="exhibition-card flex flex-1 flex-col justify-between p-6">
          <div class="space-y-3.5">
            <p class="editorial-eyebrow text-[var(--accent-seal)]">
              EXHIBIT 05 · CNY / USD COST LEDGER
            </p>
            <NuxtLink to="/exhibits/china-trip-budget-estimator/" class="editorial-plate-frame block aspect-[16/9]">
              <img
                :src="pandaPlate.src"
                :alt="pandaPlate.alt"
                :width="pandaPlate.width"
                :height="pandaPlate.height"
                loading="lazy"
                decoding="async"
                class="editorial-plate-img h-full w-full object-cover"
              >
            </NuxtLink>
            <h3 class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
              <NuxtLink to="/exhibits/china-trip-budget-estimator/" class="transition-colors hover:text-[var(--accent-seal)]">
                China Travel Budget &amp; High-Speed Rail Estimator
              </NuxtLink>
            </h3>
            <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
              Model daily spend across 6 cities, 3 hotel tiers, and 2nd/1st/Business rail classes—complete with solo
              occupancy math and the 200 RMB Alipay fee rule.
            </p>
          </div>
          <div class="mt-5 border-t border-[var(--border-hairline)] pt-3.5">
            <NuxtLink to="/exhibits/china-trip-budget-estimator/" class="editorial-link text-sm font-semibold text-[var(--accent-seal)]">
              Launch Budget Estimator Exhibit →
            </NuxtLink>
          </div>
        </article>
      </div>

      <!-- Right 7 Cols: Lead Architectural Feature Exhibit 06 + Tool 07 -->
      <div class="flex flex-col justify-between gap-6 lg:col-span-7">
        <article class="exhibition-card flex flex-1 flex-col justify-between p-6 sm:p-8">
          <div class="space-y-5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="editorial-eyebrow text-[var(--accent-seal)]">
                EXHIBIT 06 · DUAL ARCHITECTURAL ANATOMY
              </span>
              <span class="editorial-eyebrow text-[var(--accent-pine)]">
                SIHEYUAN + DOU-GONG TIMBER
              </span>
            </div>

            <NuxtLink to="/exhibits/chinese-courtyard-anatomy/" class="editorial-plate-frame block aspect-[16/9]">
              <img
                :src="suzhouPlate.src"
                :alt="suzhouPlate.alt"
                :width="suzhouPlate.width"
                :height="suzhouPlate.height"
                loading="lazy"
                decoding="async"
                class="editorial-plate-img h-full w-full object-cover"
              >
            </NuxtLink>

            <h3 class="font-serif text-3xl font-normal text-[var(--ink-primary)]">
              <NuxtLink to="/exhibits/chinese-courtyard-anatomy/" class="transition-colors hover:text-[var(--accent-seal)]">
                Chinese Courtyard House (Siheyuan) &amp; Nail-Free Dou-Gong Brackets
              </NuxtLink>
            </h3>

            <p class="text-base leading-relaxed text-[var(--ink-secondary)]">
              Toggle between a Beijing Siheyuan residential plan and a dissected Dou-Gong eaves cross-section to inspect
              how winter solar angles, brick screen walls, and unbolted timber joinery absorbed centuries of northern
              weather and seismic shear.
            </p>
          </div>

          <div class="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-5">
            <NuxtLink
              to="/exhibits/chinese-courtyard-anatomy/"
              class="inline-flex items-center border border-[var(--accent-seal)] bg-[var(--accent-seal)] px-5 py-2.5 text-sm font-semibold text-[var(--bg-surface)] transition-colors hover:bg-[var(--accent-seal-hover)]"
            >
              Launch Exhibit 06 →
            </NuxtLink>
            <span class="editorial-eyebrow text-[var(--ink-secondary)]">11 NODES · 2 VIEWS · AUDIO</span>
          </div>
        </article>

        <!-- Tool 07: 240-Hour Visa Compliance Engine -->
        <article class="exhibition-card flex flex-col justify-between p-6 sm:flex-row sm:items-center sm:gap-6">
          <div class="space-y-2">
            <p class="editorial-eyebrow text-[var(--accent-pine)]">
              TOOL 07 · ENTRY COMPLIANCE ENGINE
            </p>
            <h3 class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
              <NuxtLink to="/tools/240-hour-visa-free-checker/" class="transition-colors hover:text-[var(--accent-seal)]">
                240-Hour China Visa-Free Transit Calculator
              </NuxtLink>
            </h3>
            <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
              Check 57 eligible nationalities, 65 open ports across 24 provinces, and your estimated departure cutoff
              counted from 00:00 China Standard Time (UTC+8) the morning after arrival.
            </p>
          </div>
          <NuxtLink
            to="/tools/240-hour-visa-free-checker/"
            class="mt-4 inline-flex shrink-0 items-center border border-[var(--ink-primary)] bg-[var(--ink-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--bg-surface)] transition-colors hover:border-[var(--accent-seal)] hover:bg-[var(--accent-seal)] sm:mt-0"
          >
            Open Calculator →
          </NuxtLink>
        </article>
      </div>
    </section>
  </div>
</template>
