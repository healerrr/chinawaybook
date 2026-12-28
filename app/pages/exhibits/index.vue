<script setup lang="ts">
import { getEditorialPlate } from '~/utils/content/plates'
import { buildBreadcrumbSchema, buildWebPageSchema } from '~/utils/seo'

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const siteName = config.public.siteName

const path = '/exhibits/'
const title = 'Interactive Exhibits & Travel Tools — ChinaWaybook'
const description =
  'Interactive zero-WebGL SVG exhibits and transit tools from ChinaWaybook: Forbidden City Axis, 2,120 km Rail Profile, Terracotta Vaults, and Climate Matrix.'

const palacePlate = getEditorialPlate('forbidden-city')
const corridorPlate = getEditorialPlate('china-macro')
const terracottaPlate = getEditorialPlate('terracotta-army')
const climatePlate = getEditorialPlate('li-river')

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
          Built with pure SVG vector drafting, client-side rule engines, and full static prose—never heavy WebGL
          bundles—so every exhibit opens instantaneously on international mobile connections.
        </p>
      </div>
      <div class="lg:col-span-4 lg:text-right">
        <p class="editorial-eyebrow text-[var(--accent-pine)]">
          04 SVG EXHIBITS · 01 VISA ENGINE · ZERO WEBGL
        </p>
      </div>
    </header>

    <!-- Asymmetric 7/5 Lead Exhibit + Companion Rail Exhibit -->
    <section aria-labelledby="exhibit-catalog-heading" class="grid gap-10 lg:grid-cols-12">
      <h2 id="exhibit-catalog-heading" class="sr-only">
        Published Exhibits and Tools
      </h2>

      <!-- Exhibit 01 -->
      <article class="exhibition-card flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
        <div class="space-y-5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="editorial-eyebrow text-[var(--accent-seal)]">
              EXHIBIT 01 · ARCHITECTURAL SVG + AUDIO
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
          <span class="editorial-eyebrow text-[var(--ink-secondary)]">6 STATIONS · SVG + WEB AUDIO</span>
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

    <!-- Exhibit 04 + Tool 05 (6/6 Asymmetric Content Split) -->
    <section aria-labelledby="tools-band-heading" class="grid gap-10 border-t border-[var(--border-hairline)] pt-16 lg:grid-cols-12">
      <article class="exhibition-card flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
        <div class="space-y-4">
          <p class="editorial-eyebrow text-[var(--accent-seal)]">
            EXHIBIT 04 · 12-MONTH SEASONAL &amp; HOLIDAY MATRIX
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
          <h2 id="tools-band-heading" class="font-serif text-3xl font-normal text-[var(--ink-primary)]">
            <NuxtLink to="/exhibits/china-climate-calendar/" class="transition-colors hover:text-[var(--accent-seal)]">
              China 12-Month Climate &amp; Golden Week Crowd Planner
            </NuxtLink>
          </h2>
          <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
            Compare monthly temperatures, monsoon rainfall, and national holiday surges across Beijing, Xi’an,
            Zhangjiajie, Guilin, and Shanghai before choosing your flight dates.
          </p>
        </div>

        <div class="mt-6 border-t border-[var(--border-hairline)] pt-4">
          <NuxtLink
            to="/exhibits/china-climate-calendar/"
            class="editorial-link text-sm font-semibold text-[var(--accent-seal)]"
          >
            Launch Climate Matrix Exhibit →
          </NuxtLink>
        </div>
      </article>

      <div class="flex flex-col justify-between gap-6 lg:col-span-5">
        <article class="exhibition-card flex flex-1 flex-col justify-between p-6">
          <div class="space-y-3">
            <p class="editorial-eyebrow text-[var(--accent-pine)]">
              TOOL 05 · ENTRY COMPLIANCE ENGINE
            </p>
            <h3 class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
              <NuxtLink to="/tools/240-hour-visa-free-checker/" class="transition-colors hover:text-[var(--accent-seal)]">
                240-Hour China Visa-Free Transit Calculator
              </NuxtLink>
            </h3>
            <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
              Validate 57 eligible nationalities, 65 open ports across 24 provinces, and your exact departure cutoff
              counted from 00:00 CST the morning after arrival.
            </p>
          </div>
          <div class="mt-5 border-t border-[var(--border-hairline)] pt-3.5">
            <NuxtLink to="/tools/240-hour-visa-free-checker/" class="editorial-link text-sm font-semibold text-[var(--accent-seal)]">
              Open 240-Hour Calculator →
            </NuxtLink>
          </div>
        </article>

        <aside class="border border-[var(--border-hairline)] bg-[var(--bg-muted)] p-6">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            INTERACTIVE PHILOSOPHY
          </p>
          <p class="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
            Every ChinaWaybook exhibit pairs crisp SVG drafting with 600+ words of static prose, native comparison
            tables, and keyboard accessibility—built for instant mobile reading and full search crawlability.
          </p>
        </aside>
      </div>
    </section>
  </div>
</template>
