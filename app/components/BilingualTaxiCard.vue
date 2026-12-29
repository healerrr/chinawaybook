<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import type { BilingualCardItem } from '~/utils/content/taxi-cards'

const props = withDefaults(
  defineProps<{
    cards: readonly BilingualCardItem[]
    eyebrow?: string
    heading?: string
    intro?: string
  }>(),
  {
    eyebrow: 'BILINGUAL FIELD CARDS',
    heading: 'Show-to-Driver & Station Chinese Cards',
    intro: 'Tap any card to open a high-contrast full-screen Chinese display for DiDi drivers, taxi stands, or station attendants—works offline once loaded.',
  },
)

const activeCard = ref<BilingualCardItem | null>(null)
const copiedId = ref<string>('')
const canSpeak = ref<boolean>(false)

function openCard(card: BilingualCardItem) {
  activeCard.value = card
}

function closeCard() {
  activeCard.value = null
}

async function copyChinese(card: BilingualCardItem) {
  if (typeof navigator === 'undefined' || !navigator.clipboard) {
    return
  }
  try {
    await navigator.clipboard.writeText(`${card.chineseMain}\n${card.chinesePhrase}`)
    copiedId.value = card.id
    setTimeout(() => {
      if (copiedId.value === card.id) {
        copiedId.value = ''
      }
    }, 2000)
  }
  catch {
    // Clipboard unavailable
  }
}

function speakChinese(text: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return
  }
  try {
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'zh-CN'
    utterance.rate = 0.88
    window.speechSynthesis.speak(utterance)
  }
  catch {
    // Ignore speech synthesis failures
  }
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && activeCard.value) {
    closeCard()
  }
}

onMounted(() => {
  canSpeak.value = typeof window !== 'undefined' && 'speechSynthesis' in window
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', handleKeydown)
  }
})
</script>

<template>
  <section
    v-if="cards.length > 0"
    id="bilingual-cards"
    aria-labelledby="bilingual-cards-heading"
    class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12"
  >
    <div class="space-y-2">
      <p class="editorial-eyebrow text-[var(--accent-seal)]">
        {{ eyebrow }}
      </p>
      <h2 id="bilingual-cards-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
        {{ heading }}
      </h2>
      <p class="text-base leading-relaxed text-[var(--ink-secondary)]">
        {{ intro }}
      </p>
    </div>

    <div class="grid gap-4 sm:grid-cols-2">
      <article
        v-for="card in cards"
        :key="card.id"
        class="exhibition-card flex flex-col justify-between gap-4 p-5"
      >
        <div class="space-y-2.5">
          <div class="flex items-center justify-between gap-2">
            <span class="editorial-eyebrow border border-[var(--border-hairline)] bg-[var(--bg-muted)] px-2 py-0.5 text-[var(--accent-pine)]">
              {{ card.badge }}
            </span>
            <span class="font-mono text-[10px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
              ZH-CN CARD
            </span>
          </div>

          <h3 class="font-serif text-lg font-normal text-[var(--ink-primary)]">
            {{ card.englishTitle }}
          </h3>

          <div class="border-y border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-3">
            <p class="font-sans text-xl font-semibold tracking-tight text-[var(--ink-primary)]">
              {{ card.chineseMain }}
            </p>
            <p class="mt-0.5 font-mono text-[11px] text-[var(--ink-secondary)]">
              {{ card.pinyin }}
            </p>
          </div>

          <p v-if="card.caution" class="text-xs leading-relaxed text-[var(--accent-seal)]">
            <strong class="font-semibold">Note:</strong> {{ card.caution }}
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-2 pt-1">
          <button
            type="button"
            class="cursor-pointer border border-[var(--ink-primary)] bg-[var(--ink-primary)] px-3.5 py-1.5 font-mono text-[11px] tracking-[0.1em] text-[var(--bg-surface)] uppercase transition-colors hover:border-[var(--accent-seal)] hover:bg-[var(--accent-seal)]"
            @click="openCard(card)"
          >
            Show Full Screen →
          </button>

          <button
            type="button"
            class="cursor-pointer border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-[11px] tracking-[0.1em] text-[var(--ink-primary)] uppercase transition-colors hover:border-[var(--accent-pine)] hover:text-[var(--accent-pine)]"
            @click="copyChinese(card)"
          >
            {{ copiedId === card.id ? 'Copied ✓' : 'Copy Chinese' }}
          </button>
        </div>
      </article>
    </div>

    <!-- High-Contrast Full-Screen "Show to Driver / Server" Modal -->
    <div
      v-if="activeCard"
      role="dialog"
      aria-modal="true"
      :aria-label="`Chinese display card for ${activeCard.englishTitle}`"
      class="fixed inset-0 z-50 flex items-center justify-center bg-[var(--ink-primary)]/70 p-4 sm:p-6"
      @click.self="closeCard"
    >
      <div class="w-full max-w-2xl border border-[var(--ink-primary)] bg-[var(--bg-surface)] p-6 sm:p-10">
        <div class="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
          <div class="space-y-1">
            <p class="editorial-eyebrow text-[var(--accent-seal)]">
              SHOW THIS SCREEN · {{ activeCard.badge }}
            </p>
            <p class="text-sm text-[var(--ink-secondary)]">
              {{ activeCard.englishTitle }}
            </p>
          </div>
          <button
            type="button"
            class="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-canvas)] font-mono text-sm text-[var(--ink-primary)] hover:border-[var(--accent-seal)] hover:text-[var(--accent-seal)]"
            aria-label="Close Chinese display card"
            @click="closeCard"
          >
            ×
          </button>
        </div>

        <div class="space-y-5 py-8 text-center">
          <p class="font-sans text-3xl leading-snug font-semibold tracking-tight text-[var(--ink-primary)] sm:text-5xl">
            {{ activeCard.chineseMain }}
          </p>
          <p class="font-mono text-sm tracking-[0.06em] text-[var(--accent-pine)]">
            {{ activeCard.pinyin }}
          </p>
          <div class="border-y border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-5 py-5 text-left">
            <p class="font-sans text-lg leading-relaxed font-medium text-[var(--ink-primary)] sm:text-xl">
              {{ activeCard.chinesePhrase }}
            </p>
            <p class="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
              English meaning: {{ activeCard.englishPhrase }}
            </p>
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-5">
          <div class="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              class="cursor-pointer border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-2 font-mono text-xs tracking-[0.1em] text-[var(--ink-primary)] uppercase hover:border-[var(--accent-pine)] hover:text-[var(--accent-pine)]"
              @click="copyChinese(activeCard)"
            >
              {{ copiedId === activeCard.id ? 'Copied ✓' : 'Copy Text' }}
            </button>

            <button
              v-if="canSpeak"
              type="button"
              class="cursor-pointer border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-2 font-mono text-xs tracking-[0.1em] text-[var(--accent-pine)] uppercase hover:border-[var(--accent-pine)]"
              @click="speakChinese(activeCard.chinesePhrase)"
            >
              Play Mandarin Audio
            </button>
          </div>

          <button
            type="button"
            class="cursor-pointer border border-[var(--accent-seal)] bg-[var(--accent-seal)] px-4 py-2 font-mono text-xs tracking-[0.1em] text-[var(--bg-surface)] uppercase hover:bg-[var(--accent-seal-hover)]"
            @click="closeCard"
          >
            Done (Esc)
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
