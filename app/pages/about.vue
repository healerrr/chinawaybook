<script setup lang="ts">
import { buildOrganizationSchema, buildWebPageSchema } from '~/utils/seo'

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const siteName = config.public.siteName

const title = 'About Us'
const description =
  'Learn how ChinaWaybook combines architectural essays, route tables, and verified English field logistics for independent international travelers to China.'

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
        EDITORIAL MISSION · CHINAWAYBOOK
      </p>
      <h1 class="font-serif text-3xl font-normal tracking-[-0.025em] text-[var(--ink-primary)] sm:text-5xl">
        About ChinaWaybook
      </h1>
      <p class="editorial-prose text-[var(--ink-secondary)]">
        ChinaWaybook is an independent English-language digital magazine and field guide designed to make China’s
        geography, historic architecture, high-speed rail network, and entry regulations clear before you book a single
        ticket.
      </p>
    </header>

    <section class="exhibition-card space-y-4 p-6 sm:p-8">
      <p class="editorial-eyebrow text-[var(--accent-pine)]">
        01 · PUBLICATION APPROACH
      </p>
      <h2 class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
        Why an Archival Field-Guide Format?
      </h2>
      <p class="leading-relaxed text-[var(--ink-primary)]">
        First-time visitors planning a 10-day route across Beijing, Xi’an, Zhangjiajie, and Guilin rarely suffer from a
        shortage of listicles—they struggle with spatial scale and operational detail. Exact station pairs, passport
        ticket release windows, museum gate orientation, and cross-province transit boundaries determine whether a trip
        feels unhurried or chaotic.
      </p>
      <p class="leading-relaxed text-[var(--ink-secondary)]">
        Every dispatch on ChinaWaybook pairs concise, readable English prose with structured reference tables, clear
        archival figures, and lightweight browser tools that load immediately on mobile networks without heavy scripts.
      </p>
    </section>

    <section class="space-y-4">
      <p class="editorial-eyebrow text-[var(--accent-pine)]">
        02 · EDITORIAL MASTHEAD
      </p>
      <h2 class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
        Editors &amp; Field Correspondents
      </h2>
      <div class="grid gap-5 sm:grid-cols-3">
        <article class="exhibition-card space-y-2 p-5">
          <p class="editorial-eyebrow text-[var(--accent-seal)]">
            MANAGING EDITOR
          </p>
          <h3 class="font-serif text-xl font-normal text-[var(--ink-primary)]">
            Linnea Vance
          </h3>
          <p class="text-xs leading-relaxed text-[var(--ink-secondary)]">
            Oversees architectural essays, museum gate routing, and urban neighborhood audits across Beijing, Xi’an,
            Shanghai, and Suzhou after a decade researching Chinese spatial history.
          </p>
        </article>

        <article class="exhibition-card space-y-2 p-5">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            RAIL &amp; TRANSIT LOGISTICS
          </p>
          <h3 class="font-serif text-xl font-normal text-[var(--ink-primary)]">
            Owen Liang
          </h3>
          <p class="text-xs leading-relaxed text-[var(--ink-secondary)]">
            Maintains our 240-hour visa-free transit port database, China Railway 12306 timetable benchmarks, airport
            express comparisons, and Alipay / WeChat Pay foreign-card testing.
          </p>
        </article>

        <article class="exhibition-card space-y-2 p-5">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            SOUTHWEST &amp; KARST DESK
          </p>
          <h3 class="font-serif text-xl font-normal text-[var(--ink-primary)]">
            Maya Zhou
          </h3>
          <p class="text-xs leading-relaxed text-[var(--ink-secondary)]">
            Reports on Chengdu conservation reserves, Hunan sandstone parks, Guangxi river cruises, and compiles our
            bilingual Chinese taxi and severe-allergy dining cards.
          </p>
        </article>
      </div>
    </section>

    <section class="space-y-4">
      <p class="editorial-eyebrow text-[var(--accent-pine)]">
        03 · VERIFICATION CADENCE
      </p>
      <h2 class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
        How We Verify Practical Travel Data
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
              <td class="font-semibold text-[var(--ink-primary)]">240-Hour Visa-Free Transit</td>
              <td class="text-[var(--ink-secondary)]">
                National Immigration Administration (NIA) policy announcements and official Chinese embassy notices
              </td>
              <td class="text-[var(--ink-secondary)]">Reviewed monthly &amp; on policy updates</td>
            </tr>
            <tr>
              <td class="font-semibold text-[var(--ink-primary)]">High-Speed Rail &amp; Ticketing</td>
              <td class="text-[var(--ink-secondary)]">
                China Railway 12306 schedules, station transfer times, and foreign-passport booking workflows
              </td>
              <td class="text-[var(--ink-secondary)]">Reviewed quarterly</td>
            </tr>
            <tr>
              <td class="font-semibold text-[var(--ink-primary)]">Landmarks &amp; Neighborhood Stays</td>
              <td class="text-[var(--ink-secondary)]">
                Official museum ticketing portals, gate layouts, and metro-proximity audits
              </td>
              <td class="text-[var(--ink-secondary)]">Reviewed semi-annually</td>
            </tr>
            <tr>
              <td class="font-semibold text-[var(--ink-primary)]">Payments &amp; Connectivity</td>
              <td class="text-[var(--ink-secondary)]">
                Alipay and WeChat Pay foreign-card verification rules and mainland roaming eSIM testing
              </td>
              <td class="text-[var(--ink-secondary)]">Reviewed quarterly</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="exhibition-card space-y-3 p-6 sm:p-8">
      <p class="editorial-eyebrow text-[var(--accent-pine)]">
        04 · INDEPENDENCE
      </p>
      <h2 class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
        Editorial Independence
      </h2>
      <p class="leading-relaxed text-[var(--ink-secondary)]">
        Our guides are free to read and supported by display advertising and clearly labeled referral partnerships
        (such as Trip.com, Airalo, and Holafly). Partners never review, approve, or alter our destination reporting,
        neighborhood rankings, or visa-policy explanations. Read our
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
        to suggest a correction.
      </p>
    </section>
  </article>
</template>
