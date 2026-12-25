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
      class="inline-flex items-center gap-1.5 rounded-md border font-semibold transition-colors"
      :class="[
        compact ? 'px-3 py-1.5 text-xs' : 'px-3.5 py-2 text-sm',
        saved
          ? 'border-teal bg-teal-soft text-teal hover:border-teal-hover hover:text-teal-hover'
          : 'border-border-strong bg-surface text-ink hover:border-teal hover:text-teal',
      ]"
      @click="handleToggle"
    >
      <template v-if="saved">
        <span aria-hidden="true">✓</span>
        <span>Saved in Trip Stack</span>
      </template>
      <template v-else>
        <span aria-hidden="true">+</span>
        <span>Save to Trip Stack</span>
      </template>
    </button>

    <button
      v-if="saved"
      type="button"
      class="inline-flex items-center rounded-md border border-border bg-surface font-semibold text-muted transition-colors hover:border-cinnabar hover:text-cinnabar"
      :class="compact ? 'px-2.5 py-1.5 text-xs' : 'px-3 py-2 text-sm'"
      @click="openDrawer"
    >
      Open Stack
    </button>
  </div>
</template>
