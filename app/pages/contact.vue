<script setup lang="ts">
import { buildOrganizationSchema, buildWebPageSchema } from '~/utils/seo'

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const siteName = config.public.siteName
const contactEmail = config.public.contactEmail

const title = 'Contact & Corrections'
const description =
  'Reach the China 3D Guide editorial team to report visa rule updates, broken links, rail timetable changes, or partnership inquiries.'

usePageSeo({
  title,
  description,
  path: '/contact/',
  jsonLd: [
    buildOrganizationSchema(siteUrl, siteName, contactEmail),
    buildWebPageSchema({
      type: 'ContactPage',
      siteUrl,
      siteName,
      path: '/contact/',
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
        Reader Desk
      </p>
      <h1 class="text-3xl font-bold text-ink sm:text-4xl">
        Contact &amp; Editorial Corrections
      </h1>
      <p class="text-lg leading-relaxed text-muted">
        Spotted a changed museum entry gate, updated transit port rule, or broken link? Send us a direct note so we can
        verify and update the guide for upcoming travelers.
      </p>
    </header>

    <section class="exhibition-card space-y-4 p-6 sm:p-8">
      <h2 class="text-xl font-bold text-ink">
        Direct Editorial Email
      </h2>
      <p class="leading-relaxed text-muted">
        Reach our editorial and cartography desk directly at:
      </p>
      <p>
        <a
          :href="`mailto:${contactEmail}`"
          class="inline-flex items-center rounded-md bg-cinnabar px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-cinnabar-hover"
        >
          {{ contactEmail }}
        </a>
      </p>
      <p class="text-sm text-muted">
        Typical response time is 2–3 business days. Please note that we cannot provide official legal or immigration
        rulings—always confirm individual visa eligibility with your airline and the relevant Chinese embassy or
        consulate.
      </p>
    </section>

    <section class="space-y-4">
      <h2 class="text-xl font-bold text-ink">
        How to Route Your Message
      </h2>
      <div class="exhibition-card overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Topic</th>
              <th>Suggested Email Subject</th>
              <th>Helpful Details to Include</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="font-semibold text-ink">Visa or Port Update</td>
              <td class="text-muted"><code>[Visa Correction] Port / Nationality</code></td>
              <td class="text-muted">Page URL, date noticed, and official NIA or airline source link</td>
            </tr>
            <tr>
              <td class="font-semibold text-ink">3D Diorama / Technical Issue</td>
              <td class="text-muted"><code>[3D Issue] Page Name</code></td>
              <td class="text-muted">Device model, browser version, and whether WebGL loaded</td>
            </tr>
            <tr>
              <td class="font-semibold text-ink">Press &amp; Partnerships</td>
              <td class="text-muted"><code>[Partnership] Organization Name</code></td>
              <td class="text-muted">Scope of inquiry and relevant URLs (no paid link insertions)</td>
            </tr>
            <tr>
              <td class="font-semibold text-ink">Privacy Requests</td>
              <td class="text-muted"><code>[Privacy Request]</code></td>
              <td class="text-muted">Details of your data access or deletion request</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </article>
</template>
