<script setup lang="ts">
import { computed, ref } from 'vue'
import { getHeroCoverPlates } from '~/utils/content/hero-covers'

const covers = getHeroCoverPlates()
const activeIndex = ref(0)

const activeCover = computed(() => covers[activeIndex.value] ?? covers[0]!)
const formattedIndex = computed(() => String(activeIndex.value + 1).padStart(2, '0'))
const formattedTotal = computed(() => String(covers.length).padStart(2, '0'))

function stepPlate(delta: number) {
  const count = covers.length
  activeIndex.value = (activeIndex.value + delta + count) % count
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'ArrowRight') {
    event.preventDefault()
    stepPlate(1)
  }
  else if (event.key === 'ArrowLeft') {
    event.preventDefault()
    stepPlate(-1)
  }
}
</script>

<template>
  <figure
    class="space-y-2.5"
    aria-label="Featured China travel destinations"
    @keydown="handleKeydown"
  >
    <NuxtLink
      :to="activeCover.to"
      class="editorial-plate-frame block aspect-[16/9]"
      :aria-label="`${activeCover.ctaLabel} — ${activeCover.location}`"
    >
      <img
        :key="activeCover.id"
        :src="activeCover.src"
        :alt="activeCover.alt"
        :width="activeCover.width"
        :height="activeCover.height"
        :fetchpriority="activeIndex === 0 ? 'high' : undefined"
        :loading="activeIndex === 0 ? 'eager' : 'lazy'"
        decoding="async"
        class="editorial-plate-img h-full w-full object-cover"
      >
    </NuxtLink>

    <figcaption class="editorial-figure-caption space-y-1.5">
      <div class="flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-1.5">
        <NuxtLink
          :to="activeCover.to"
          class="min-w-0 truncate font-mono text-[10px] font-medium tracking-[0.11em] text-[var(--accent-seal)] uppercase transition-colors hover:text-[var(--ink-primary)] hover:underline"
        >
          {{ activeCover.ctaLabel }} →
        </NuxtLink>

        <div class="flex shrink-0 items-center gap-1.5">
          <span
            class="font-mono text-[10px] tracking-[0.12em] text-[var(--ink-secondary)] tabular-nums"
            aria-live="polite"
          >
            {{ formattedIndex }} / {{ formattedTotal }}
          </span>
          <button
            type="button"
            class="inline-flex h-6 w-6 cursor-pointer items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-seal)] hover:text-[var(--accent-seal)]"
            aria-label="Previous featured photograph"
            @click="stepPlate(-1)"
          >
            <svg viewBox="0 0 16 16" fill="none" class="h-3 w-3" aria-hidden="true">
              <path d="M10 3.5L5.5 8L10 12.5" stroke="currentColor" stroke-width="1.35" stroke-linecap="square" />
            </svg>
          </button>
          <button
            type="button"
            class="inline-flex h-6 w-6 cursor-pointer items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-seal)] hover:text-[var(--accent-seal)]"
            aria-label="Next featured photograph"
            @click="stepPlate(1)"
          >
            <svg viewBox="0 0 16 16" fill="none" class="h-3 w-3" aria-hidden="true">
              <path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" stroke-width="1.35" stroke-linecap="square" />
            </svg>
          </button>
        </div>
      </div>

      <p class="min-h-[2.45rem] leading-snug">
        {{ activeCover.caption }}
      </p>

      <p class="font-mono text-[10px] tracking-[0.08em] text-[var(--ink-secondary)] uppercase">
        <span>Photo: {{ activeCover.credit }}</span>
        <span aria-hidden="true"> · </span>
        <a
          :href="activeCover.sourceUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="underline decoration-[var(--border-hairline)] underline-offset-2 transition-colors hover:text-[var(--ink-primary)]"
        >
          {{ activeCover.license }} / Wikimedia Commons
        </a>
      </p>
    </figcaption>
  </figure>
</template>
