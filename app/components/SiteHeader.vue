<script setup lang="ts">
import { useTripStack } from '~/composables/useTripStack'

const config = useRuntimeConfig()
const route = useRoute()
const { count: tripStackCount, toggleDrawer } = useTripStack()
const isSearchOpen = useState<boolean>('editorial-search-open', () => false)

interface HeaderNavItem {
  label: string
  to: string
  matchPrefixes: readonly string[]
}

const navLinks: readonly HeaderNavItem[] = [
  { label: 'Itineraries', to: '/itineraries/', matchPrefixes: ['/itineraries/'] },
  { label: 'Cities', to: '/cities/', matchPrefixes: ['/cities/', '/stays/'] },
  { label: 'Culture', to: '/culture/', matchPrefixes: ['/culture/', '/landmarks/'] },
  { label: 'Exhibits', to: '/exhibits/', matchPrefixes: ['/exhibits/', '/tools/'] },
  { label: 'Field Guides', to: '/guides/', matchPrefixes: ['/guides/'] },
]

function isSectionActive(item: HeaderNavItem): boolean {
  const current = route.path.endsWith('/') ? route.path : `${route.path}/`
  return item.matchPrefixes.some(prefix => current.startsWith(prefix))
}
</script>

<template>
  <header class="bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
    <!-- Top Archival Issue Bar -->
    <div class="border-b border-[var(--border-hairline)]">
      <div class="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2 sm:px-6 lg:px-8">
        <p class="editorial-eyebrow flex items-center gap-2.5 text-[var(--ink-secondary)]">
          <span>ISSUE 01</span>
          <span aria-hidden="true">·</span>
          <span>FIELD EDITION</span>
          <span class="hidden sm:inline" aria-hidden="true">·</span>
          <span class="hidden sm:inline">CHINA TRAVEL &amp; CULTURE</span>
        </p>

        <div class="flex items-center gap-4 sm:gap-5">
          <span class="editorial-eyebrow hidden text-[var(--ink-secondary)] lg:inline">
            39.9°N — 24.9°N · ENGLISH
          </span>

          <button
            type="button"
            class="editorial-eyebrow inline-flex cursor-pointer items-center gap-1.5 text-[var(--ink-primary)] transition-colors hover:text-[var(--accent-seal)]"
            aria-label="Search ChinaWaybook index"
            @click="isSearchOpen = true"
          >
            <span>SEARCH</span>
            <span class="hidden text-[var(--ink-secondary)] sm:inline">(⌘K)</span>
          </button>

          <button
            type="button"
            class="editorial-eyebrow inline-flex cursor-pointer items-center gap-2 text-[var(--ink-primary)] transition-colors hover:text-[var(--accent-seal)]"
            aria-label="Open Your Trip Stack drawer"
            @click="toggleDrawer"
          >
            <span
              class="inline-block h-1.5 w-1.5 rounded-full transition-colors"
              :class="tripStackCount > 0 ? 'bg-[var(--accent-seal)]' : 'bg-[var(--border-strong)]'"
              aria-hidden="true"
            />
            <span>TRIP STACK</span>
            <span class="text-[var(--ink-secondary)]">({{ tripStackCount }})</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Centered Newspaper / Magazine Masthead Wordmark (Compact Mobile Vertical Rhythm) -->
    <div class="mx-auto max-w-6xl px-4 py-4 text-center sm:px-6 sm:py-8 lg:px-8">
      <NuxtLink
        to="/"
        class="group inline-flex flex-col items-center gap-1.5 sm:gap-2 focus-visible:outline-[var(--accent-seal)]"
      >
        <span class="font-serif text-[1.875rem] leading-none font-normal tracking-[-0.03em] text-[var(--ink-primary)] transition-opacity duration-200 group-hover:opacity-80 sm:text-[2.875rem]">
          {{ config.public.siteName }}
        </span>
        <span class="editorial-eyebrow hidden text-[var(--ink-secondary)] sm:inline">
          GEOGRAPHY, ARCHITECTURE &amp; FIELD LOGISTICS ACROSS CHINA
        </span>
      </NuxtLink>
    </div>

    <!-- Primary Editorial Navigation Bar (Max 5 Links, 1px Top & Bottom Hairlines) -->
    <div class="border-y border-[var(--border-hairline)]">
      <nav
        aria-label="Primary navigation"
        class="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-5 gap-y-1.5 px-4 py-2.5 sm:gap-x-10 sm:px-6 sm:py-3 lg:px-8"
      >
        <NuxtLink
          v-for="link in navLinks"
          :key="link.label"
          :to="link.to"
          class="border-b py-0.5 font-sans text-[13px] font-semibold tracking-[0.09em] uppercase transition-colors duration-200"
          :class="
            isSectionActive(link)
              ? 'border-[var(--accent-seal)] text-[var(--accent-seal)]'
              : 'border-transparent text-[var(--ink-secondary)] hover:border-[var(--accent-seal)] hover:text-[var(--ink-primary)]'
          "
        >
          {{ link.label }}
        </NuxtLink>
      </nav>
    </div>
  </header>
</template>
