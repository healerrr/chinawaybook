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
    inline?: boolean
    pathOverride?: string
    queryOverride?: Record<string, string>
    titleOverride?: string
    descriptionOverride?: string
    ctaLabelOverride?: string
    badgeOverride?: string
  }>(),
  {
    compact: false,
    inline: false,
    pathOverride: undefined,
    queryOverride: undefined,
    titleOverride: undefined,
    descriptionOverride: undefined,
    ctaLabelOverride: undefined,
    badgeOverride: undefined,
  },
)

const config = useRuntimeConfig()
const resolved = computed(() =>
  getAffiliatePlacement(props.placementId, {
    tripAllianceId: config.public.tripAllianceId,
    pathOverride: props.pathOverride,
    queryOverride: props.queryOverride,
    titleOverride: props.titleOverride,
    descriptionOverride: props.descriptionOverride,
    ctaLabelOverride: props.ctaLabelOverride,
    badgeOverride: props.badgeOverride,
  }),
)

function handleClick(): void {
  trackAffiliateClick(resolved.value.partner, props.pageSlug, resolved.value.sid)
}
</script>

<template>
  <!-- Compact Single-Row Contextual Partner Strip (e.g. per-neighborhood hotel lookup) -->
  <div
    v-if="inline"
    class="flex flex-wrap items-center justify-between gap-2.5 border-t border-[var(--border-hairline)] pt-3"
  >
    <a
      :href="resolved.url"
      target="_blank"
      rel="sponsored noopener noreferrer"
      class="inline-flex items-center border border-[var(--accent-seal)] bg-[var(--accent-seal)] px-3.5 py-2 font-mono text-[11px] font-medium tracking-[0.08em] text-[var(--bg-surface)] uppercase transition-colors hover:bg-[var(--accent-seal-hover)]"
      @click="handleClick"
    >
      {{ resolved.ctaLabel }}
      <span class="ml-1.5" aria-hidden="true">→</span>
    </a>
    <span class="font-mono text-[10px] tracking-[0.08em] text-[var(--ink-secondary)] uppercase">
      {{ resolved.partnerInfo.name }} · Sponsored
    </span>
  </div>

  <aside
    v-else
    class="exhibition-card flex flex-col justify-between gap-4 border-l-2 border-l-[var(--accent-seal)]"
    :class="compact ? 'p-5' : 'p-6'"
    aria-label="Recommended travel partner"
  >
    <div class="space-y-2.5">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span
          v-if="resolved.badge"
          class="editorial-eyebrow border border-[var(--border-hairline)] bg-[var(--bg-muted)] px-2.5 py-0.5 text-[var(--accent-pine)]"
        >
          {{ resolved.badge }}
        </span>
        <span class="editorial-eyebrow text-[var(--ink-secondary)]">
          PARTNER · {{ resolved.partnerInfo.name }}
        </span>
      </div>

      <h3 class="font-serif text-xl font-normal text-[var(--ink-primary)]">
        {{ resolved.title }}
      </h3>

      <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
        {{ resolved.description }}
      </p>
    </div>

    <div class="flex flex-col gap-2.5 border-t border-[var(--border-hairline)] pt-4 sm:flex-row sm:items-center sm:justify-between">
      <a
        :href="resolved.url"
        target="_blank"
        rel="sponsored noopener noreferrer"
        class="inline-flex items-center justify-center border border-[var(--accent-seal)] bg-[var(--accent-seal)] px-4 py-2 text-sm font-semibold text-[var(--bg-surface)] transition-colors hover:bg-[var(--accent-seal-hover)]"
        @click="handleClick"
      >
        {{ resolved.ctaLabel }}
        <span class="ml-1.5" aria-hidden="true">→</span>
      </a>

      <p class="text-xs text-[var(--ink-secondary)]">
        Sponsored link ·
        <NuxtLink to="/affiliate-disclosure/" class="editorial-link text-[var(--ink-primary)]">
          Disclosure
        </NuxtLink>
      </p>
    </div>
  </aside>
</template>
