<script setup lang="ts">
import { getAllGuides } from '~/utils/content/guides'
import { getEditorialPhotoForGuide } from '~/utils/content/photos'
import { buildBreadcrumbSchema, buildWebPageSchema } from '~/utils/seo'

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const siteName = config.public.siteName

const path = '/guides/'
const title = 'China Travel Field Guides — Rail, eSIMs & Payments'
const description =
  'Practical English field guides for China travel: high-speed rail, eSIMs, Alipay & WeChat Pay, climate, travel apps, and restaurant QR ordering & allergies.'

const guides = getAllGuides().map(guide => ({
  ...guide,
  photo: getEditorialPhotoForGuide(guide.slug),
}))

const preDepartureMilestones = [
  { timing: '30–60 Days Prior', task: 'Verify visa or 240-hour transit window & reserve refundable hotels', route: '/tools/240-hour-visa-free-checker/', linkLabel: 'Visa Checker' },
  { timing: '15 Days Prior', task: 'Book China high-speed rail tickets right as 12306 inventory opens', route: '/guides/china-high-speed-rail/', linkLabel: 'Rail Guide' },
  { timing: '7 Days Prior (20:00 UTC+8)', task: 'Secure Forbidden City passport-linked entry tickets', route: '/landmarks/forbidden-city/', linkLabel: 'Palace Guide' },
  { timing: '3–7 Days Prior', task: 'Install a China eSIM QR profile and link international cards in Alipay & WeChat Pay', route: '/guides/alipay-wechat-pay-setup/', linkLabel: 'Payments Setup' },
]

usePageSeo({
  title,
  description,
  path,
  jsonLd: [
    buildWebPageSchema({
      type: 'CollectionPage',
      siteUrl,
      siteName,
      path,
      title,
      description,
    }),
    buildBreadcrumbSchema(siteUrl, [
      { name: 'Home', path: '/' },
      { name: 'Field Guides', path },
    ]),
  ],
})
</script>

<template>
  <div class="space-y-20 lg:space-y-24">
    <header class="grid gap-8 border-b border-[var(--border-hairline)] pb-12 lg:grid-cols-12 lg:items-end">
      <div class="space-y-4 lg:col-span-8">
        <p class="editorial-eyebrow text-[var(--accent-seal)]">
          CHANNEL 05 · PRACTICAL FIELD GUIDES
        </p>
        <h1 class="font-serif text-4xl font-normal tracking-[-0.025em] text-[var(--ink-primary)] sm:text-5xl">
          Operational Logistics for Independent Travel in China
        </h1>
        <p class="editorial-prose text-[var(--ink-secondary)]">
          Step-by-step manuals covering the practical logistics international visitors handle on a trip to China:
          high-speed rail booking with a foreign passport, mobile data eSIMs, Alipay and WeChat Pay, dining and dietary
          cards, seasonal timing, and essential travel apps.
        </p>
      </div>
      <div class="lg:col-span-4 lg:text-right">
        <NuxtLink
          to="/editorial-policy/"
          class="editorial-link font-mono text-xs tracking-[0.12em] text-[var(--accent-pine)] uppercase"
        >
          How We Verify Field Data →
        </NuxtLink>
      </div>
    </header>

    <!-- Asymmetric 4/8 Numbered Editorial Ledger -->
    <section aria-labelledby="guides-ledger-heading" class="grid gap-12 lg:grid-cols-12 lg:items-start">
      <aside class="space-y-4 lg:sticky lg:top-8 lg:col-span-4">
        <p class="editorial-eyebrow text-[var(--accent-pine)]">
          01 · CORE MANUALS
        </p>
        <h2 id="guides-ledger-heading" class="font-serif text-3xl font-normal text-[var(--ink-primary)]">
          Six Essential Field Manuals Before Touchdown
        </h2>
        <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
          Read these operational briefings before booking flights and trains. Each manual includes comparison tables,
          verification checkpoints, and ground-level troubleshooting notes.
        </p>
      </aside>

      <div class="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] lg:col-span-8">
        <article
          v-for="(guide, idx) in guides"
          :key="guide.slug"
          class="grid gap-6 py-8 sm:grid-cols-12 sm:items-start"
        >
          <div class="space-y-3 sm:col-span-5">
            <NuxtLink :to="guide.path" class="editorial-plate-frame block aspect-[16/9]">
              <img
                :src="guide.photo.src"
                :alt="guide.photo.alt"
                :width="guide.photo.width"
                :height="guide.photo.height"
                loading="lazy"
                decoding="async"
                class="editorial-plate-img h-full w-full object-cover"
              >
            </NuxtLink>
            <p class="editorial-eyebrow flex flex-wrap items-center gap-2 text-[var(--accent-seal)]">
              <span>GUIDE {{ String(idx + 1).padStart(2, '0') }}</span>
              <span aria-hidden="true">·</span>
              <span class="text-[var(--accent-pine)]">{{ guide.articleSection }}</span>
              <span aria-hidden="true">·</span>
              <span class="text-[var(--ink-secondary)]">{{ guide.readTimeLabel }}</span>
            </p>
          </div>

          <div class="space-y-3 sm:col-span-7">
            <h3 class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
              <NuxtLink :to="guide.path" class="transition-colors hover:text-[var(--accent-seal)]">
                {{ guide.heroTitle }}
              </NuxtLink>
            </h3>
            <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
              {{ guide.heroSummary }}
            </p>
            <NuxtLink :to="guide.path" class="editorial-link inline-block text-sm font-semibold text-[var(--accent-seal)]">
              Open Field Guide →
            </NuxtLink>
          </div>
        </article>
      </div>
    </section>

    <!-- Pre-Departure Countdown Table -->
    <section aria-labelledby="countdown-heading" class="space-y-6 border-t border-[var(--border-hairline)] pt-16">
      <div class="max-w-3xl space-y-2">
        <p class="editorial-eyebrow text-[var(--accent-pine)]">
          02 · PREPARATION TIMELINE
        </p>
        <h2 id="countdown-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
          Pre-Departure Booking &amp; Setup Windows
        </h2>
      </div>

      <div class="exhibition-card overflow-x-auto">
        <table class="w-full min-w-[620px] border-collapse text-left text-sm">
          <thead>
            <tr class="border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] font-mono text-[11px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
              <th scope="col" class="w-52 px-4 py-3.5 font-medium">Lead Window</th>
              <th scope="col" class="px-4 py-3.5 font-medium">Action Required</th>
              <th scope="col" class="w-44 px-4 py-3.5 font-medium">Reference</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[var(--border-hairline)]">
            <tr v-for="item in preDepartureMilestones" :key="item.timing" class="bg-[var(--bg-surface)]">
              <th scope="row" class="bg-[var(--bg-surface)] px-4 py-3.5 font-mono text-xs font-medium text-[var(--accent-seal)]">
                {{ item.timing }}
              </th>
              <td class="px-4 py-3.5 text-[var(--ink-primary)]">{{ item.task }}</td>
              <td class="px-4 py-3.5">
                <NuxtLink :to="item.route" class="editorial-link text-xs font-semibold text-[var(--accent-pine)]">
                  {{ item.linkLabel }} →
                </NuxtLink>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>
