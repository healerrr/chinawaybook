<script setup lang="ts">
import { buildOrganizationSchema, buildWebPageSchema } from '~/utils/seo'

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const siteName = config.public.siteName

const title = 'About Us'
const description =
  'Learn how China 3D Guide combines museum-style 3D diorama cartography with verified English travel logistics for international visitors to China.'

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
  <article class="mx-auto max-w-4xl space-y-10">
    <header class="space-y-4 border-b border-border pb-8">
      <p class="text-xs font-bold tracking-widest text-teal uppercase">
        Editorial Mission
      </p>
      <h1 class="text-3xl font-bold text-ink sm:text-4xl">
        About China 3D Guide
      </h1>
      <p class="text-lg leading-relaxed text-muted">
        China 3D Guide is an independent English-language travel publication designed to make China’s scale,
        monument layouts, and transit rules immediately legible before you book a single flight.
      </p>
    </header>

    <section class="exhibition-card space-y-4 p-6 sm:p-8">
      <h2 class="text-xl font-bold text-ink">
        Why a Museum Diorama Approach?
      </h2>
      <p class="leading-relaxed text-ink">
        First-time visitors planning a 10-day trip across Beijing, Xi’an, Zhangjiajie, and Guilin face a spatial
        problem rather than a lack of blog posts. Flat maps rarely convey how vast the Forbidden City’s central axis is,
        how the Terracotta Army’s three excavation pits relate to one another, or how high-speed rail corridors connect
        karst valleys and plateaus.
      </p>
      <p class="leading-relaxed text-muted">
        We build lightweight, architectural 3D dioramas paired with fast static HTML guides. On mobile devices, every
        page opens immediately with a crisp exhibition poster and full readable guide—loading interactive 3D only when
        you tap to explore.
      </p>
    </section>

    <section class="space-y-4">
      <h2 class="text-xl font-bold text-ink">
        How We Verify Practical Travel Data
      </h2>
      <div class="exhibition-card overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Coverage Area</th>
              <th>Primary Verification Sources</th>
              <th>Review Cadence</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="font-semibold text-ink">240-Hour Visa-Free Transit</td>
              <td class="text-muted">
                National Immigration Administration (NIA) policy announcements and official Chinese embassy notices
              </td>
              <td class="text-muted">Reviewed monthly &amp; on policy updates</td>
            </tr>
            <tr>
              <td class="font-semibold text-ink">High-Speed Rail &amp; Ticketing</td>
              <td class="text-muted">
                China Railway 12306 schedules, station transfer times, and foreign-passport booking workflows
              </td>
              <td class="text-muted">Reviewed quarterly</td>
            </tr>
            <tr>
              <td class="font-semibold text-ink">Landmarks &amp; Neighborhood Stays</td>
              <td class="text-muted">
                Official museum ticketing portals, elevation/DEM cartography, and transit-proximity audits
              </td>
              <td class="text-muted">Reviewed semi-annually</td>
            </tr>
            <tr>
              <td class="font-semibold text-ink">3D Relief Map &amp; Vector Data</td>
              <td class="text-muted">
                Rendered with MapLibre GL using OpenFreeMap vector tiles (© OpenStreetMap contributors) and 3D elevation
                from Terrain Tiles on AWS (SRTM, GMTED2010 &amp; ETOPO1)
              </td>
              <td class="text-muted">Continuous open-data basemap</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="exhibition-card space-y-3 p-6 sm:p-8">
      <h2 class="text-xl font-bold text-ink">
        Editorial Independence
      </h2>
      <p class="leading-relaxed text-muted">
        Our guides are free to read and funded by reader-supported affiliate partnerships (such as Trip.com, Airalo,
        and Holafly). Partners never review, approve, or alter our destination advice, neighborhood rankings, or
        visa-policy explanations. See our
        <NuxtLink to="/affiliate-disclosure/" class="font-semibold text-cinnabar underline underline-offset-2">
          Affiliate Disclosure
        </NuxtLink>
        or
        <NuxtLink to="/contact/" class="font-semibold text-teal underline underline-offset-2">
          Contact Us
        </NuxtLink>
        to suggest a correction.
      </p>
    </section>
  </article>
</template>
