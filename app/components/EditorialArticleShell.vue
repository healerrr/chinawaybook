<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

export interface ArticleTocItem {
  id: string
  label: string
}

export interface ArticleSidebarMeta {
  label: string
  value: string
}

const props = withDefaults(
  defineProps<{
    toc: ArticleTocItem[]
    tocTitle?: string
    metaItems?: ArticleSidebarMeta[]
  }>(),
  {
    tocTitle: 'ON THIS PAGE',
    metaItems: () => [],
  },
)

const activeId = ref<string>(props.toc[0]?.id || '')
let observer: IntersectionObserver | null = null

onMounted(() => {
  if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
    return
  }

  const elements = props.toc
    .map(item => document.getElementById(item.id))
    .filter((el): el is HTMLElement => el !== null)

  if (elements.length === 0) {
    return
  }

  observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter(entry => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
      if (visible[0]?.target.id) {
        activeId.value = visible[0].target.id
      }
    },
    {
      rootMargin: '-12% 0px -65% 0px',
      threshold: 0,
    },
  )

  for (const el of elements) {
    observer.observe(el)
  }
})

onBeforeUnmount(() => {
  observer?.disconnect()
  observer = null
})

function formatIndex(idx: number): string {
  return String(idx + 1).padStart(2, '0')
}
</script>

<template>
  <div class="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,720px)_300px] lg:items-start lg:justify-between">
    <!-- Main Editorial Reading Column (720px desktop measure) -->
    <div class="min-w-0 space-y-14">
      <slot />
    </div>

    <!-- 300px Sticky TOC & Reserved Display-Ad Rail -->
    <aside
      aria-label="Article index and reading sidebar"
      class="space-y-8 lg:sticky lg:top-8 lg:w-[300px]"
    >
      <nav
        v-if="toc.length > 0"
        aria-label="Table of contents"
        class="border-t border-[var(--border-hairline)] pt-5"
      >
        <p class="editorial-eyebrow text-[var(--accent-pine)]">
          {{ tocTitle }}
        </p>

        <ol class="mt-4 space-y-2.5 border-l border-[var(--border-hairline)] pl-4">
          <li
            v-for="(item, idx) in toc"
            :key="item.id"
          >
            <a
              :href="`#${item.id}`"
              class="-ml-[17px] flex items-baseline gap-2.5 border-l pl-4 text-sm leading-snug transition-colors duration-200"
              :class="
                activeId === item.id
                  ? 'border-[var(--accent-seal)] font-semibold text-[var(--accent-seal)]'
                  : 'border-transparent text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
              "
              @click="activeId = item.id"
            >
              <span class="font-mono text-[11px] tracking-[0.1em] text-[var(--ink-secondary)]">
                {{ formatIndex(idx) }}
              </span>
              <span>{{ item.label }}</span>
            </a>
          </li>
        </ol>
      </nav>

      <dl
        v-if="metaItems.length > 0"
        class="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4"
      >
        <div
          v-for="meta in metaItems"
          :key="meta.label"
          class="flex items-baseline justify-between gap-4 py-2.5 text-xs"
        >
          <dt class="editorial-eyebrow shrink-0 text-[var(--ink-secondary)]">
            {{ meta.label }}
          </dt>
          <dd class="text-right font-medium text-[var(--ink-primary)]">
            {{ meta.value }}
          </dd>
        </div>
      </dl>

      <div v-if="$slots['sidebar-extra']" class="border-t border-[var(--border-hairline)] pt-5">
        <slot name="sidebar-extra" />
      </div>

      <!-- Quiet Reserved Vertical Space for Future Sticky Sidebar Display Ads -->
      <div
        class="hidden lg:block lg:min-h-[540px]"
        data-ad-slot="sidebar-sticky"
        aria-hidden="true"
      />
    </aside>
  </div>
</template>
