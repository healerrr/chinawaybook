<script setup lang="ts">
import { buildWebPageSchema } from '~/utils/seo'

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const siteName = config.public.siteName
const contactEmail = config.public.contactEmail

const title = 'Terms of Use'
const description =
  'Terms of use for ChinaWaybook, covering our official travel and visa verification disclaimer, editorial copyright terms, and external booking liability.'

usePageSeo({
  title,
  description,
  path: '/terms/',
  jsonLd: buildWebPageSchema({
    type: 'WebPage',
    siteUrl,
    siteName,
    path: '/terms/',
    title,
    description,
  }),
})
</script>

<template>
  <article class="mx-auto max-w-4xl space-y-10">
    <header class="space-y-4 border-b border-[var(--border-hairline)] pb-8">
      <p class="editorial-eyebrow text-[var(--accent-pine)]">
        SITE TERMS &amp; DISCLAIMERS · CHINAWAYBOOK
      </p>
      <h1 class="font-serif text-3xl font-normal tracking-[-0.025em] text-[var(--ink-primary)] sm:text-5xl">
        Terms of Use
      </h1>
      <p class="editorial-eyebrow text-[var(--ink-secondary)]">
        LAST UPDATED · DECEMBER 2026
      </p>
      <p class="editorial-prose text-[var(--ink-secondary)]">
        By accessing or using ChinaWaybook, you agree to these Terms of Use. If you do not agree, please discontinue
        use of the Site.
      </p>
    </header>

    <section
      class="exhibition-card space-y-3 border-l-2 border-l-[var(--accent-seal)] bg-[var(--accent-seal-soft)]/50 p-6 sm:p-8"
      aria-labelledby="disclaimer-heading"
    >
      <h2 id="disclaimer-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
        1. Travel, Visa &amp; Transport Verification Disclaimer
      </h2>
      <p class="leading-relaxed text-[var(--ink-primary)]">
        All travel guides, 240-hour visa-free transit calculations, port lists, rail timetables, and ticketing notes on
        ChinaWaybook are provided strictly for informational planning purposes and do <strong>not</strong> constitute
        legal, immigration, or official government advice.
      </p>
      <p class="leading-relaxed text-[var(--ink-secondary)]">
        Entry policies, eligible nationalities, approved ports of entry, and cross-regional transit boundaries can
        change without notice. Before purchasing tickets or boarding any flight, you are solely responsible for
        verifying current entry requirements directly with China’s National Immigration Administration (NIA), the
        relevant Chinese embassy or consulate, and your operating airline.
      </p>
    </section>

    <section class="exhibition-card space-y-3 p-6 sm:p-8">
      <h2 class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
        2. Intellectual Property &amp; Editorial Assets
      </h2>
      <p class="leading-relaxed text-[var(--ink-secondary)]">
        All original editorial copy, structured itinerary datasets, visual plates, diagrams, and site code published on
        ChinaWaybook are protected by applicable copyright laws. You may share links to our pages or quote brief
        excerpts with clear attribution, but you may not scrape, republish full guides, or redistribute our assets
        commercially without written permission.
      </p>
    </section>

    <section class="exhibition-card space-y-3 p-6 sm:p-8">
      <h2 class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
        3. External Bookings &amp; Limitation of Liability
      </h2>
      <p class="leading-relaxed text-[var(--ink-secondary)]">
        ChinaWaybook does not sell airline tickets, rail tickets, hotel rooms, or eSIM services directly. Any
        reservations made through third-party partners (including Trip.com, Airalo, or Holafly) are governed solely by
        that provider’s terms and refund policies. To the fullest extent permitted by law, ChinaWaybook is not liable
        for denied boarding, immigration decisions, schedule disruptions, or third-party service issues.
      </p>
      <p class="text-sm text-[var(--ink-secondary)]">
        Questions regarding these terms may be sent to
        <a :href="`mailto:${contactEmail}`" class="editorial-link font-semibold text-[var(--accent-pine)]">{{ contactEmail }}</a>.
      </p>
    </section>
  </article>
</template>
