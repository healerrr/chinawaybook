<script setup lang="ts">
import { computed } from 'vue'
import type { ArticleSidebarMeta, ArticleTocItem } from '~/components/EditorialArticleShell.vue'
import { trackEditorialEvent } from '~/utils/analytics'
import { toGuideTripStackItem, type GuidePageContent } from '~/utils/content/guides'
import { getEditorialPhotoForGuide } from '~/utils/content/photos'
import { getBilingualCardsForSlug } from '~/utils/content/taxi-cards'

const OFFICIAL_GUIDE_SOURCES: Record<string, { label: string; url: string }> = {
  'china-high-speed-rail': {
    label: 'China Railway 12306 (English Portal)',
    url: 'https://www.12306.cn/en/',
  },
  'china-esim-comparison': {
    label: 'Apple Official eSIM Compatibility Guide',
    url: 'https://support.apple.com/en-sg/123879',
  },
  'alipay-wechat-pay-setup': {
    label: 'State Council / PBOC International Payment Policy',
    url: 'https://english.www.gov.cn/news/202404/11/content_WS6617c858c6d0868f4e8e5f4d.html',
  },
  'best-time-to-visit-china': {
    label: 'State Council Official Public Holiday Notices',
    url: 'https://english.www.gov.cn/',
  },
  'china-travel-apps-checklist': {
    label: 'Civil Aviation Administration of China (CAAC)',
    url: 'https://www.caac.gov.cn/en/SY/',
  },
  'china-food-dietary-qr-ordering': {
    label: 'FARE Dining Out & Allergy Guidance',
    url: 'https://www.foodallergy.org/resources/dining-out',
  },
}

const props = defineProps<{
  guide: GuidePageContent
}>()

const tripStackItem = computed(() => toGuideTripStackItem(props.guide))
const bilingualCards = computed(() => getBilingualCardsForSlug(props.guide.slug))
const heroPhoto = computed(() => getEditorialPhotoForGuide(props.guide.slug))

const isPreFlightChecklist = computed(() => props.guide.slug === 'china-travel-apps-checklist')
const isHighSpeedRailGuide = computed(() => props.guide.slug === 'china-high-speed-rail')
const officialSource = computed(() => OFFICIAL_GUIDE_SOURCES[props.guide.slug] || null)

const tocItems = computed<ArticleTocItem[]>(() => [
  ...(isPreFlightChecklist.value ? [{ id: 'preflight-checklist', label: '10-Step Interactive Checklist' }] : []),
  ...(isHighSpeedRailGuide.value ? [{ id: 'rail-release-calculator', label: '12306 Ticket Release Calculator' }] : []),
  { id: props.guide.primaryTable.id, label: props.guide.primaryTable.heading },
  { id: props.guide.secondaryTable.id, label: props.guide.secondaryTable.heading },
  { id: 'step-by-step', label: props.guide.walkthroughHeading },
  ...(bilingualCards.value.length > 0 ? [{ id: 'bilingual-cards', label: 'Full-Screen Chinese Dietary Cards' }] : []),
  { id: 'field-tips', label: props.guide.fieldTipsHeading },
  { id: 'official-disclaimer', label: 'Official Verification Notice' },
  { id: 'guide-faq', label: props.guide.faqHeading },
])

const sidebarMeta = computed<ArticleSidebarMeta[]>(() => [
  { label: 'SECTION', value: props.guide.articleSection },
  { label: 'SCOPE', value: props.guide.region },
  { label: 'READ TIME', value: props.guide.readTimeLabel },
  { label: 'UPDATED', value: props.guide.dateModified },
])
</script>

<template>
  <article class="space-y-16">
    <!-- Hero Header -->
    <header class="space-y-8 border-b border-[var(--border-hairline)] pb-12">
      <nav aria-label="Breadcrumb" class="editorial-eyebrow flex flex-wrap items-center gap-2 text-[var(--ink-secondary)]">
        <NuxtLink to="/" class="transition-colors hover:text-[var(--ink-primary)]">
          Home
        </NuxtLink>
        <span aria-hidden="true">/</span>
        <NuxtLink to="/guides/" class="transition-colors hover:text-[var(--ink-primary)]">
          Field Guides
        </NuxtLink>
        <span aria-hidden="true">/</span>
        <span class="text-[var(--accent-pine)]">{{ guide.breadcrumbLabel }}</span>
      </nav>

      <div class="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div class="max-w-3xl space-y-4">
          <p class="editorial-eyebrow inline-flex items-center gap-2 text-[var(--accent-pine)]">
            <span class="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent-seal)]" aria-hidden="true" />
            {{ guide.eyebrow }}
          </p>

          <h1 class="font-serif text-3xl font-normal tracking-[-0.025em] text-[var(--ink-primary)] sm:text-5xl">
            {{ guide.heroTitle }}
          </h1>

          <div class="editorial-eyebrow flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[var(--ink-secondary)]">
            <span>{{ guide.articleSection }}</span>
            <span aria-hidden="true">·</span>
            <span>{{ guide.region }}</span>
            <span aria-hidden="true">·</span>
            <span>{{ guide.readTimeLabel }}</span>
            <span aria-hidden="true">·</span>
            <time :datetime="guide.dateModified">UPDATED {{ guide.dateModified }}</time>
          </div>

          <p class="editorial-prose text-[var(--ink-secondary)]">
            {{ guide.heroSummary }}
          </p>
        </div>

        <div class="shrink-0 pt-1">
          <TripStackButton :item="tripStackItem" />
        </div>
      </div>

      <!-- Documentary Field Photograph -->
      <EditorialPhotoFigure
        :media="{
          src: heroPhoto.src,
          width: heroPhoto.width,
          height: heroPhoto.height,
          alt: heroPhoto.alt,
          caption: heroPhoto.caption,
          badge: `${heroPhoto.figureNumber} · ${heroPhoto.location}`,
          credit: heroPhoto.credit,
          license: heroPhoto.license,
          sourceUrl: heroPhoto.sourceUrl,
        }"
        :priority="true"
      />

      <!-- Key Operational Metrics -->
      <div class="space-y-2.5">
        <dl class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div
            v-for="metric in guide.metrics"
            :key="metric.label"
            class="exhibition-card flex flex-col justify-between gap-2 border-t-2 border-t-[var(--accent-seal)] p-5"
          >
            <div class="space-y-1.5">
              <dt class="editorial-eyebrow text-[var(--ink-secondary)]">
                {{ metric.label }}
              </dt>
              <dd class="font-serif text-xl font-normal text-[var(--ink-primary)]">
                {{ metric.value }}
              </dd>
            </div>
            <p class="text-xs leading-relaxed text-[var(--ink-secondary)]">
              {{ metric.note }}
            </p>
          </div>
        </dl>

        <div class="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-2.5 font-mono text-[11px] tracking-[0.06em] text-[var(--ink-secondary)]">
          <span>
            <strong class="font-medium text-[var(--accent-pine)] uppercase">Official Source:</strong>
            <a
              v-if="officialSource"
              :href="officialSource.url"
              target="_blank"
              rel="noopener noreferrer"
              class="editorial-link text-[var(--accent-pine)]"
              @click="trackEditorialEvent('official_source_click', { authority: guide.slug, page_slug: guide.slug })"
            >
              {{ officialSource.label }} ↗
            </a>
            <template v-else>{{ guide.disclaimer.authorityLabel }}</template>
            · Last Checked {{ guide.disclaimer.lastReviewed }}
          </span>
          <NuxtLink to="/contact/" class="editorial-link text-[var(--ink-primary)]">
            Report outdated information →
          </NuxtLink>
        </div>
      </div>
    </header>

    <!-- Interactive 10-Step Before You Fly Checklist (Only on Travel Apps & Packing Guide) -->
    <PreFlightChecklistWidget v-if="isPreFlightChecklist" />

    <!-- Interactive 12306 Rail Ticket Release Calculator (Only on High-Speed Rail Guide) -->
    <RailReleaseCalculator v-if="isHighSpeedRailGuide" />

    <!-- 720px Main Reading Column + 300px Sticky TOC & Ad-Ready Sidebar -->
    <EditorialArticleShell :toc="tocItems" :meta-items="sidebarMeta">
      <!-- Primary Native HTML Comparison Table -->
      <section
        :id="guide.primaryTable.id"
        :aria-labelledby="`${guide.primaryTable.id}-heading`"
        class="scroll-mt-8 space-y-5"
      >
        <div class="space-y-2">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            {{ guide.primaryTable.eyebrow }}
          </p>
          <h2 :id="`${guide.primaryTable.id}-heading`" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            {{ guide.primaryTable.heading }}
          </h2>
          <p class="text-base leading-relaxed text-[var(--ink-secondary)]">
            {{ guide.primaryTable.intro }}
          </p>
        </div>

        <div class="exhibition-card overflow-x-auto">
          <table class="w-full min-w-[660px] border-collapse text-left text-sm">
            <thead>
              <tr class="border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] font-mono text-[11px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
                <th
                  v-for="(header, hIndex) in guide.primaryTable.headers"
                  :key="header"
                  scope="col"
                  class="px-4 py-3.5 font-medium"
                  :class="hIndex === 0 ? 'w-44' : ''"
                >
                  {{ header }}
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--border-hairline)]">
              <tr v-for="row in guide.primaryTable.rows" :key="row.label" class="bg-[var(--bg-surface)] align-top">
                <th scope="row" class="bg-[var(--bg-surface)] px-4 py-4 font-semibold text-[var(--ink-primary)]">
                  <div class="text-sm font-semibold text-[var(--ink-primary)]">
                    {{ row.label }}
                  </div>
                  <span
                    v-if="row.badge"
                    class="mt-1.5 inline-block border border-[var(--border-hairline)] bg-[var(--bg-muted)] px-2 py-0.5 font-mono text-[10px] tracking-[0.1em] text-[var(--accent-pine)] uppercase"
                  >
                    {{ row.badge }}
                  </span>
                </th>
                <td
                  v-for="(cell, cIndex) in row.cells"
                  :key="`${row.label}-${cIndex}`"
                  class="px-4 py-4 text-xs leading-relaxed text-[var(--ink-secondary)]"
                  :class="cIndex === 0 ? 'text-[var(--ink-primary)]' : ''"
                >
                  {{ cell }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p
          v-if="guide.primaryTable.footnote"
          class="border border-[var(--border-hairline)] bg-[var(--bg-muted)] px-4 py-3 text-xs leading-relaxed text-[var(--ink-secondary)]"
        >
          <strong class="text-[var(--ink-primary)]">Field Note:</strong> {{ guide.primaryTable.footnote }}
        </p>
      </section>

      <!-- Secondary Native HTML Reference Table -->
      <section
        :id="guide.secondaryTable.id"
        :aria-labelledby="`${guide.secondaryTable.id}-heading`"
        class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12"
      >
        <div class="space-y-2">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            {{ guide.secondaryTable.eyebrow }}
          </p>
          <h2 :id="`${guide.secondaryTable.id}-heading`" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            {{ guide.secondaryTable.heading }}
          </h2>
          <p class="text-base leading-relaxed text-[var(--ink-secondary)]">
            {{ guide.secondaryTable.intro }}
          </p>
        </div>

        <div class="exhibition-card overflow-x-auto">
          <table class="w-full min-w-[660px] border-collapse text-left text-sm">
            <thead>
              <tr class="border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] font-mono text-[11px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
                <th
                  v-for="(header, hIndex) in guide.secondaryTable.headers"
                  :key="header"
                  scope="col"
                  class="px-4 py-3.5 font-medium"
                  :class="hIndex === 0 ? 'w-48' : ''"
                >
                  {{ header }}
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--border-hairline)]">
              <tr v-for="row in guide.secondaryTable.rows" :key="row.label" class="bg-[var(--bg-surface)] align-top">
                <th scope="row" class="bg-[var(--bg-surface)] px-4 py-4 font-semibold text-[var(--ink-primary)]">
                  <div class="text-sm font-semibold text-[var(--ink-primary)]">
                    {{ row.label }}
                  </div>
                  <span
                    v-if="row.badge"
                    class="mt-1.5 inline-block border border-[var(--border-hairline)] bg-[var(--accent-seal-soft)] px-2 py-0.5 font-mono text-[10px] tracking-[0.1em] text-[var(--accent-seal)] uppercase"
                  >
                    {{ row.badge }}
                  </span>
                </th>
                <td
                  v-for="(cell, cIndex) in row.cells"
                  :key="`${row.label}-${cIndex}`"
                  class="px-4 py-4 text-xs leading-relaxed text-[var(--ink-secondary)]"
                  :class="cIndex === 0 ? 'font-medium text-[var(--ink-primary)]' : ''"
                >
                  {{ cell }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p
          v-if="guide.secondaryTable.footnote"
          class="border border-[var(--border-hairline)] bg-[var(--bg-muted)] px-4 py-3 text-xs leading-relaxed text-[var(--ink-secondary)]"
        >
          <strong class="text-[var(--ink-primary)]">Field Note:</strong> {{ guide.secondaryTable.footnote }}
        </p>
      </section>

      <!-- Step-by-Step Walkthrough -->
      <section id="step-by-step" aria-labelledby="step-by-step-heading" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-2">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            {{ guide.walkthroughEyebrow }}
          </p>
          <h2 id="step-by-step-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            {{ guide.walkthroughHeading }}
          </h2>
          <p class="text-base leading-relaxed text-[var(--ink-secondary)]">
            {{ guide.walkthroughIntro }}
          </p>
        </div>

        <ol class="space-y-4">
          <li
            v-for="step in guide.walkthroughSteps"
            :key="step.stepNumber"
            class="exhibition-card flex flex-col gap-4 p-6 sm:flex-row sm:items-start"
          >
            <span
              class="flex h-10 w-10 shrink-0 items-center justify-center bg-[var(--accent-seal)] font-mono text-xs font-medium tracking-[0.12em] text-[var(--bg-surface)]"
              aria-hidden="true"
            >
              {{ step.stepNumber }}
            </span>

            <div class="flex-1 space-y-2.5">
              <div class="flex flex-wrap items-baseline gap-2.5">
                <h3 class="font-serif text-xl font-normal text-[var(--ink-primary)]">
                  {{ step.title }}
                </h3>
                <span class="editorial-eyebrow text-[var(--accent-pine)]">
                  {{ step.timingTag }}
                </span>
              </div>

              <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
                {{ step.description }}
              </p>

              <p class="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--ink-primary)]">
                <strong class="text-[var(--accent-pine)]">Verification Checkpoint:</strong> {{ step.checkpoint }}
              </p>
            </div>
          </li>
        </ol>
      </section>

      <!-- Optional Full-Screen Chinese Dietary / Field Cards -->
      <BilingualTaxiCard
        v-if="bilingualCards.length > 0"
        :cards="bilingualCards"
        eyebrow="SHOW-TO-SERVER DIETARY CARDS"
        heading="Full-Screen Chinese Allergy, Vegan & Spice Cards"
        intro="Tap any dietary card below to display oversized, high-contrast Chinese instructions directly to restaurant staff—works offline once loaded."
      />

      <!-- Field Tactics / Troubleshooting Cards -->
      <section id="field-tips" aria-labelledby="field-tips-heading" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-1.5">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            {{ guide.fieldTipsEyebrow }}
          </p>
          <h2 id="field-tips-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            {{ guide.fieldTipsHeading }}
          </h2>
        </div>

        <div class="grid gap-5">
          <div
            v-for="tip in guide.fieldTips"
            :key="tip.title"
            class="exhibition-card space-y-2 p-6"
          >
            <h3 class="font-serif text-lg font-normal text-[var(--ink-primary)]">
              {{ tip.title }}
            </h3>
            <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
              {{ tip.detail }}
            </p>
          </div>
        </div>
      </section>

      <!-- Visible Official Verification Disclaimer -->
      <section
        id="official-disclaimer"
        aria-labelledby="official-disclaimer-heading"
        class="exhibition-card scroll-mt-8 border-l-2 border-l-[var(--accent-pine)] bg-[var(--bg-surface)] p-6"
      >
        <div class="space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="editorial-eyebrow text-[var(--accent-pine)]">
              OFFICIAL VERIFICATION DISCLAIMER
            </span>
            <span class="editorial-eyebrow text-[var(--ink-secondary)]">
              {{ guide.disclaimer.authorityLabel }} · {{ guide.disclaimer.lastReviewed }}
            </span>
          </div>

          <h2 id="official-disclaimer-heading" class="font-serif text-lg font-normal text-[var(--ink-primary)]">
            {{ guide.disclaimer.title }}
          </h2>

          <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
            {{ guide.disclaimer.body }}
          </p>

          <div class="flex flex-wrap items-center gap-4 border-t border-[var(--border-hairline)] pt-3 font-mono text-[11px] tracking-[0.06em]">
            <a
              v-if="officialSource"
              :href="officialSource.url"
              target="_blank"
              rel="noopener noreferrer"
              class="editorial-link text-[var(--accent-pine)] uppercase"
              @click="trackEditorialEvent('official_source_click', { authority: guide.slug, page_slug: guide.slug })"
            >
              View Official Source ({{ officialSource.label }}) ↗
            </a>
            <NuxtLink to="/contact/" class="editorial-link text-[var(--ink-secondary)] uppercase hover:text-[var(--ink-primary)]">
              Report Outdated Information →
            </NuxtLink>
          </div>
        </div>
      </section>

      <!-- Contextual Affiliate Placement(s) -->
      <section aria-labelledby="guide-affiliate-heading" class="space-y-4 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-1.5">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            {{ guide.affiliateSectionEyebrow }}
          </p>
          <h2 id="guide-affiliate-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            {{ guide.affiliateSectionHeading }}
          </h2>
          <p class="text-base leading-relaxed text-[var(--ink-secondary)]">
            {{ guide.affiliateSectionIntro }}
          </p>
        </div>

        <div class="grid gap-5">
          <AffiliateCard
            v-for="placementId in guide.affiliatePlacements"
            :key="placementId"
            :placement-id="placementId"
            :page-slug="guide.slug"
          />
        </div>
      </section>

      <!-- Crawlable Native <details> FAQ -->
      <section id="guide-faq" aria-labelledby="guide-faq-heading" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-1.5">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            {{ guide.faqEyebrow }}
          </p>
          <h2 id="guide-faq-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            {{ guide.faqHeading }}
          </h2>
        </div>

        <div class="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          <details
            v-for="(item, index) in guide.faqs"
            :key="item.question"
            class="group bg-[var(--bg-surface)] px-5 py-5"
            :open="index === 0"
          >
            <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-lg font-normal text-[var(--ink-primary)]">
              <span>{{ item.question }}</span>
              <span class="shrink-0 font-mono text-sm text-[var(--accent-pine)] transition-transform duration-200 group-open:rotate-45" aria-hidden="true">
                +
              </span>
            </summary>
            <p class="mt-3 border-t border-[var(--border-hairline)] pt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {{ item.answer }}
            </p>
          </details>
        </div>
      </section>
    </EditorialArticleShell>

    <!-- Related Internal Links -->
    <RelatedLinksGrid
      :links="guide.relatedLinks"
      :heading="guide.relatedHeading"
      :eyebrow="guide.relatedEyebrow"
    />
  </article>
</template>
