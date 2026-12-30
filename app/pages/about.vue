<script setup lang="ts">
import { buildOrganizationSchema, buildWebPageSchema } from '~/utils/seo'

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const siteName = config.public.siteName

const title = 'About Us'
const description =
  'Learn how ChinaWaybook researches primary Chinese institutional notices, builds travel calculators, and discloses digital illustrations and affiliate links.'

usePageSeo({
  title,
  description,
  path: '/about/',
  jsonLd: [
    buildOrganizationSchema(siteUrl, siteName, config.public.contactEmail),
    buildWebPageSchema({
      type: 'AboutPage',
      siteUrl,
      siteName,
      path: '/about/',
      title,
      description,
    }),
  ],
})
</script>

<template>
  <article class="mx-auto max-w-4xl space-y-12">
    <header class="space-y-4 border-b border-[var(--border-hairline)] pb-8">
      <p class="editorial-eyebrow text-[var(--accent-pine)]">
        EDITORIAL MISSION &amp; TRANSPARENCY · CHINAWAYBOOK
      </p>
      <h1 class="font-serif text-3xl font-normal tracking-[-0.025em] text-[var(--ink-primary)] sm:text-5xl">
        About ChinaWaybook
      </h1>
      <p class="editorial-prose text-[var(--ink-secondary)]">
        ChinaWaybook is an independent English-language travel reference and interactive planning publication designed
        to make China’s entry rules, high-speed rail logistics, museum access windows, and regional geography clear
        before you book a single ticket.
      </p>
    </header>

    <section class="exhibition-card space-y-4 p-6 sm:p-8">
      <p class="editorial-eyebrow text-[var(--accent-pine)]">
        01 · PUBLICATION APPROACH
      </p>
      <h2 class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
        Why a Structured Reference &amp; Tool Format?
      </h2>
      <p class="leading-relaxed text-[var(--ink-primary)]">
        First-time visitors planning a route across Beijing, Xi’an, Zhangjiajie, Chengdu, Guilin, and Shanghai rarely
        suffer from a shortage of opinion listicles—they struggle with operational constraints. Exact railway station
        pairs, 15-day ticket release clocks, timed museum gates, and 240-hour vs. 30-day visa-free boundaries determine
        whether a trip runs smoothly or stalls at an airport check-in counter.
      </p>
      <p class="leading-relaxed text-[var(--ink-secondary)]">
        Every guide on ChinaWaybook pairs concise English explanations with structured comparison tables, lightweight
        browser calculators, and offline-ready bilingual Chinese cards built for fast mobile access.
      </p>
    </section>

    <section class="exhibition-card space-y-4 p-6 sm:p-8">
      <p class="editorial-eyebrow text-[var(--accent-pine)]">
        02 · AUTHORSHIP &amp; RESEARCH METHODOLOGY
      </p>
      <h2 class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
        How ChinaWaybook Is Researched &amp; Maintained
      </h2>
      <p class="leading-relaxed text-[var(--ink-primary)]">
        ChinaWaybook is published by an independent editorial research desk focused on China inbound travel logistics.
        We do not publish under fictional correspondent personas or invent fabricated eyewitness itineraries. Instead,
        every operational rule, port roster, admission fee, and fare benchmark is compiled directly from primary
        official Chinese institutional releases and public operator documentation, then stamped with its source and
        last verification date next to the relevant rule or table.
      </p>
      <p class="leading-relaxed text-[var(--ink-secondary)]">
        Where rules depend on individual carrier enforcement (such as airline Timatic checks) or live restaurant
        kitchens (such as severe food allergies and celiac cross-contact), our tools explicitly flag what is verified
        from published policy versus what travelers must still confirm directly before boarding or eating.
      </p>
    </section>

    <section class="exhibition-card space-y-4 border-l-2 border-l-[var(--accent-pine)] p-6 sm:p-8">
      <p class="editorial-eyebrow text-[var(--accent-pine)]">
        03 · VISUALS &amp; ILLUSTRATION DISCLOSURE
      </p>
      <h2 class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
        Digital Plates &amp; AI-Assisted Editorial Artwork
      </h2>
      <p class="leading-relaxed text-[var(--ink-primary)]">
        In the interest of full reader transparency: the cover plates, architectural diagrams, and atmospheric header
        artwork displayed across ChinaWaybook are digitally produced visual illustrations—including AI-assisted
        editorial compositions and custom SVG schematics—created to convey spatial orientation and magazine art
        direction rather than presented as unedited on-location news photography.
      </p>
      <p class="leading-relaxed text-[var(--ink-secondary)]">
        All factual claims, visa-free port lists, rail travel times, ticket windows, and dietary safety wording are
        checked separately against primary institutional documentation rather than inferred from illustrations.
      </p>
    </section>

    <section class="space-y-4">
      <p class="editorial-eyebrow text-[var(--accent-pine)]">
        04 · PRIMARY SOURCES &amp; AUDIT CADENCE
      </p>
      <h2 class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
        Primary Authorities We Reference
      </h2>
      <div class="exhibition-card overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Coverage Area</th>
              <th scope="col">Primary Verification Sources</th>
              <th scope="col">Review Cadence</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="font-semibold text-[var(--ink-primary)]">240-Hour Transit &amp; 30-Day Visa-Free</td>
              <td class="text-[var(--ink-secondary)]">
                National Immigration Administration (<a href="https://en.nia.gov.cn/n147418/n147463/c183412/content.html" target="_blank" rel="noopener noreferrer" class="editorial-link text-[var(--accent-pine)]">240h Policy</a> &amp;
                <a href="https://en.nia.gov.cn/n147418/n147463/c243408/content.html" target="_blank" rel="noopener noreferrer" class="editorial-link text-[var(--accent-pine)]">30-Day Q&amp;A</a>) and Chinese embassy notices
              </td>
              <td class="text-[var(--ink-secondary)]">Reviewed monthly &amp; on policy updates</td>
            </tr>
            <tr>
              <td class="font-semibold text-[var(--ink-primary)]">High-Speed Rail &amp; Ticketing</td>
              <td class="text-[var(--ink-secondary)]">
                China State Railway Group (12306) published timetables, station pairs, and foreign-passport e-ticket rules
              </td>
              <td class="text-[var(--ink-secondary)]">Reviewed quarterly</td>
            </tr>
            <tr>
              <td class="font-semibold text-[var(--ink-primary)]">Landmarks &amp; Neighborhood Stays</td>
              <td class="text-[var(--ink-secondary)]">
                Official palace, museum, and national-park ticketing portals, gate closures, and metro transit maps
              </td>
              <td class="text-[var(--ink-secondary)]">Reviewed semi-annually</td>
            </tr>
            <tr>
              <td class="font-semibold text-[var(--ink-primary)]">Payments, Connectivity &amp; Safety</td>
              <td class="text-[var(--ink-secondary)]">
                Alipay / WeChat Pay published foreign-card fee thresholds, CAAC cabin rules, and FARE / NIDDK dietary guidance
              </td>
              <td class="text-[var(--ink-secondary)]">Reviewed quarterly</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="exhibition-card space-y-3 p-6 sm:p-8">
      <p class="editorial-eyebrow text-[var(--accent-pine)]">
        05 · INDEPENDENCE &amp; CORRECTIONS
      </p>
      <h2 class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
        Editorial Independence
      </h2>
      <p class="leading-relaxed text-[var(--ink-secondary)]">
        Our guides and calculators are free to use and supported by clearly labeled referral partnerships (such as
        Trip.com, Airalo, and Holafly) and future display advertising. Partners never review, approve, or alter our
        visa logic, neighborhood comparisons, or safety warnings. Read our
        <NuxtLink to="/editorial-policy/" class="editorial-link font-semibold text-[var(--accent-pine)]">
          Editorial Policy
        </NuxtLink>,
        <NuxtLink to="/affiliate-disclosure/" class="editorial-link font-semibold text-[var(--accent-seal)]">
          Affiliate Disclosure
        </NuxtLink>,
        or
        <NuxtLink to="/contact/" class="editorial-link font-semibold text-[var(--accent-pine)]">
          Contact Us
        </NuxtLink>
        to report an outdated price, port rule, or schedule.
      </p>
    </section>
  </article>
</template>
