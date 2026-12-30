<script setup lang="ts">
import { buildBreadcrumbSchema, buildOrganizationSchema, buildWebPageSchema } from '~/utils/seo'

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const siteName = config.public.siteName
const contactEmail = config.public.contactEmail

const title = 'Editorial Policy'
const description =
  'Read ChinaWaybook’s editorial standards, primary source verification cadence, corrections desk process, and independence rules for China travel reporting.'

usePageSeo({
  title,
  description,
  path: '/editorial-policy/',
  jsonLd: [
    buildOrganizationSchema(siteUrl, siteName, contactEmail),
    buildWebPageSchema({
      type: 'WebPage',
      siteUrl,
      siteName,
      path: '/editorial-policy/',
      title,
      description,
    }),
    buildBreadcrumbSchema(siteUrl, [
      { name: 'Home', path: '/' },
      { name: 'Editorial Policy', path: '/editorial-policy/' },
    ]),
  ],
})
</script>

<template>
  <article class="mx-auto max-w-4xl space-y-12">
    <header class="space-y-4 border-b border-[var(--border-hairline)] pb-8">
      <p class="editorial-eyebrow text-[var(--accent-pine)]">
        STANDARDS &amp; VERIFICATION · CHINAWAYBOOK
      </p>
      <h1 class="font-serif text-3xl font-normal tracking-[-0.025em] text-[var(--ink-primary)] sm:text-5xl">
        Editorial Policy
      </h1>
      <p class="editorial-eyebrow text-[var(--ink-secondary)]">
        LAST REVIEWED · DECEMBER 2026
      </p>
      <p class="editorial-prose text-[var(--ink-secondary)]">
        ChinaWaybook is an independent English-language travel and culture publication. Every route table, transit
        calculator rule, museum gate briefing, and neighborhood comparison is researched against primary Chinese
        institutional sources and written for practical clarity rather than promotional hype.
      </p>
    </header>

    <section class="exhibition-card space-y-4 p-6 sm:p-8">
      <p class="editorial-eyebrow text-[var(--accent-pine)]">
        01 · PRIMARY SOURCES &amp; FACT VERIFICATION
      </p>
      <h2 class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
        How We Audit Operational Travel Facts
      </h2>
      <p class="text-base leading-relaxed text-[var(--ink-secondary)]">
        China’s entry regulations, museum reservation windows, and high-speed rail station pairings shift more
        frequently than legacy print guidebooks can track. Before publishing or updating any field guide, our desk
        cross-checks primary notices from official agencies and transport operators rather than recycling secondhand
        blog summaries.
      </p>
      <div class="overflow-x-auto pt-2">
        <table>
          <thead>
            <tr>
              <th scope="col">Coverage Area</th>
              <th scope="col">Primary Verification Authority</th>
              <th scope="col">Audit Cadence</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="font-semibold text-[var(--ink-primary)]">240-Hour Visa-Free Transit</td>
              <td class="text-[var(--ink-secondary)]">
                National Immigration Administration (NIA) bulletins, approved port rosters, and embassy notices
              </td>
              <td class="text-[var(--ink-secondary)]">Monthly &amp; upon policy changes</td>
            </tr>
            <tr>
              <td class="font-semibold text-[var(--ink-primary)]">High-Speed Rail &amp; Stations</td>
              <td class="text-[var(--ink-secondary)]">
                China Railway 12306 timetables, foreign-passport boarding procedures, and inter-station metro links
              </td>
              <td class="text-[var(--ink-secondary)]">Quarterly</td>
            </tr>
            <tr>
              <td class="font-semibold text-[var(--ink-primary)]">Monuments &amp; Museum Access</td>
              <td class="text-[var(--ink-secondary)]">
                Official palace and park ticketing portals, closure days, gate rules, and timed-entry windows
              </td>
              <td class="text-[var(--ink-secondary)]">Semi-annually &amp; peak season</td>
            </tr>
            <tr>
              <td class="font-semibold text-[var(--ink-primary)]">Payments, Connectivity &amp; Stays</td>
              <td class="text-[var(--ink-secondary)]">
                Foreign card binding limits in Alipay/WeChat Pay, roaming eSIM routing tests, and hotel check-in rules
              </td>
              <td class="text-[var(--ink-secondary)]">Quarterly</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="exhibition-card space-y-4 p-6 sm:p-8">
      <p class="editorial-eyebrow text-[var(--accent-pine)]">
        02 · VISUALS &amp; AI-ASSISTED ILLUSTRATIONS
      </p>
      <h2 class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
        Disclosure on Digital Plates &amp; Diagrams
      </h2>
      <p class="text-base leading-relaxed text-[var(--ink-secondary)]">
        Cover plates and atmospheric header illustrations on ChinaWaybook are digitally generated editorial visuals
        (including AI-assisted compositions and custom vector SVG schematics) designed for visual orientation and fast
        page performance. They are illustrative artwork rather than documentary field photographs. All policy rules,
        ticket prices, and transit timelines are verified independently against primary institutional notices.
      </p>
    </section>

    <section class="exhibition-card space-y-4 p-6 sm:p-8">
      <p class="editorial-eyebrow text-[var(--accent-pine)]">
        03 · COMMERCIAL SEPARATION
      </p>
      <h2 class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
        Advertising, Affiliates &amp; Editorial Independence
      </h2>
      <p class="text-base leading-relaxed text-[var(--ink-secondary)]">
        ChinaWaybook is funded by display advertising and clearly labeled referral links to travel infrastructure
        partners. We do not accept paid guest posts, sponsored itinerary placements, undisclosed press trips, or
        commercial edits to our district rankings or transport recommendations.
      </p>
      <p class="text-base leading-relaxed text-[var(--ink-secondary)]">
        All commercial referral links are marked with <code>rel="sponsored noopener noreferrer"</code> and documented in
        our
        <NuxtLink to="/affiliate-disclosure/" class="editorial-link font-semibold text-[var(--accent-seal)]">
          Affiliate Disclosure
        </NuxtLink>.
      </p>
    </section>

    <section class="exhibition-card space-y-4 p-6 sm:p-8">
      <p class="editorial-eyebrow text-[var(--accent-pine)]">
        04 · CORRECTIONS DESK
      </p>
      <h2 class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
        Reporting Outdated Information
      </h2>
      <p class="text-base leading-relaxed text-[var(--ink-secondary)]">
        When an official port rule, museum gate policy, or train schedule changes, we update the affected guide and
        reflect the revision date on the page. Readers who encounter discrepancies on the ground can write directly to
        our editorial desk via the
        <NuxtLink to="/contact/" class="editorial-link font-semibold text-[var(--accent-pine)]">
          Contact &amp; Corrections
        </NuxtLink>
        page or at
        <a :href="`mailto:${contactEmail}`" class="editorial-link font-semibold text-[var(--ink-primary)]">
          {{ contactEmail }}
        </a>.
      </p>
    </section>
  </article>
</template>
