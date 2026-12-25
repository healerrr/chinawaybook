<script setup lang="ts">
import { computed } from 'vue'
import { toGuideTripStackItem, type GuidePageContent } from '~/utils/content/guides'

const props = defineProps<{
  guide: GuidePageContent
}>()

const tripStackItem = computed(() => toGuideTripStackItem(props.guide))
</script>

<template>
  <article class="space-y-14">
    <!-- Hero Header -->
    <header class="space-y-6">
      <nav aria-label="Breadcrumb" class="flex flex-wrap items-center gap-2 text-xs font-semibold text-muted">
        <NuxtLink to="/" class="transition-colors hover:text-ink">
          Home
        </NuxtLink>
        <span aria-hidden="true">/</span>
        <span class="text-teal">{{ guide.breadcrumbLabel }}</span>
      </nav>

      <div class="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div class="max-w-3xl space-y-4">
          <p class="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-teal uppercase">
            <span class="inline-block h-2 w-2 rounded-full bg-cinnabar" aria-hidden="true" />
            {{ guide.eyebrow }}
          </p>

          <h1 class="text-3xl font-bold tracking-tight text-ink sm:text-5xl">
            {{ guide.heroTitle }}
          </h1>

          <div class="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-semibold text-muted">
            <span>{{ guide.articleSection }}</span>
            <span aria-hidden="true">·</span>
            <span>{{ guide.region }}</span>
            <span aria-hidden="true">·</span>
            <span>{{ guide.readTimeLabel }}</span>
            <span aria-hidden="true">·</span>
            <time :datetime="guide.dateModified">Updated {{ guide.dateModified }}</time>
          </div>

          <p class="text-lg leading-relaxed text-muted">
            {{ guide.heroSummary }}
          </p>
        </div>

        <div class="shrink-0 pt-1">
          <TripStackButton :item="tripStackItem" />
        </div>
      </div>

      <!-- Key Operational Metrics -->
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="metric in guide.metrics"
          :key="metric.label"
          class="exhibition-card flex flex-col justify-between gap-2 border-t-2 border-t-cinnabar p-4"
        >
          <div class="space-y-1">
            <p class="text-[11px] font-bold tracking-wider text-muted uppercase">
              {{ metric.label }}
            </p>
            <p class="text-lg font-bold text-ink">
              {{ metric.value }}
            </p>
          </div>
          <p class="text-xs leading-relaxed text-muted">
            {{ metric.note }}
          </p>
        </div>
      </div>

      <!-- Quick Jump Links -->
      <nav
        aria-label="On this page"
        class="flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-border py-3 text-xs font-semibold text-muted"
      >
        <span class="tracking-wider text-ink uppercase">Jump to:</span>
        <a :href="`#${guide.primaryTable.id}`" class="transition-colors hover:text-cinnabar">
          {{ guide.primaryTable.eyebrow }}
        </a>
        <a :href="`#${guide.secondaryTable.id}`" class="transition-colors hover:text-cinnabar">
          {{ guide.secondaryTable.eyebrow }}
        </a>
        <a href="#step-by-step" class="transition-colors hover:text-cinnabar">
          Step-by-Step Walkthrough
        </a>
        <a href="#official-disclaimer" class="transition-colors hover:text-cinnabar">
          Official Verification Notice
        </a>
        <a href="#guide-faq" class="transition-colors hover:text-cinnabar">
          FAQ
        </a>
      </nav>
    </header>

    <!-- Primary Native HTML Comparison Table -->
    <section
      :id="guide.primaryTable.id"
      :aria-labelledby="`${guide.primaryTable.id}-heading`"
      class="space-y-5"
    >
      <div class="max-w-3xl space-y-2">
        <p class="text-xs font-bold tracking-widest text-teal uppercase">
          {{ guide.primaryTable.eyebrow }}
        </p>
        <h2 :id="`${guide.primaryTable.id}-heading`" class="text-2xl font-bold text-ink sm:text-3xl">
          {{ guide.primaryTable.heading }}
        </h2>
        <p class="text-sm leading-relaxed text-muted">
          {{ guide.primaryTable.intro }}
        </p>
      </div>

      <div class="exhibition-card overflow-x-auto">
        <table class="w-full min-w-[780px] border-collapse text-left text-sm">
          <thead>
            <tr class="border-b border-border bg-surface-subtle/80 text-xs font-bold tracking-wider text-muted uppercase">
              <th
                v-for="(header, hIndex) in guide.primaryTable.headers"
                :key="header"
                scope="col"
                class="px-4 py-3.5"
                :class="hIndex === 0 ? 'w-48' : ''"
              >
                {{ header }}
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border">
            <tr v-for="row in guide.primaryTable.rows" :key="row.label" class="bg-surface align-top">
              <th scope="row" class="bg-surface px-4 py-4 font-bold text-ink">
                <div class="text-sm font-bold text-ink">
                  {{ row.label }}
                </div>
                <span
                  v-if="row.badge"
                  class="mt-1.5 inline-block rounded bg-teal-soft px-2 py-0.5 text-[11px] font-semibold text-teal"
                >
                  {{ row.badge }}
                </span>
              </th>
              <td
                v-for="(cell, cIndex) in row.cells"
                :key="`${row.label}-${cIndex}`"
                class="px-4 py-4 text-xs leading-relaxed text-muted"
                :class="cIndex === 0 ? 'text-ink' : ''"
              >
                {{ cell }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p
        v-if="guide.primaryTable.footnote"
        class="rounded-md border border-border bg-surface-subtle/60 px-4 py-3 text-xs leading-relaxed text-muted"
      >
        <strong class="text-ink">Field Note:</strong> {{ guide.primaryTable.footnote }}
      </p>
    </section>

    <!-- Secondary Native HTML Reference Table -->
    <section
      :id="guide.secondaryTable.id"
      :aria-labelledby="`${guide.secondaryTable.id}-heading`"
      class="space-y-5"
    >
      <div class="max-w-3xl space-y-2">
        <p class="text-xs font-bold tracking-widest text-teal uppercase">
          {{ guide.secondaryTable.eyebrow }}
        </p>
        <h2 :id="`${guide.secondaryTable.id}-heading`" class="text-2xl font-bold text-ink sm:text-3xl">
          {{ guide.secondaryTable.heading }}
        </h2>
        <p class="text-sm leading-relaxed text-muted">
          {{ guide.secondaryTable.intro }}
        </p>
      </div>

      <div class="exhibition-card overflow-x-auto">
        <table class="w-full min-w-[780px] border-collapse text-left text-sm">
          <thead>
            <tr class="border-b border-border bg-surface-subtle/80 text-xs font-bold tracking-wider text-muted uppercase">
              <th
                v-for="(header, hIndex) in guide.secondaryTable.headers"
                :key="header"
                scope="col"
                class="px-4 py-3.5"
                :class="hIndex === 0 ? 'w-52' : ''"
              >
                {{ header }}
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border">
            <tr v-for="row in guide.secondaryTable.rows" :key="row.label" class="bg-surface align-top">
              <th scope="row" class="bg-surface px-4 py-4 font-bold text-ink">
                <div class="text-sm font-bold text-ink">
                  {{ row.label }}
                </div>
                <span
                  v-if="row.badge"
                  class="mt-1.5 inline-block rounded bg-cinnabar-soft px-2 py-0.5 text-[11px] font-semibold text-cinnabar"
                >
                  {{ row.badge }}
                </span>
              </th>
              <td
                v-for="(cell, cIndex) in row.cells"
                :key="`${row.label}-${cIndex}`"
                class="px-4 py-4 text-xs leading-relaxed text-muted"
                :class="cIndex === 0 ? 'font-medium text-ink' : ''"
              >
                {{ cell }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p
        v-if="guide.secondaryTable.footnote"
        class="rounded-md border border-border bg-surface-subtle/60 px-4 py-3 text-xs leading-relaxed text-muted"
      >
        <strong class="text-ink">Field Note:</strong> {{ guide.secondaryTable.footnote }}
      </p>
    </section>

    <!-- Step-by-Step Walkthrough -->
    <section id="step-by-step" aria-labelledby="step-by-step-heading" class="space-y-5">
      <div class="max-w-3xl space-y-2">
        <p class="text-xs font-bold tracking-widest text-teal uppercase">
          {{ guide.walkthroughEyebrow }}
        </p>
        <h2 id="step-by-step-heading" class="text-2xl font-bold text-ink sm:text-3xl">
          {{ guide.walkthroughHeading }}
        </h2>
        <p class="text-sm leading-relaxed text-muted">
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
            class="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-cinnabar text-sm font-bold tracking-wider text-white"
            aria-hidden="true"
          >
            {{ step.stepNumber }}
          </span>

          <div class="flex-1 space-y-2.5">
            <div class="flex flex-wrap items-center gap-2.5">
              <h3 class="text-lg font-bold text-ink">
                {{ step.title }}
              </h3>
              <span class="rounded bg-teal-soft px-2.5 py-0.5 text-[11px] font-semibold text-teal uppercase">
                {{ step.timingTag }}
              </span>
            </div>

            <p class="text-sm leading-relaxed text-muted">
              {{ step.description }}
            </p>

            <p class="rounded-md border border-border bg-canvas px-3.5 py-2.5 text-xs leading-relaxed text-ink">
              <strong class="text-teal">Verification Checkpoint:</strong> {{ step.checkpoint }}
            </p>
          </div>
        </li>
      </ol>
    </section>

    <!-- Field Tactics / Troubleshooting Cards -->
    <section aria-labelledby="field-tips-heading" class="space-y-5">
      <div class="max-w-3xl space-y-1.5">
        <p class="text-xs font-bold tracking-widest text-teal uppercase">
          {{ guide.fieldTipsEyebrow }}
        </p>
        <h2 id="field-tips-heading" class="text-2xl font-bold text-ink sm:text-3xl">
          {{ guide.fieldTipsHeading }}
        </h2>
      </div>

      <div class="grid gap-5 md:grid-cols-2">
        <div
          v-for="tip in guide.fieldTips"
          :key="tip.title"
          class="exhibition-card space-y-2 p-6"
        >
          <h3 class="text-base font-bold text-ink">
            {{ tip.title }}
          </h3>
          <p class="text-sm leading-relaxed text-muted">
            {{ tip.detail }}
          </p>
        </div>
      </div>
    </section>

    <!-- Visible Official Verification Disclaimer -->
    <section
      id="official-disclaimer"
      aria-labelledby="official-disclaimer-heading"
      class="exhibition-card border-l-4 border-l-teal bg-surface-subtle/40 p-6 sm:p-7"
    >
      <div class="space-y-2.5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="inline-flex items-center rounded bg-teal-soft px-2.5 py-0.5 text-xs font-bold tracking-wider text-teal uppercase">
            Official Verification Disclaimer
          </span>
          <span class="text-xs font-semibold text-muted">
            Authority: {{ guide.disclaimer.authorityLabel }} · Reviewed {{ guide.disclaimer.lastReviewed }}
          </span>
        </div>

        <h2 id="official-disclaimer-heading" class="text-lg font-bold text-ink">
          {{ guide.disclaimer.title }}
        </h2>

        <p class="text-sm leading-relaxed text-muted">
          {{ guide.disclaimer.body }}
        </p>
      </div>
    </section>

    <!-- Contextual Affiliate Placement(s) -->
    <section aria-labelledby="guide-affiliate-heading" class="space-y-4">
      <div class="max-w-3xl space-y-1.5">
        <p class="text-xs font-bold tracking-widest text-teal uppercase">
          {{ guide.affiliateSectionEyebrow }}
        </p>
        <h2 id="guide-affiliate-heading" class="text-2xl font-bold text-ink">
          {{ guide.affiliateSectionHeading }}
        </h2>
        <p class="text-sm leading-relaxed text-muted">
          {{ guide.affiliateSectionIntro }}
        </p>
      </div>

      <div
        class="grid gap-6"
        :class="guide.affiliatePlacements.length > 1 ? 'md:grid-cols-2' : ''"
      >
        <AffiliateCard
          v-for="placementId in guide.affiliatePlacements"
          :key="placementId"
          :placement-id="placementId"
          :page-slug="guide.slug"
        />
      </div>
    </section>

    <!-- Crawlable Native <details> FAQ -->
    <section id="guide-faq" aria-labelledby="guide-faq-heading" class="space-y-5">
      <div class="max-w-3xl space-y-1.5">
        <p class="text-xs font-bold tracking-widest text-teal uppercase">
          {{ guide.faqEyebrow }}
        </p>
        <h2 id="guide-faq-heading" class="text-2xl font-bold text-ink sm:text-3xl">
          {{ guide.faqHeading }}
        </h2>
      </div>

      <div class="space-y-3">
        <details
          v-for="(item, index) in guide.faqs"
          :key="item.question"
          class="exhibition-card group p-5"
          :open="index === 0"
        >
          <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-ink">
            <span>{{ item.question }}</span>
            <span class="shrink-0 text-sm font-bold text-teal transition-transform group-open:rotate-45" aria-hidden="true">
              +
            </span>
          </summary>
          <p class="mt-3 border-t border-border pt-3 text-sm leading-relaxed text-muted">
            {{ item.answer }}
          </p>
        </details>
      </div>
    </section>

    <!-- Related Internal Links -->
    <RelatedLinksGrid
      :links="guide.relatedLinks"
      :heading="guide.relatedHeading"
      :eyebrow="guide.relatedEyebrow"
    />
  </article>
</template>
