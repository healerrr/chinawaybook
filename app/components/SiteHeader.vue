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
  { label: 'Before You Go', to: '/guides/china-travel-apps-checklist/', matchPrefixes: ['/guides/'] },
  { label: 'Itineraries', to: '/itineraries/', matchPrefixes: ['/itineraries/'] },
  { label: 'Destinations', to: '/cities/', matchPrefixes: ['/cities/', '/stays/', '/landmarks/', '/culture/'] },
  { label: 'Travel Tools', to: '/exhibits/', matchPrefixes: ['/exhibits/', '/tools/'] },
  { label: 'Get Help', to: '/first-day/', matchPrefixes: ['/first-day/'] },
]

function isSectionActive(item: HeaderNavItem): boolean {
  const current = route.path.endsWith('/') ? route.path : `${route.path}/`
  return item.matchPrefixes.some(prefix => current.startsWith(prefix))
}
</script>

<template>
  <header class="bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
    <!-- Top Archival Issue Bar (Hidden on < sm so mobile opens straight into content) -->
    <div class="hidden border-b border-[var(--border-hairline)] sm:block">
      <div class="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-2 lg:px-8">
        <p class="editorial-eyebrow flex items-center gap-2 whitespace-nowrap text-[var(--ink-secondary)]">
          <span>ISSUE 01</span>
          <span aria-hidden="true">·</span>
          <span>FIELD EDITION</span>
          <span class="hidden md:inline" aria-hidden="true">·</span>
          <span class="hidden md:inline">PRACTICAL CHINA TRAVEL COMPANION</span>
        </p>

        <div class="flex items-center gap-5 whitespace-nowrap">
          <span class="editorial-eyebrow hidden text-[var(--ink-secondary)] lg:inline">
            39.9°N — 24.9°N · ENGLISH
          </span>

          <button
            type="button"
            class="editorial-eyebrow inline-flex cursor-pointer items-center gap-1.5 text-[var(--ink-primary)] transition-colors hover:text-[var(--accent-seal)]"
            aria-label="Search ChinaWaybook"
            @click="isSearchOpen = true"
          >
            <span>SEARCH</span>
            <span class="text-[var(--ink-secondary)]">(⌘K)</span>
          </button>

          <button
            type="button"
            class="editorial-eyebrow inline-flex cursor-pointer items-center gap-1.5 text-[var(--ink-primary)] transition-colors hover:text-[var(--accent-seal)]"
            aria-label="Open Saved Trip drawer"
            @click="toggleDrawer"
          >
            <span
              class="inline-block h-1.5 w-1.5 rounded-full transition-colors"
              :class="tripStackCount > 0 ? 'bg-[var(--accent-seal)]' : 'bg-[var(--border-strong)]'"
              aria-hidden="true"
            />
            <span>SAVED TRIP</span>
            <span class="text-[var(--ink-secondary)]">({{ tripStackCount }})</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Compact Single-Row Mobile Bar (< sm) + Centered Editorial Wordmark (>= sm) -->
    <div class="border-b border-[var(--border-hairline)] sm:border-b-0">
      <div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:justify-center sm:px-6 sm:py-5 lg:px-8">
        <NuxtLink
          to="/"
          class="group inline-flex flex-col sm:items-center sm:gap-1 focus-visible:outline-[var(--accent-seal)]"
        >
          <span class="font-serif text-[1.55rem] leading-none font-normal tracking-[-0.03em] text-[var(--ink-primary)] transition-opacity duration-200 group-hover:opacity-80 sm:text-[2.6rem]">
            {{ config.public.siteName }}
          </span>
          <span class="editorial-eyebrow hidden text-[var(--ink-secondary)] sm:inline">
            THE PRACTICAL TRAVEL COMPANION FOR YOUR FIRST TRIP TO CHINA
          </span>
        </NuxtLink>

        <!-- Mobile Quick Search & Destinations Shortcuts (< sm) -->
        <div class="flex items-center gap-2 sm:hidden">
          <button
            type="button"
            class="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[10px] tracking-[0.1em] text-[var(--ink-primary)] uppercase"
            aria-label="Search ChinaWaybook"
            @click="isSearchOpen = true"
          >
            <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" class="h-3.5 w-3.5">
              <circle cx="7" cy="7" r="4.5" stroke="currentColor" stroke-width="1.25" />
              <path d="M10.5 10.5L13.5 13.5" stroke="currentColor" stroke-width="1.25" stroke-linecap="square" />
            </svg>
            <span>Search</span>
          </button>
          <NuxtLink
            to="/cities/"
            class="inline-flex min-h-[36px] items-center border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[10px] tracking-[0.1em] text-[var(--accent-pine)] uppercase"
          >
            Cities
          </NuxtLink>
        </div>
      </div>
    </div>

    <!-- Primary 5-Link Navigation Bar (Shown on >= sm; Mobile uses Fixed Bottom Nav + Top Bar) -->
    <div class="hidden border-y border-[var(--border-hairline)] sm:block">
      <nav
        aria-label="Primary navigation"
        class="mx-auto flex max-w-6xl items-center justify-center gap-x-8 px-6 py-3 lg:gap-x-10 lg:px-8"
      >
        <NuxtLink
          v-for="link in navLinks"
          :key="link.label"
          :to="link.to"
          class="whitespace-nowrap border-b py-0.5 font-sans text-[13px] font-semibold tracking-[0.09em] uppercase transition-colors duration-200"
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
