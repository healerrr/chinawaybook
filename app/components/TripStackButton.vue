<script setup lang="ts">
import { computed } from 'vue'
import { useTripStack } from '~/composables/useTripStack'
import type { TripStackItem } from '~/utils/trip-stack'

const props = withDefaults(
  defineProps<{
    item: TripStackItem
    compact?: boolean
  }>(),
  {
    compact: false,
  },
)

const { isSaved, toggleItem, openDrawer } = useTripStack()

const saved = computed(() => isSaved(props.item.path))

function handleToggle(): void {
  toggleItem(props.item)
}
</script>

<template>
  <div class="inline-flex flex-wrap items-center gap-2">
    <button
      type="button"
      :aria-pressed="saved"
      class="inline-flex cursor-pointer items-center gap-2 border font-mono text-[11px] font-medium tracking-[0.12em] uppercase transition-colors"
      :class="[
        compact ? 'px-3 py-1.5' : 'px-3.5 py-2',
        saved
          ? 'border-[var(--accent-pine)] bg-[var(--accent-pine-soft)] text-[var(--accent-pine)] hover:border-[var(--accent-pine-hover)]'
          : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-seal)] hover:text-[var(--accent-seal)]',
      ]"
      @click="handleToggle"
    >
      <template v-if="saved">
        <span aria-hidden="true">—</span>
        <span>Saved in Stack</span>
      </template>
      <template v-else>
        <span aria-hidden="true">+</span>
        <span>Save to Trip Stack</span>
      </template>
    </button>

    <button
      v-if="saved"
      type="button"
      class="inline-flex cursor-pointer items-center border border-[var(--border-hairline)] bg-[var(--bg-surface)] font-mono text-[11px] font-medium tracking-[0.12em] text-[var(--ink-secondary)] uppercase transition-colors hover:border-[var(--accent-seal)] hover:text-[var(--accent-seal)]"
      :class="compact ? 'px-2.5 py-1.5' : 'px-3 py-2'"
      @click="openDrawer"
    >
      Open Stack
    </button>
  </div>
</template>
