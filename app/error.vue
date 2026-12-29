<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

const statusCode = computed(() => props.error?.statusCode || 404)
const isNotFound = computed(() => statusCode.value === 404)

const heading = computed(() =>
  isNotFound.value
    ? 'This Dispatch Could Not Be Located'
    : 'An Editorial Interruption Occurred',
)

const summary = computed(() =>
  isNotFound.value
    ? 'The archive path you requested may have moved during our latest edition or contains a typo. Return to the front page or navigate directly to one of our editorial channels and tools below.'
    : props.error?.statusMessage || 'An unexpected rendering error interrupted this page. Return to the front page to continue reading.',
)

const recoveryChannels = [
  {
    index: '01',
    label: 'Itineraries',
    title: '7-Day, 10-Day & 14-Day Rail Corridors',
    to: '/itineraries/',
  },
  {
    index: '02',
    label: 'Cities',
    title: 'Six City Neighborhood Basecamp Guides',
    to: '/cities/',
  },
  {
    index: '03',
    label: 'Culture',
    title: 'Imperial, Archaeological & Karst Dossiers',
    to: '/culture/',
  },
  {
    index: '04',
    label: 'Exhibits',
    title: 'Six Interactive Visual Diagrams & Tools',
    to: '/exhibits/',
  },
  {
    index: '05',
    label: 'Field Guides',
    title: 'Rail, eSIM, Payments & Travel Apps',
    to: '/guides/',
  },
  {
    index: '06',
    label: 'Transit Tool',
    title: '240-Hour Visa-Free Transit Calculator',
    to: '/tools/240-hour-visa-free-checker/',
  },
]

useHead({
  title: `${statusCode.value} — Page Not Found | ChinaWaybook`,
  meta: [
    { name: 'robots', content: 'noindex,follow' },
  ],
})

function handleReturnHome() {
  clearError({ redirect: '/' })
}
</script>

<template>
  <div class="flex min-h-screen flex-col bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
    <SiteHeader />

    <main id="main-content" class="mx-auto w-full max-w-6xl flex-1 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div class="grid gap-12 lg:grid-cols-12 lg:items-start">
        <div class="space-y-6 lg:col-span-5 lg:border-r lg:border-[var(--border-hairline)] lg:pr-10">
          <p class="editorial-eyebrow text-[var(--accent-seal)]">
            ARCHIVE INDEX · ERROR {{ statusCode }}
          </p>

          <p class="font-serif text-7xl font-normal tracking-[-0.04em] text-[var(--ink-primary)] sm:text-8xl">
            {{ statusCode }}
          </p>

          <h1 class="font-serif text-3xl font-normal tracking-[-0.02em] text-[var(--ink-primary)] sm:text-4xl">
            {{ heading }}
          </h1>

          <p class="editorial-prose text-[var(--ink-secondary)]">
            {{ summary }}
          </p>

          <div class="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              class="cursor-pointer border border-[var(--accent-seal)] bg-[var(--accent-seal)] px-5 py-2.5 text-sm font-semibold text-[var(--bg-surface)] transition-colors hover:bg-[var(--accent-seal-hover)]"
              @click="handleReturnHome"
            >
              Return to Front Page →
            </button>
            <NuxtLink
              to="/exhibits/"
              class="editorial-link text-sm font-semibold text-[var(--ink-primary)]"
            >
              Browse Interactive Exhibits
            </NuxtLink>
          </div>
        </div>

        <section aria-labelledby="recovery-channels-heading" class="space-y-6 lg:col-span-7">
          <div class="space-y-1.5">
            <p class="editorial-eyebrow text-[var(--accent-pine)]">
              EDITORIAL DIRECTORY
            </p>
            <h2 id="recovery-channels-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
              Continue Reading Across ChinaWaybook
            </h2>
          </div>

          <div class="grid gap-4 sm:grid-cols-2">
            <NuxtLink
              v-for="item in recoveryChannels"
              :key="item.to"
              :to="item.to"
              class="exhibition-card group block space-y-2 p-5 transition-colors hover:border-[var(--accent-seal)]"
            >
              <p class="editorial-eyebrow text-[var(--accent-pine)]">
                {{ item.index }} · {{ item.label }}
              </p>
              <p class="font-serif text-xl font-normal text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-seal)]">
                {{ item.title }}
              </p>
              <span class="inline-block font-mono text-[11px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
                Open Channel →
              </span>
            </NuxtLink>
          </div>
        </section>
      </div>
    </main>

    <SiteFooter />
  </div>
</template>
