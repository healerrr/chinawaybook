<script setup lang="ts">
import { computed } from 'vue'
import {
  getAffiliatePlacement,
  trackAffiliateClick,
  type AffiliatePlacementId,
} from '~/data/affiliates'

const props = withDefaults(
  defineProps<{
    placementId: AffiliatePlacementId
    pageSlug: string
    compact?: boolean
  }>(),
  {
    compact: false,
  },
)

const resolved = computed(() => getAffiliatePlacement(props.placementId))

function handleClick(): void {
  trackAffiliateClick(resolved.value.partner, props.pageSlug, resolved.value.sid)
}
</script>

<template>
  <aside
    class="exhibition-card flex flex-col justify-between gap-4 border-l-4 border-l-cinnabar"
    :class="compact ? 'p-4' : 'p-6'"
    aria-label="Recommended travel partner"
  >
    <div class="space-y-2">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span
          v-if="resolved.badge"
          class="inline-flex items-center rounded bg-teal-soft px-2.5 py-0.5 text-xs font-semibold tracking-wide text-teal uppercase"
        >
          {{ resolved.badge }}
        </span>
        <span class="text-xs font-semibold tracking-wide text-muted uppercase">
          Partner · {{ resolved.partnerInfo.name }}
        </span>
      </div>

      <h3 class="text-lg font-bold text-ink">
        {{ resolved.title }}
      </h3>

      <p class="text-sm leading-relaxed text-muted">
        {{ resolved.description }}
      </p>
    </div>

    <div class="flex flex-col gap-2 pt-1 sm:flex-row sm:items-center sm:justify-between">
      <a
        :href="resolved.url"
        target="_blank"
        rel="sponsored noopener noreferrer"
        class="inline-flex items-center justify-center rounded-md bg-cinnabar px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-cinnabar-hover"
        @click="handleClick"
      >
        {{ resolved.ctaLabel }}
        <span class="ml-1.5" aria-hidden="true">→</span>
      </a>

      <p class="text-xs text-muted">
        Sponsored link ·
        <NuxtLink to="/affiliate-disclosure/" class="underline decoration-border-strong underline-offset-2 hover:text-ink">
          Disclosure
        </NuxtLink>
      </p>
    </div>
  </aside>
</template>
