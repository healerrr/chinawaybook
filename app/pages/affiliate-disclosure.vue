<script setup lang="ts">
import { AFFILIATE_PARTNERS } from '~/data/affiliates'
import { buildWebPageSchema } from '~/utils/seo'

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const siteName = config.public.siteName

const title = 'Affiliate Disclosure'
const description =
  'Full transparency on how ChinaWaybook earns referral commissions through Trip.com, Airalo, and Holafly partner links at no additional cost to travelers.'

usePageSeo({
  title,
  description,
  path: '/affiliate-disclosure/',
  jsonLd: buildWebPageSchema({
    type: 'WebPage',
    siteUrl,
    siteName,
    path: '/affiliate-disclosure/',
    title,
    description,
  }),
})

const partners = Object.values(AFFILIATE_PARTNERS)
</script>

<template>
  <article class="mx-auto max-w-4xl space-y-12">
    <header class="space-y-4 border-b border-[var(--border-hairline)] pb-8">
      <p class="editorial-eyebrow text-[var(--accent-pine)]">
        TRANSPARENCY &amp; FTC COMPLIANCE · CHINAWAYBOOK
      </p>
      <h1 class="font-serif text-3xl font-normal tracking-[-0.025em] text-[var(--ink-primary)] sm:text-5xl">
        Affiliate Disclosure
      </h1>
      <p class="editorial-prose text-[var(--ink-secondary)]">
        ChinaWaybook participates in travel affiliate programs. When you click clearly marked partner links on our site
        and complete a qualifying booking or eSIM purchase, we may earn a small referral commission—at
        <strong>zero extra cost to you</strong>.
      </p>
    </header>

    <section class="exhibition-card space-y-4 p-6 sm:p-8">
      <h2 class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
        How Sponsored Links Are Marked
      </h2>
      <p class="leading-relaxed text-[var(--ink-secondary)]">
        Every commercial partner link across ChinaWaybook is rendered through our centralized partner card system,
        labeled clearly as a sponsored partner link, and coded with <code>rel="sponsored noopener noreferrer"</code>
        in compliance with U.S. Federal Trade Commission (FTC) endorsement guidelines and search-engine best practices.
      </p>
      <p class="leading-relaxed text-[var(--ink-secondary)]">
        Referral commissions help fund our field research, static edge hosting, and ongoing updates to English visa,
        rail, and neighborhood guides.
      </p>
    </section>

    <section class="space-y-4">
      <h2 class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
        Current Travel Partners
      </h2>
      <div class="exhibition-card overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Partner</th>
              <th scope="col">What We Recommend Them For</th>
              <th scope="col">Cost Impact to Reader</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="partner in partners" :key="partner.id">
              <td class="font-semibold text-[var(--ink-primary)]">{{ partner.name }}</td>
              <td class="text-[var(--ink-secondary)]">{{ partner.tagline }}</td>
              <td class="text-[var(--ink-secondary)]">None — identical public pricing</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="exhibition-card space-y-3 p-6 sm:p-8">
      <h2 class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
        Our Editorial Promise
      </h2>
      <p class="leading-relaxed text-[var(--ink-secondary)]">
        We only link to services that solve practical travel needs for international visitors in China—such as
        booking mainland high-speed trains with a foreign passport, finding hotels that complete foreign-guest
        registration, or landing with working mobile data. Partners never pay for placement in our editorial tables or
        influence our itinerary recommendations. See also our
        <NuxtLink to="/editorial-policy/" class="editorial-link font-semibold text-[var(--accent-pine)]">
          Editorial Policy
        </NuxtLink>.
      </p>
    </section>
  </article>
</template>
