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
  { label: 'Before You Fly', to: '/guides/china-travel-apps-checklist/', matchPrefixes: ['/guides/', '/first-day/'] },
  { label: 'Travel Tools', to: '/exhibits/', matchPrefixes: ['/exhibits/', '/tools/'] },
  { label: 'Itineraries', to: '/itineraries/', matchPrefixes: ['/itineraries/'] },
  { label: 'Destinations', to: '/cities/', matchPrefixes: ['/cities/', '/stays/'] },
  { label: 'Culture', to: '/culture/', matchPrefixes: ['/culture/', '/landmarks/'] },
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
      <div class="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2 sm:gap-4 sm:px-6 lg:px-8">
        <p class="editorial-eyebrow flex items-center gap-2 whitespace-nowrap text-[var(--ink-secondary)]">
          <span>ISSUE 01</span>
          <span class="hidden sm:inline" aria-hidden="true">·</span>
          <span class="hidden sm:inline">FIELD EDITION</span>
          <span class="hidden md:inline" aria-hidden="true">·</span>
          <span class="hidden md:inline">CHINA TRAVEL &amp; CULTURE</span>
        </p>

        <div class="flex items-center gap-3.5 whitespace-nowrap sm:gap-5">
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
            class="editorial-eyebrow inline-flex cursor-pointer items-center gap-1.5 text-[var(--ink-primary)] transition-colors hover:text-[var(--accent-seal)]"
            aria-label="Open Saved Trip drawer"
            @click="toggleDrawer"
          >
            <span
              class="inline-block h-1.5 w-1.5 rounded-full transition-colors"
              :class="tripStackCount > 0 ? 'bg-[var(--accent-seal)]' : 'bg-[var(--border-strong)]'"
              aria-hidden="true"
            />
            <span class="sm:hidden">SAVED</span>
            <span class="hidden sm:inline">SAVED TRIP</span>
            <span class="text-[var(--ink-secondary)]">({{ tripStackCount }})</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Centered Newspaper / Magazine Masthead Wordmark (Compact Vertical Rhythm) -->
    <div class="mx-auto max-w-6xl px-4 py-3.5 text-center sm:px-6 sm:py-6 lg:px-8">
      <NuxtLink
        to="/"
        class="group inline-flex flex-col items-center gap-1.5 focus-visible:outline-[var(--accent-seal)]"
      >
        <span class="font-serif text-[1.85rem] leading-none font-normal tracking-[-0.03em] text-[var(--ink-primary)] transition-opacity duration-200 group-hover:opacity-80 sm:text-[2.65rem]">
          {{ config.public.siteName }}
        </span>
        <span class="editorial-eyebrow hidden text-[var(--ink-secondary)] sm:inline">
          CHINA TRAVEL ASSISTANT · ROUTES, TOOLS &amp; FIELD GUIDES
        </span>
      </NuxtLink>
    </div>

    <!-- Primary Task-First Navigation Bar (Zero Overflow on 390px Mobile & Desktop) -->
    <div class="border-y border-[var(--border-hairline)]">
      <nav
        aria-label="Primary navigation"
        class="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-4 gap-y-1.5 px-3 py-2.5 sm:flex-nowrap sm:gap-x-9 sm:px-6 sm:py-3 lg:px-8"
      >
        <NuxtLink
          v-for="link in navLinks"
          :key="link.label"
          :to="link.to"
          class="whitespace-nowrap border-b py-0.5 font-sans text-[11px] font-semibold tracking-[0.06em] uppercase transition-colors duration-200 sm:text-[13px] sm:tracking-[0.09em]"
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
