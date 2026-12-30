<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { trackEditorialEvent } from '~/utils/analytics'
import {
  PREFLIGHT_PHASES,
  PREFLIGHT_STORAGE_KEY,
  calculatePreFlightProgress,
  parsePreFlightCheckedIds,
} from '~/utils/content/preflight-checklist'

const checkedIds = ref<string[]>([])

const progress = computed(() => calculatePreFlightProgress(checkedIds.value))

function persist(next: string[]) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(PREFLIGHT_STORAGE_KEY, JSON.stringify(next))
  }
  catch {
    // Ignore storage restriction errors cleanly
  }
}

function toggleItem(id: string) {
  const exists = checkedIds.value.includes(id)
  const next = exists
    ? checkedIds.value.filter(item => item !== id)
    : [...checkedIds.value, id]
  checkedIds.value = next
  persist(next)
  const stats = calculatePreFlightProgress(next)
  trackEditorialEvent('preflight_checklist_toggled', {
    item_id: id,
    checked: !exists,
    completed_count: stats.completed,
    total_count: stats.total,
  })
}

function resetChecklist() {
  checkedIds.value = []
  persist([])
}

onMounted(() => {
  if (typeof window === 'undefined') return
  try {
    checkedIds.value = parsePreFlightCheckedIds(window.localStorage.getItem(PREFLIGHT_STORAGE_KEY))
  }
  catch {
    checkedIds.value = []
  }
})
</script>

<template>
  <section
    id="preflight-checklist"
    aria-labelledby="preflight-checklist-heading"
    class="exhibition-card scroll-mt-8 overflow-hidden bg-[var(--bg-surface)]"
  >
    <!-- Progress Header -->
    <div class="space-y-4 border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] px-5 py-5 sm:px-7">
      <div class="flex flex-wrap items-baseline justify-between gap-3">
        <div class="space-y-1">
          <p class="editorial-eyebrow text-[var(--accent-seal)]">
            INTERACTIVE BEFORE-YOU-FLY CHECKLIST · SAVED LOCALLY IN YOUR BROWSER
          </p>
          <h2 id="preflight-checklist-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            10-Step China Pre-Departure Tracker
          </h2>
        </div>

        <div class="flex items-center gap-3">
          <span class="font-mono text-xs font-medium tracking-[0.08em] text-[var(--accent-pine)] uppercase">
            {{ progress.completed }} OF {{ progress.total }} COMPLETED · {{ progress.percent }}%
          </span>
          <button
            v-if="progress.completed > 0"
            type="button"
            class="cursor-pointer border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[10px] tracking-[0.1em] text-[var(--accent-seal)] uppercase hover:border-[var(--accent-seal)]"
            @click="resetChecklist"
          >
            Reset
          </button>
        </div>
      </div>

      <!-- Crisp Hairline Archival Progress Track -->
      <div
        class="h-2 w-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
        role="progressbar"
        :aria-valuenow="progress.completed"
        aria-valuemin="0"
        :aria-valuemax="progress.total"
        :aria-label="`${progress.completed} of ${progress.total} pre-flight checklist items completed`"
      >
        <div
          class="h-full bg-[var(--accent-pine)] transition-[width] duration-300"
          :style="{ width: `${progress.percent}%` }"
        />
      </div>
    </div>

    <!-- 3 Ordered Phases -->
    <div class="divide-y divide-[var(--border-hairline)]">
      <div
        v-for="phase in PREFLIGHT_PHASES"
        :key="phase.id"
        class="space-y-4 p-5 sm:p-7"
      >
        <div class="flex flex-wrap items-baseline justify-between gap-2">
          <div class="flex items-baseline gap-2.5">
            <span class="font-mono text-xs font-medium tracking-[0.14em] text-[var(--accent-seal)]">
              PHASE {{ phase.number }}
            </span>
            <h3 class="font-serif text-xl font-normal text-[var(--ink-primary)]">
              {{ phase.title }}
            </h3>
          </div>
          <span class="editorial-eyebrow text-[var(--ink-secondary)]">
            {{ phase.timing }}
          </span>
        </div>

        <ul class="space-y-2.5">
          <li
            v-for="item in phase.items"
            :key="item.id"
            class="border px-4 py-3.5 transition-colors"
            :class="
              checkedIds.includes(item.id)
                ? 'border-[var(--accent-pine)]/40 bg-[var(--accent-pine-soft)]/35'
                : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]'
            "
          >
            <label class="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                :checked="checkedIds.includes(item.id)"
                class="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[var(--accent-pine)]"
                @change="toggleItem(item.id)"
              >
              <div class="min-w-0 flex-1 space-y-1.5">
                <div class="flex flex-wrap items-center gap-2">
                  <span
                    class="text-sm font-semibold"
                    :class="checkedIds.includes(item.id) ? 'text-[var(--ink-secondary)] line-through' : 'text-[var(--ink-primary)]'"
                  >
                    {{ item.title }}
                  </span>
                  <span
                    v-if="item.badge"
                    class="border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-1.5 py-0.5 font-mono text-[10px] tracking-[0.1em] uppercase"
                    :class="item.badge === 'Critical' || item.badge === 'Airport Security' ? 'text-[var(--accent-seal)]' : 'text-[var(--accent-pine)]'"
                  >
                    {{ item.badge }}
                  </span>
                </div>
                <p class="text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {{ item.detail }}
                </p>
                <NuxtLink
                  v-if="item.linkTo && item.linkLabel"
                  :to="item.linkTo"
                  class="editorial-link inline-block text-xs font-semibold text-[var(--accent-pine)]"
                >
                  {{ item.linkLabel }}
                </NuxtLink>
              </div>
            </label>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
