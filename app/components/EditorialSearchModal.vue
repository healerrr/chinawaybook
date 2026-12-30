<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import type { EditorialSearchEntry } from '~/utils/content/search-index'

type SearchFn = (query: string, limit?: number) => EditorialSearchEntry[]

const isOpen = useState<boolean>('editorial-search-open', () => false)
const query = ref<string>('')
const highlightedIndex = ref<number>(0)
const inputRef = ref<HTMLInputElement | null>(null)
const router = useRouter()

const searchFn = shallowRef<SearchFn | null>(null)
const isLoadingIndex = ref<boolean>(false)

async function ensureSearchIndexLoaded(): Promise<void> {
  if (searchFn.value || isLoadingIndex.value) {
    return
  }
  isLoadingIndex.value = true
  try {
    const mod = await import('~/utils/content/search-index')
    searchFn.value = mod.searchEditorialIndex
  }
  finally {
    isLoadingIndex.value = false
  }
}

const results = computed<EditorialSearchEntry[]>(() => {
  if (!searchFn.value) {
    return []
  }
  return searchFn.value(query.value, 10)
})

const quickTopics = [
  { label: '240h Visa', q: 'visa' },
  { label: 'Alipay / Pay', q: 'alipay' },
  { label: 'Great Wall', q: 'great wall' },
  { label: 'Panda Base', q: 'panda' },
  { label: 'Food & QR', q: 'food' },
  { label: 'Budget', q: 'budget' },
]

function closeModal() {
  isOpen.value = false
}

async function selectResult(path: string) {
  closeModal()
  query.value = ''
  await router.push(path)
}

watch(isOpen, async (open) => {
  if (open) {
    highlightedIndex.value = 0
    void ensureSearchIndexLoaded()
    await nextTick()
    inputRef.value?.focus()
  }
})

watch(query, () => {
  highlightedIndex.value = 0
})

function onGlobalKeydown(event: KeyboardEvent) {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault()
    isOpen.value = !isOpen.value
    return
  }
  if (!isOpen.value) {
    return
  }
  if (event.key === 'Escape') {
    event.preventDefault()
    closeModal()
  }
  else if (event.key === 'ArrowDown') {
    event.preventDefault()
    if (results.value.length > 0) {
      highlightedIndex.value = (highlightedIndex.value + 1) % results.value.length
    }
  }
  else if (event.key === 'ArrowUp') {
    event.preventDefault()
    if (results.value.length > 0) {
      highlightedIndex.value = (highlightedIndex.value - 1 + results.value.length) % results.value.length
    }
  }
  else if (event.key === 'Enter' && results.value[highlightedIndex.value]) {
    event.preventDefault()
    selectResult(results.value[highlightedIndex.value]!.path)
  }
}

onMounted(() => {
  window.addEventListener('keydown', onGlobalKeydown)
})

onBeforeUnmount(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', onGlobalKeydown)
  }
})
</script>

<template>
  <div
    v-if="isOpen"
    role="dialog"
    aria-modal="true"
    aria-label="Search ChinaWaybook index"
    class="fixed inset-0 z-50 flex items-start justify-center bg-[var(--ink-primary)]/45 px-4 pt-16 sm:pt-24"
    @click.self="closeModal"
  >
    <div class="w-full max-w-2xl border border-[var(--ink-primary)] bg-[var(--bg-canvas)]">
      <!-- Top Search Input Bar -->
      <div class="flex items-center gap-3 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-4">
        <span class="editorial-eyebrow shrink-0 text-[var(--accent-seal)]">INDEX</span>
        <input
          ref="inputRef"
          v-model="query"
          type="search"
          placeholder="Search cities, rail, visa, Great Wall, Alipay, vegan..."
          aria-label="Search ChinaWaybook articles, cities, and exhibits"
          class="w-full bg-transparent text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-secondary)] focus:outline-none"
        >
        <button
          type="button"
          class="shrink-0 cursor-pointer border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2 py-1 font-mono text-[10px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)]"
          @click="closeModal"
        >
          ESC
        </button>
      </div>

      <!-- Quick Filter Topics -->
      <div class="flex flex-wrap items-center gap-1.5 border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] px-5 py-2.5">
        <span class="mr-1 font-mono text-[10px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
          Quick lookup:
        </span>
        <button
          v-for="topic in quickTopics"
          :key="topic.label"
          type="button"
          class="cursor-pointer border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[10px] tracking-[0.08em] text-[var(--ink-primary)] uppercase transition-colors hover:border-[var(--accent-seal)] hover:text-[var(--accent-seal)]"
          @click="query = topic.q"
        >
          {{ topic.label }}
        </button>
      </div>

      <!-- Results List -->
      <div class="max-h-[60vh] overflow-y-auto divide-y divide-[var(--border-hairline)]">
        <div v-if="isLoadingIndex && results.length === 0" class="px-5 py-10 text-center">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            LOADING EDITORIAL INDEX…
          </p>
        </div>

        <div v-else-if="results.length === 0" class="px-5 py-10 text-center">
          <p class="font-serif text-lg text-[var(--ink-primary)]">
            No dispatches matched “{{ query }}”
          </p>
          <p class="mt-1 text-xs text-[var(--ink-secondary)]">
            Try searching a city (Beijing, Chengdu, Suzhou), logistics topic (rail, eSIM, Alipay, food), or tool (visa, budget).
          </p>
        </div>

        <button
          v-for="(item, idx) in results"
          :key="item.path"
          type="button"
          class="flex w-full cursor-pointer items-start justify-between gap-4 px-5 py-4 text-left transition-colors"
          :class="idx === highlightedIndex ? 'bg-[var(--bg-surface)]' : 'bg-[var(--bg-canvas)] hover:bg-[var(--bg-surface)]'"
          @mouseenter="highlightedIndex = idx"
          @click="selectResult(item.path)"
        >
          <div class="space-y-1">
            <div class="flex flex-wrap items-center gap-2">
              <span class="editorial-eyebrow text-[var(--accent-pine)]">
                {{ item.kind }}
              </span>
              <span aria-hidden="true" class="text-xs text-[var(--border-strong)]">·</span>
              <span class="editorial-eyebrow text-[var(--ink-secondary)]">
                {{ item.region }}
              </span>
            </div>
            <p class="font-serif text-lg font-normal text-[var(--ink-primary)]" :class="idx === highlightedIndex ? 'text-[var(--accent-seal)]' : ''">
              {{ item.title }}
            </p>
            <p class="line-clamp-1 text-xs text-[var(--ink-secondary)]">
              {{ item.summary }}
            </p>
          </div>
          <span class="shrink-0 pt-1 font-mono text-xs text-[var(--accent-seal)]" aria-hidden="true">→</span>
        </button>
      </div>

      <div class="flex items-center justify-between border-t border-[var(--border-hairline)] bg-[var(--bg-muted)] px-5 py-2.5 font-mono text-[10px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
        <span>↑ / ↓ NAVIGATE · ENTER OPEN · ESC CLOSE</span>
        <span>{{ results.length }} SHOWN</span>
      </div>
    </div>
  </div>
</template>
