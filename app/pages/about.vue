<script setup lang="ts">
import { buildOrganizationSchema, buildWebPageSchema } from '~/utils/seo'

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const siteName = config.public.siteName

const title = 'About Us'
const description =
  'Learn how ChinaWaybook verifies primary Chinese institutional notices, builds travel calculators, credits licensed documentary photography, and discloses links.'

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
        Built &amp; Maintained Locally in China
      </h2>
      <p class="leading-relaxed text-[var(--ink-primary)]">
        ChinaWaybook was created by a China-based web developer to make independent travel in China clear and practical
        for international visitors. Because the project is maintained directly from China, we read primary Chinese-language
        policy notices from the National Immigration Administration (NIA), China Railway 12306, State Council releases,
        and municipal airport authorities first-hand and turn them into plain English checklists, calculators, and
        single-destination bilingual Chinese cards.
      </p>
      <p class="leading-relaxed text-[var(--ink-secondary)]">
        We never publish under fictional correspondent personas or invent fake eyewitness itineraries. Every rule,
        port list, fare range, and cutoff links to its primary official source where available and displays its last
        check date. Where outcomes depend on airline Timatic enforcement or individual restaurant kitchens (such as
        severe food allergies and celiac cross-contact), our tools explicitly flag what travelers must still confirm
        directly before boarding or eating.
      </p>
    </section>

    <section class="exhibition-card space-y-4 border-l-2 border-l-[var(--accent-pine)] p-6 sm:p-8">
      <p class="editorial-eyebrow text-[var(--accent-pine)]">
        03 · PHOTOGRAPHY &amp; ARCHITECTURAL DIAGRAMS
      </p>
      <h2 class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
        Licensed Documentary Photography &amp; Original Schematics
      </h2>
      <p class="leading-relaxed text-[var(--ink-primary)]">
        Cover plates and city photographs across ChinaWaybook are real documentary photographs sourced under verified
        open commercial licenses (CC0, CC BY, and CC BY-SA via Wikimedia Commons). Every plate displays its photographer
        attribution, license terms, and original archival source link beneath the caption.
      </p>
      <p class="leading-relaxed text-[var(--ink-secondary)]">
        Companion spatial elevations, rail corridor profiles, and gate topology charts are original ChinaWaybook vector
        and canvas schematics built to clarify walking sequences, elevations, and transfers alongside real site photos.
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
              <td class="text-[var(--ink-secondary)]">Checked weekly &amp; on policy updates</td>
            </tr>
            <tr>
              <td class="font-semibold text-[var(--ink-primary)]">High-Speed Rail &amp; Airports</td>
              <td class="text-[var(--ink-secondary)]">
                <a href="https://www.12306.cn/en/" target="_blank" rel="noopener noreferrer" class="editorial-link text-[var(--accent-pine)]">China Railway 12306</a> advance-sale rules, station pairs, and official airport transport pages (<a href="https://www.shanghaiairport.com/pudong/dmjt/index.html" target="_blank" rel="noopener noreferrer" class="editorial-link text-[var(--accent-pine)]">Shanghai Airport</a>, BCIA)
              </td>
              <td class="text-[var(--ink-secondary)]">Checked monthly &amp; on timetable updates</td>
            </tr>
            <tr>
              <td class="font-semibold text-[var(--ink-primary)]">Payments, eSIM &amp; Safety</td>
              <td class="text-[var(--ink-secondary)]">
                <a href="https://english.www.gov.cn/news/202404/11/content_WS6617c858c6d0868f4e8e5f4d.html" target="_blank" rel="noopener noreferrer" class="editorial-link text-[var(--accent-pine)]">State Council / PBOC notices</a>, <a href="https://support.apple.com/en-sg/123879" target="_blank" rel="noopener noreferrer" class="editorial-link text-[var(--accent-pine)]">Apple eSIM docs</a>, CAAC cabin rules, and FARE / NIDDK dietary guidance
              </td>
              <td class="text-[var(--ink-secondary)]">Checked monthly (eSIM plans biweekly)</td>
            </tr>
            <tr>
              <td class="font-semibold text-[var(--ink-primary)]">Attractions &amp; Neighborhood Stays</td>
              <td class="text-[var(--ink-secondary)]">
                Official palace, museum, and national-park ticketing portals, <a href="https://english.www.gov.cn/news/202407/26/content_WS66a2d827c6d0868f4e8e975c.html" target="_blank" rel="noopener noreferrer" class="editorial-link text-[var(--accent-pine)]">foreign-guest hotel rules</a>, and metro maps
              </td>
              <td class="text-[var(--ink-secondary)]">Checked monthly before peaks &amp; quarterly for rates</td>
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
