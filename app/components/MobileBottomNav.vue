<script setup lang="ts">
import { useTripStack } from '~/composables/useTripStack'

const route = useRoute()
const { count: savedCount, toggleDrawer } = useTripStack()

function isActive(prefixes: readonly string[], exact = false): boolean {
  const current = route.path.endsWith('/') ? route.path : `${route.path}/`
  if (exact) {
    return current === '/'
  }
  return prefixes.some(prefix => current.startsWith(prefix))
}
</script>

<template>
  <nav
    aria-label="Mobile quick navigation"
    data-mobile-bottom-nav
    class="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border-strong)] bg-[var(--bg-surface)] pb-[env(safe-area-inset-bottom)] lg:hidden print:hidden"
  >
    <div class="grid grid-cols-5 divide-x divide-[var(--border-hairline)]">
      <!-- 1. Home -->
      <NuxtLink
        to="/"
        class="flex flex-col items-center justify-center gap-1 py-2.5 text-center transition-colors"
        :class="isActive(['/'], true) ? 'text-[var(--accent-seal)]' : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'"
      >
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" class="h-4 w-4">
          <path d="M3.5 9.25L10 3.75L16.5 9.25V16.25H12.25V11.75H7.75V16.25H3.5V9.25Z" stroke="currentColor" stroke-width="1.25" stroke-linejoin="miter" />
        </svg>
        <span class="font-mono text-[10px] leading-none tracking-[0.06em] uppercase">Home</span>
      </NuxtLink>

      <!-- 2. My Trip (Itineraries) -->
      <NuxtLink
        to="/itineraries/"
        class="flex flex-col items-center justify-center gap-1 py-2.5 text-center transition-colors"
        :class="isActive(['/itineraries/']) ? 'text-[var(--accent-seal)]' : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'"
      >
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" class="h-4 w-4">
          <path d="M3.5 5.5L7.75 4L12.25 5.5L16.5 4V14.5L12.25 16L7.75 14.5L3.5 16V5.5Z" stroke="currentColor" stroke-width="1.25" stroke-linejoin="miter" />
          <path d="M7.75 4V14.5M12.25 5.5V16" stroke="currentColor" stroke-width="1.25" />
        </svg>
        <span class="font-mono text-[10px] leading-none tracking-[0.06em] uppercase">My Trip</span>
      </NuxtLink>

      <!-- 3. Tools -->
      <NuxtLink
        to="/exhibits/"
        class="flex flex-col items-center justify-center gap-1 py-2.5 text-center transition-colors"
        :class="isActive(['/exhibits/', '/tools/']) ? 'text-[var(--accent-seal)]' : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'"
      >
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" class="h-4 w-4">
          <rect x="3.5" y="3.5" width="5.5" height="5.5" stroke="currentColor" stroke-width="1.25" />
          <rect x="11" y="3.5" width="5.5" height="5.5" stroke="currentColor" stroke-width="1.25" />
          <rect x="3.5" y="11" width="5.5" height="5.5" stroke="currentColor" stroke-width="1.25" />
          <rect x="11" y="11" width="5.5" height="5.5" stroke="currentColor" stroke-width="1.25" />
        </svg>
        <span class="font-mono text-[10px] leading-none tracking-[0.06em] uppercase">Tools</span>
      </NuxtLink>

      <!-- 4. Help (In-China Arrival & Emergency Desk — Cinnabar Accent) -->
      <NuxtLink
        to="/first-day/"
        class="flex flex-col items-center justify-center gap-1 py-2.5 text-center transition-colors"
        :class="
          isActive(['/first-day/'])
            ? 'bg-[var(--accent-seal)] text-[var(--bg-surface)]'
            : 'bg-[var(--accent-seal-soft)] text-[var(--accent-seal)] hover:bg-[var(--accent-seal)] hover:text-[var(--bg-surface)]'
        "
      >
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" class="h-4 w-4">
          <circle cx="10" cy="10" r="6.75" stroke="currentColor" stroke-width="1.25" />
          <path d="M10 6.5V10.5M10 13.25V13.75" stroke="currentColor" stroke-width="1.4" stroke-linecap="square" />
        </svg>
        <span class="font-mono text-[10px] leading-none font-medium tracking-[0.06em] uppercase">Help</span>
      </NuxtLink>

      <!-- 5. Saved Trip Drawer -->
      <button
        type="button"
        class="relative flex cursor-pointer flex-col items-center justify-center gap-1 py-2.5 text-center text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
        aria-label="Open Saved Trip drawer"
        @click="toggleDrawer"
      >
        <span class="relative inline-flex">
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" class="h-4 w-4">
            <path d="M5.25 3.5H14.75V16.5L10 13.25L5.25 16.5V3.5Z" stroke="currentColor" stroke-width="1.25" stroke-linejoin="miter" />
          </svg>
          <span
            v-if="savedCount > 0"
            class="absolute -top-1.5 -right-2.5 min-w-[14px] bg-[var(--accent-seal)] px-1 font-mono text-[9px] leading-[14px] font-medium text-[var(--bg-surface)]"
          >
            {{ savedCount }}
          </span>
        </span>
        <span class="font-mono text-[10px] leading-none tracking-[0.06em] uppercase">Saved</span>
      </button>
    </div>
  </nav>
</template>
