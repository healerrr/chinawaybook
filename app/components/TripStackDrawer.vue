<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useTripStack } from '~/composables/useTripStack'
import { trackEditorialEvent } from '~/utils/analytics'

const config = useRuntimeConfig()
const {
  items,
  count,
  groupedItems,
  isOpen,
  hydrateFromStorage,
  removeItem,
  clearAll,
  closeDrawer,
  buildShareUrl,
  buildMarkdownExport,
} = useTripStack()

const feedbackMessage = ref<string>('')

function setFeedback(text: string) {
  feedbackMessage.value = text
  setTimeout(() => {
    if (feedbackMessage.value === text) {
      feedbackMessage.value = ''
    }
  }, 2400)
}

async function copyShareLink() {
  if (typeof navigator === 'undefined' || !navigator.clipboard) return
  try {
    await navigator.clipboard.writeText(buildShareUrl())
    setFeedback('Shareable link copied ✓')
    trackEditorialEvent('trip_stack_shared', {
      method: 'share_link',
      total_saved: count.value,
      has_budget_snapshot: items.value.some(item => Boolean(item.query)),
    })
  }
  catch {
    setFeedback('Copy unavailable')
  }
}

async function copyMarkdown() {
  if (typeof navigator === 'undefined' || !navigator.clipboard) return
  try {
    await navigator.clipboard.writeText(buildMarkdownExport(config.public.siteUrl))
    setFeedback('Markdown checklist copied ✓')
    trackEditorialEvent('trip_stack_shared', {
      method: 'markdown',
      total_saved: count.value,
      has_budget_snapshot: items.value.some(item => Boolean(item.query)),
    })
  }
  catch {
    setFeedback('Copy unavailable')
  }
}

function printStack() {
  if (typeof window !== 'undefined') {
    trackEditorialEvent('trip_stack_shared', {
      method: 'print',
      total_saved: count.value,
      has_budget_snapshot: items.value.some(item => Boolean(item.query)),
    })
    window.print()
  }
}

function handleKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape' && isOpen.value) {
    closeDrawer()
  }
}

onMounted(() => {
  void hydrateFromStorage()
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', handleKeydown)
  }
})
</script>

<template>
  <div v-if="isOpen">
    <div
      class="fixed inset-0 z-40 bg-[var(--ink-primary)]/35"
      aria-hidden="true"
      @click="closeDrawer"
    />

    <aside
      role="dialog"
      aria-modal="true"
      aria-labelledby="trip-stack-title"
      class="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
    >
      <header class="flex items-start justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-4">
        <div class="space-y-1">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            SAVED TRIP SHORTLIST
          </p>
          <div class="flex flex-wrap items-baseline gap-2.5">
            <h2 id="trip-stack-title" class="font-serif text-xl font-normal text-[var(--ink-primary)]">
              Saved Trip
            </h2>
            <span class="editorial-eyebrow text-[var(--ink-secondary)]">
              {{ count }} {{ count === 1 ? 'ITEM' : 'ITEMS' }}
            </span>
          </div>
        </div>

        <button
          type="button"
          class="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-canvas)] font-mono text-xs text-[var(--ink-secondary)] transition-colors hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)]"
          aria-label="Close Your Trip Stack"
          title="Close"
          @click="closeDrawer"
        >
          <span aria-hidden="true">×</span>
        </button>
      </header>

      <div class="flex-1 overflow-y-auto px-5 py-5">
        <div v-if="count === 0" class="exhibition-card space-y-5 p-6">
          <div class="space-y-2">
            <p class="editorial-eyebrow text-[var(--accent-pine)]">
              NO SAVED PAGES YET
            </p>
            <h3 class="font-serif text-lg font-normal text-[var(--ink-primary)]">
              Build your personal China reading shortlist
            </h3>
            <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
              Pin routes, budget estimates, landmark guides, neighborhood stays, and visa tools using the
              <span class="font-semibold text-[var(--ink-primary)]">+ Save to Trip</span> button on any page.
              Your shortlist stays stored locally and can be shared via link or printed.
            </p>
          </div>

          <div class="flex flex-col gap-2.5 pt-1">
            <NuxtLink
              to="/tools/240-hour-visa-free-checker/"
              class="inline-flex items-center justify-between border border-[var(--accent-seal)] bg-[var(--accent-seal)] px-4 py-2.5 text-sm font-semibold text-[var(--bg-surface)] transition-colors hover:bg-[var(--accent-seal-hover)]"
              @click="closeDrawer"
            >
              <span>Check 240-Hour Visa Eligibility</span>
              <span aria-hidden="true">→</span>
            </NuxtLink>

            <NuxtLink
              to="/itineraries/10-day-classic-china/"
              class="inline-flex items-center justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-pine)] hover:text-[var(--accent-pine)]"
              @click="closeDrawer"
            >
              <span>Explore 10-Day Classic Route</span>
              <span aria-hidden="true">→</span>
            </NuxtLink>
          </div>
        </div>

        <div v-else class="space-y-6">
          <section
            v-for="group in groupedItems"
            :key="group.category"
            class="space-y-3"
          >
            <div class="flex items-center justify-between border-b border-[var(--border-hairline)] pb-1.5">
              <h3 class="editorial-eyebrow font-mono text-[var(--accent-pine)]">
                {{ group.label }}
              </h3>
              <span class="editorial-eyebrow text-[var(--ink-secondary)]">
                {{ group.items.length }}
              </span>
            </div>

            <ul class="space-y-3">
              <li
                v-for="item in group.items"
                :key="item.path"
                class="exhibition-card p-4"
              >
                <div class="space-y-2">
                  <div class="flex items-start justify-between gap-3">
                    <div class="space-y-1">
                      <p
                        v-if="item.region"
                        class="editorial-eyebrow text-[var(--accent-pine)]"
                      >
                        {{ item.region }}
                      </p>
                      <NuxtLink
                        :to="item.query ? `${item.path}?${item.query}` : item.path"
                        class="block font-serif text-base font-normal leading-snug text-[var(--ink-primary)] transition-colors hover:text-[var(--accent-seal)]"
                        @click="closeDrawer"
                      >
                        {{ item.title }}
                      </NuxtLink>
                    </div>

                    <button
                      type="button"
                      class="shrink-0 cursor-pointer px-1.5 py-0.5 font-mono text-[11px] tracking-[0.08em] text-[var(--ink-secondary)] uppercase transition-colors hover:text-[var(--accent-seal)]"
                      :aria-label="`Remove ${item.title} from Trip Stack`"
                      @click="removeItem(item.path)"
                    >
                      Remove
                    </button>
                  </div>

                  <p class="text-xs leading-relaxed text-[var(--ink-secondary)]">
                    {{ item.summary }}
                  </p>
                </div>
              </li>
            </ul>
          </section>
        </div>
      </div>

      <footer class="space-y-3 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-4">
        <div v-if="count > 0" class="space-y-2 border-b border-[var(--border-hairline)] pb-3">
          <div class="flex flex-wrap gap-2">
            <button
              type="button"
              class="cursor-pointer border border-[var(--ink-primary)] bg-[var(--ink-primary)] px-3 py-1.5 font-mono text-[10px] tracking-[0.1em] text-[var(--bg-surface)] uppercase transition-colors hover:border-[var(--accent-seal)] hover:bg-[var(--accent-seal)]"
              @click="copyShareLink"
            >
              Copy Share Link
            </button>
            <button
              type="button"
              class="cursor-pointer border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1.5 font-mono text-[10px] tracking-[0.1em] text-[var(--ink-primary)] uppercase transition-colors hover:border-[var(--accent-pine)] hover:text-[var(--accent-pine)]"
              @click="copyMarkdown"
            >
              Copy Markdown
            </button>
            <button
              type="button"
              class="cursor-pointer border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1.5 font-mono text-[10px] tracking-[0.1em] text-[var(--ink-primary)] uppercase transition-colors hover:border-[var(--accent-pine)] hover:text-[var(--accent-pine)]"
              @click="printStack"
            >
              Print
            </button>
          </div>
          <p v-if="feedbackMessage" class="font-mono text-[11px] text-[var(--accent-pine)]">
            {{ feedbackMessage }}
          </p>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-semibold">
            <NuxtLink
              to="/tools/240-hour-visa-free-checker/"
              class="editorial-link text-[var(--accent-pine)]"
              @click="closeDrawer"
            >
              Visa Checker
            </NuxtLink>
            <NuxtLink
              to="/exhibits/china-trip-budget-estimator/"
              class="editorial-link text-[var(--accent-pine)]"
              @click="closeDrawer"
            >
              Budget Estimator
            </NuxtLink>
          </div>

          <button
            v-if="count > 0"
            type="button"
            class="editorial-link cursor-pointer text-xs font-semibold text-[var(--accent-seal)]"
            @click="clearAll"
          >
            Clear all
          </button>
        </div>
      </footer>
    </aside>
  </div>
</template>
