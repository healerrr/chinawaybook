<script setup lang="ts">
import { buildWebPageSchema } from '~/utils/seo'

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const siteName = config.public.siteName
const contactEmail = config.public.contactEmail

const title = 'Terms of Use'
const description =
  'Terms of use for China 3D Guide, including our official travel and visa verification disclaimer, 3D intellectual property terms, and liability limits.'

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
  <article class="mx-auto max-w-4xl space-y-8">
    <header class="space-y-4 border-b border-border pb-8">
      <p class="text-xs font-bold tracking-widest text-teal uppercase">
        Site Terms &amp; Disclaimers
      </p>
      <h1 class="text-3xl font-bold text-ink sm:text-4xl">
        Terms of Use
      </h1>
      <p class="text-sm font-semibold text-muted">
        Last updated: December 2026
      </p>
      <p class="leading-relaxed text-muted">
        By accessing or using China 3D Guide, you agree to these Terms of Use. If you do not agree, please discontinue
        use of the Site.
      </p>
    </header>

    <section
      class="exhibition-card space-y-3 border-l-4 border-l-cinnabar bg-cinnabar-soft/40 p-6 sm:p-8"
      aria-labelledby="disclaimer-heading"
    >
      <h2 id="disclaimer-heading" class="text-xl font-bold text-ink">
        1. Travel, Visa &amp; Transport Verification Disclaimer
      </h2>
      <p class="leading-relaxed text-ink">
        All travel guides, 240-hour visa-free transit calculations, port lists, rail timetables, and ticketing notes on
        China 3D Guide are provided strictly for informational planning purposes and do <strong>not</strong> constitute
        legal, immigration, or official government advice.
      </p>
      <p class="leading-relaxed text-muted">
        Entry policies, eligible nationalities, approved ports of entry, and cross-regional transit boundaries can
        change without notice. Before purchasing tickets or boarding any flight, you are solely responsible for
        verifying current entry requirements directly with China’s National Immigration Administration (NIA), the
        relevant Chinese embassy or consulate, and your operating airline.
      </p>
    </section>

    <section class="exhibition-card space-y-3 p-6 sm:p-8">
      <h2 class="text-xl font-bold text-ink">
        2. Intellectual Property &amp; 3D Assets
      </h2>
      <p class="leading-relaxed text-muted">
        All original editorial copy, structured itinerary data, custom 3D diorama models, poster renders, and site code
        published on China 3D Guide are protected by applicable copyright laws. You may share links to our pages or
        quote brief excerpts with clear attribution, but you may not scrape, republish full guides, or redistribute our
        3D assets commercially without written permission.
      </p>
    </section>

    <section class="exhibition-card space-y-3 p-6 sm:p-8">
      <h2 class="text-xl font-bold text-ink">
        3. External Bookings &amp; Limitation of Liability
      </h2>
      <p class="leading-relaxed text-muted">
        China 3D Guide does not sell airline tickets, rail tickets, hotel rooms, or eSIM services directly. Any
        reservations made through third-party partners (including Trip.com, Airalo, or Holafly) are governed solely by
        that provider’s terms and refund policies. To the fullest extent permitted by law, China 3D Guide is not liable
        for denied boarding, immigration decisions, schedule disruptions, or third-party service issues.
      </p>
      <p class="text-sm text-muted">
        Questions regarding these terms may be sent to
        <a :href="`mailto:${contactEmail}`" class="font-semibold text-teal underline">{{ contactEmail }}</a>.
      </p>
    </section>
  </article>
</template>
