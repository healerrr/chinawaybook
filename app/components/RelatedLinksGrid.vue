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
    eyebrow: 'Connected Exhibition Guides',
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
  <section v-if="links.length > 0" :aria-labelledby="headingId" class="space-y-6">
    <div class="space-y-1">
      <p class="text-xs font-bold tracking-widest text-teal uppercase">
        {{ eyebrow }}
      </p>
      <h2 :id="headingId" class="text-2xl font-bold text-ink">
        {{ heading }}
      </h2>
    </div>

    <div class="grid gap-5" :class="gridColsClass">
      <article
        v-for="link in links"
        :key="resolveGuidePath(link.to)"
        class="exhibition-card flex h-full flex-col justify-between p-5 transition-colors hover:border-border-strong"
      >
        <div class="space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span
              class="inline-flex items-center rounded bg-teal-soft px-2.5 py-0.5 text-xs font-semibold tracking-wide text-teal uppercase"
            >
              {{ link.category }}
            </span>
            <span v-if="link.meta" class="text-xs font-medium text-muted">
              {{ link.meta }}
            </span>
          </div>

          <h3 class="text-base font-bold leading-snug text-ink">
            {{ link.title }}
          </h3>

          <p class="text-sm leading-relaxed text-muted">
            {{ link.description }}
          </p>
        </div>

        <div class="mt-5 border-t border-border pt-3">
          <NuxtLink
            :to="resolveGuidePath(link.to)"
            class="inline-flex items-center gap-1 text-sm font-semibold text-cinnabar transition-colors hover:text-cinnabar-hover"
          >
            <span>Explore guide</span>
            <span aria-hidden="true">→</span>
          </NuxtLink>
        </div>
      </article>
    </div>
  </section>
</template>
