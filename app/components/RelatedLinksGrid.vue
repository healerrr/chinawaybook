<script setup lang="ts">
import { computed, useId } from 'vue'
import { normalizeCanonicalPath } from '~/utils/seo'

export interface RelatedLinkItem {
  title: string
  category: string
  description: string
  to: string
  meta?: string
}

const props = withDefaults(
  defineProps<{
    heading?: string
    eyebrow?: string
    links: RelatedLinkItem[]
  }>(),
  {
    heading: 'Continue Planning Your Route',
    eyebrow: 'RELATED FIELD GUIDES',
  },
)

const headingId = useId()

const gridColsClass = computed(() =>
  props.links.length === 2
    ? 'sm:grid-cols-2'
    : props.links.length === 3
      ? 'md:grid-cols-3'
      : 'sm:grid-cols-2 lg:grid-cols-4',
)

function resolveGuidePath(to: string): string {
  if (!to || to === '/') return '/'
  if (to.includes('?') || to.includes('#')) return to
  return normalizeCanonicalPath(to)
}
</script>

<template>
  <section v-if="links.length > 0" :aria-labelledby="headingId" class="space-y-6 border-t border-[var(--border-hairline)] pt-12">
    <div class="space-y-1.5">
      <p class="editorial-eyebrow text-[var(--accent-pine)]">
        {{ eyebrow }}
      </p>
      <h2 :id="headingId" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
        {{ heading }}
      </h2>
    </div>

    <div class="grid gap-5" :class="gridColsClass">
      <article
        v-for="link in links"
        :key="resolveGuidePath(link.to)"
        class="exhibition-card flex h-full flex-col justify-between p-5 transition-colors hover:border-[var(--border-strong)]"
      >
        <div class="space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="editorial-eyebrow text-[var(--accent-pine)]">
              {{ link.category }}
            </span>
            <span v-if="link.meta" class="font-mono text-[11px] text-[var(--ink-secondary)]">
              {{ link.meta }}
            </span>
          </div>

          <h3 class="font-serif text-lg font-normal leading-snug text-[var(--ink-primary)]">
            {{ link.title }}
          </h3>

          <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
            {{ link.description }}
          </p>
        </div>

        <div class="mt-5 border-t border-[var(--border-hairline)] pt-3">
          <NuxtLink
            :to="resolveGuidePath(link.to)"
            class="editorial-link inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent-seal)]"
          >
            <span>Read guide</span>
            <span aria-hidden="true">→</span>
          </NuxtLink>
        </div>
      </article>
    </div>
  </section>
</template>
