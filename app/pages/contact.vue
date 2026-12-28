<script setup lang="ts">
import { buildOrganizationSchema, buildWebPageSchema } from '~/utils/seo'

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const siteName = config.public.siteName
const contactEmail = config.public.contactEmail

const title = 'Contact & Corrections'
const description =
  'Reach the ChinaWaybook editorial desk to report visa rule updates, broken links, rail timetable changes, museum gate revisions, or partnership inquiries.'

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
  <article class="mx-auto max-w-4xl space-y-12">
    <header class="space-y-4 border-b border-[var(--border-hairline)] pb-8">
      <p class="editorial-eyebrow text-[var(--accent-pine)]">
        READER DESK · CHINAWAYBOOK
      </p>
      <h1 class="font-serif text-3xl font-normal tracking-[-0.025em] text-[var(--ink-primary)] sm:text-5xl">
        Contact &amp; Editorial Corrections
      </h1>
      <p class="editorial-prose text-[var(--ink-secondary)]">
        Spotted a changed museum entry gate, updated transit port rule, or broken link? Send our editorial desk a
        direct note so we can verify and update the guide for upcoming travelers.
      </p>
    </header>

    <section class="exhibition-card space-y-4 p-6 sm:p-8">
      <p class="editorial-eyebrow text-[var(--accent-pine)]">
        01 · DIRECT CORRESPONDENCE
      </p>
      <h2 class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
        Direct Editorial Email
      </h2>
      <p class="leading-relaxed text-[var(--ink-secondary)]">
        Reach our editorial and research desk directly at:
      </p>
      <p>
        <a
          :href="`mailto:${contactEmail}`"
          class="inline-flex items-center border border-[var(--accent-seal)] bg-[var(--accent-seal)] px-5 py-2.5 text-sm font-semibold text-[var(--bg-surface)] transition-colors hover:bg-[var(--accent-seal-hover)]"
        >
          {{ contactEmail }}
        </a>
      </p>
      <p class="text-sm text-[var(--ink-secondary)]">
        Typical response time is 2–3 business days. Please note that we cannot provide official legal or immigration
        rulings—always confirm individual visa eligibility with your airline and the relevant Chinese embassy or
        consulate.
      </p>
    </section>

    <section class="space-y-4">
      <p class="editorial-eyebrow text-[var(--accent-pine)]">
        02 · ROUTING YOUR MESSAGE
      </p>
      <h2 class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
        How to Route Your Message
      </h2>
      <div class="exhibition-card overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Topic</th>
              <th scope="col">Suggested Email Subject</th>
              <th scope="col">Helpful Details to Include</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="font-semibold text-[var(--ink-primary)]">Visa or Port Update</td>
              <td class="text-[var(--ink-secondary)]"><code>[Visa Correction] Port / Nationality</code></td>
              <td class="text-[var(--ink-secondary)]">Page URL, date noticed, and official NIA or airline source link</td>
            </tr>
            <tr>
              <td class="font-semibold text-[var(--ink-primary)]">Site or Display Issue</td>
              <td class="text-[var(--ink-secondary)]"><code>[Technical Issue] Page Name</code></td>
              <td class="text-[var(--ink-secondary)]">Device model, browser version, and affected URL</td>
            </tr>
            <tr>
              <td class="font-semibold text-[var(--ink-primary)]">Press &amp; Partnerships</td>
              <td class="text-[var(--ink-secondary)]"><code>[Partnership] Organization Name</code></td>
              <td class="text-[var(--ink-secondary)]">Scope of inquiry and relevant URLs (no paid link insertions)</td>
            </tr>
            <tr>
              <td class="font-semibold text-[var(--ink-primary)]">Privacy Requests</td>
              <td class="text-[var(--ink-secondary)]"><code>[Privacy Request]</code></td>
              <td class="text-[var(--ink-secondary)]">Details of your data access or deletion request</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </article>
</template>
