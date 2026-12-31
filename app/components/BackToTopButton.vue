<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { computeBackToTopState, resolveScrollBehavior } from '~/utils/scroll'

const route = useRoute()
const isVisible = ref<boolean>(false)
const scrollProgress = ref<number>(0)

let rafId: number | null = null

function updateScrollMetrics(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return
  const docEl = document.documentElement
  const metrics = computeBackToTopState(
    window.scrollY || window.pageYOffset || 0,
    docEl.scrollHeight || 0,
    window.innerHeight || 0,
  )
  isVisible.value = metrics.visible
  scrollProgress.value = metrics.progress
}

function scheduleUpdate(): void {
  if (typeof window === 'undefined' || rafId !== null) return
  rafId = window.requestAnimationFrame(() => {
    rafId = null
    updateScrollMetrics()
  })
}

function scrollToTop(): void {
  if (typeof window === 'undefined') return
  const prefersReducedMotion = typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({
    top: 0,
    behavior: resolveScrollBehavior(prefersReducedMotion),
  })
}

onMounted(() => {
  updateScrollMetrics()
  window.addEventListener('scroll', scheduleUpdate, { passive: true })
  window.addEventListener('resize', scheduleUpdate, { passive: true })
})

onBeforeUnmount(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('scroll', scheduleUpdate)
    window.removeEventListener('resize', scheduleUpdate)
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId)
      rafId = null
    }
  }
})

watch(
  () => route.fullPath,
  () => {
    scheduleUpdate()
  },
)
</script>

<template>
  <button
    type="button"
    data-back-to-top
    aria-label="Back to top"
    title="Back to top"
    :aria-hidden="isVisible ? 'false' : 'true'"
    :tabindex="isVisible ? 0 : -1"
    class="fixed right-4 bottom-[calc(4.25rem+env(safe-area-inset-bottom))] z-30 flex min-h-[44px] min-w-[44px] cursor-pointer flex-col items-center justify-center gap-1 overflow-hidden rounded-none border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-2 text-[var(--ink-primary)] transition-[opacity,border-color,color] duration-200 hover:border-[var(--accent-seal)] hover:text-[var(--accent-seal)] print:hidden lg:right-6 lg:bottom-6"
    :class="isVisible ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'"
    @click="scrollToTop"
  >
    <span
      aria-hidden="true"
      class="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left bg-[var(--accent-seal)]"
      :style="{ transform: `scaleX(${scrollProgress.toFixed(4)})` }"
    />
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      class="h-3.5 w-3.5"
    >
      <path
        d="M8 13V3.5M8 3.5L3.75 7.75M8 3.5L12.25 7.75"
        stroke="currentColor"
        stroke-width="1.25"
        stroke-linecap="square"
        stroke-linejoin="miter"
      />
    </svg>
    <span class="font-mono text-[10px] leading-none font-medium tracking-[0.14em] uppercase">
      Top
    </span>
  </button>
</template>
