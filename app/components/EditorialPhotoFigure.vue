<script setup lang="ts">
export interface EditorialFigureMedia {
  src: string
  width: number
  height: number
  alt: string
  caption: string
  badge?: string
  credit?: string
  license?: string
  sourceUrl?: string
}

withDefaults(
  defineProps<{
    media: EditorialFigureMedia
    priority?: boolean
    to?: string
    aspectClass?: string
    compact?: boolean
  }>(),
  {
    priority: false,
    to: undefined,
    aspectClass: 'aspect-[16/9]',
    compact: false,
  },
)
</script>

<template>
  <figure class="space-y-2.5">
    <NuxtLink
      v-if="to"
      :to="to"
      class="editorial-plate-frame block"
      :class="aspectClass"
    >
      <img
        :src="media.src"
        :alt="media.alt"
        :width="media.width"
        :height="media.height"
        :fetchpriority="priority ? 'high' : undefined"
        :loading="priority ? 'eager' : 'lazy'"
        decoding="async"
        class="editorial-plate-img h-full w-full object-cover"
      >
    </NuxtLink>

    <div
      v-else
      class="editorial-plate-frame"
      :class="aspectClass"
    >
      <img
        :src="media.src"
        :alt="media.alt"
        :width="media.width"
        :height="media.height"
        :fetchpriority="priority ? 'high' : undefined"
        :loading="priority ? 'eager' : 'lazy'"
        decoding="async"
        class="editorial-plate-img h-full w-full object-cover"
      >
    </div>

    <figcaption class="editorial-figure-caption space-y-1">
      <div class="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <span>{{ media.caption }}</span>
        <span
          v-if="media.badge"
          class="editorial-eyebrow shrink-0 text-[var(--ink-secondary)]"
        >
          {{ media.badge }}
        </span>
      </div>
      <p
        v-if="!compact && media.credit"
        class="font-mono text-[10px] tracking-[0.08em] text-[var(--ink-secondary)] uppercase"
      >
        <span>Photo: {{ media.credit }}</span>
        <template v-if="media.license">
          <span aria-hidden="true"> · </span>
          <a
            v-if="media.sourceUrl"
            :href="media.sourceUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="underline decoration-[var(--border-hairline)] underline-offset-2 transition-colors hover:text-[var(--ink-primary)]"
          >
            {{ media.license }} / Wikimedia Commons
          </a>
          <span v-else>{{ media.license }}</span>
        </template>
      </p>
    </figcaption>
  </figure>
</template>
