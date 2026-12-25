<script setup lang="ts">
import { AFFILIATE_PARTNERS } from '~/data/affiliates'
import { buildWebPageSchema } from '~/utils/seo'

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const siteName = config.public.siteName

const title = 'Affiliate Disclosure'
const description =
  'Full transparency on how China 3D Guide earns commissions through Trip.com, Airalo, and Holafly partner links at no additional cost to travelers.'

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
  <article class="mx-auto max-w-4xl space-y-10">
    <header class="space-y-4 border-b border-border pb-8">
      <p class="text-xs font-bold tracking-widest text-teal uppercase">
        Transparency &amp; FTC Compliance
      </p>
      <h1 class="text-3xl font-bold text-ink sm:text-4xl">
        Affiliate Disclosure
      </h1>
      <p class="text-lg leading-relaxed text-muted">
        China 3D Guide participates in travel affiliate programs. When you click clearly marked partner links on our
        site and complete a qualifying booking or eSIM purchase, we may earn a small referral commission—at
        <strong>zero extra cost to you</strong>.
      </p>
    </header>

    <section class="exhibition-card space-y-4 p-6 sm:p-8">
      <h2 class="text-xl font-bold text-ink">
        How Sponsored Links Are Marked
      </h2>
      <p class="leading-relaxed text-muted">
        Every commercial partner link across China 3D Guide is rendered through our centralized partner card system,
        labeled clearly as a sponsored partner link, and coded with <code>rel="sponsored noopener noreferrer"</code>
        in compliance with U.S. Federal Trade Commission (FTC) endorsement guidelines and search-engine best practices.
      </p>
      <p class="leading-relaxed text-muted">
        Commissions help fund our 3D diorama production, static edge hosting, and ongoing updates to English visa and
        rail guides without covering the site in intrusive display ads or pop-ups.
      </p>
    </section>

    <section class="space-y-4">
      <h2 class="text-xl font-bold text-ink">
        Current Travel Partners
      </h2>
      <div class="exhibition-card overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Partner</th>
              <th>What We Recommend Them For</th>
              <th>Cost Impact to Reader</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="partner in partners" :key="partner.id">
              <td class="font-semibold text-ink">{{ partner.name }}</td>
              <td class="text-muted">{{ partner.tagline }}</td>
              <td class="text-muted">None — identical public pricing</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="exhibition-card space-y-3 p-6 sm:p-8">
      <h2 class="text-xl font-bold text-ink">
        Our Editorial Promise
      </h2>
      <p class="leading-relaxed text-muted">
        We only link to services that solve concrete friction points for international visitors in China—such as
        booking mainland high-speed trains with a foreign passport, securing verified foreign-guest-friendly hotels, or
        landing with working mobile data. Partners never pay for placement in our editorial tables or influence our
        itinerary recommendations.
      </p>
    </section>
  </article>
</template>
