<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import type { BilingualCardItem } from '~/utils/content/taxi-cards'

const props = defineProps<{
  card: BilingualCardItem | null
}>()

const emit = defineEmits<{
  close: []
}>()

const copied = ref(false)
const canSpeak = ref(false)

function closeModal() {
  copied.value = false
  emit('close')
}

async function copyChinese() {
  if (!props.card || typeof navigator === 'undefined' || !navigator.clipboard) {
    return
  }
  try {
    await navigator.clipboard.writeText(`${props.card.chineseMain}\n${props.card.chinesePhrase}`)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2000)
  }
  catch {
    // Clipboard unavailable
  }
}

function speakChinese() {
  if (!props.card || typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return
  }
  try {
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(props.card.chinesePhrase)
    utterance.lang = 'zh-CN'
    utterance.rate = 0.88
    window.speechSynthesis.speak(utterance)
  }
  catch {
    // Ignore speech synthesis errors
  }
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && props.card) {
    closeModal()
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
  <Teleport to="body">
    <div
      v-if="card"
      role="dialog"
      aria-modal="true"
      :aria-label="`Chinese station display card for ${card.englishTitle}`"
      class="fixed inset-0 z-50 flex items-center justify-center bg-[var(--ink-primary)]/70 p-4 sm:p-6"
      @click.self="closeModal"
    >
      <div class="w-full max-w-2xl border border-[var(--ink-primary)] bg-[var(--bg-surface)] p-6 sm:p-10">
        <div class="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
          <div class="space-y-1">
            <p class="editorial-eyebrow text-[var(--accent-seal)]">
              SHOW THIS SCREEN · {{ card.badge }}
            </p>
            <p class="text-sm text-[var(--ink-secondary)]">
              {{ card.englishTitle }}
            </p>
          </div>
          <button
            type="button"
            class="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-canvas)] font-mono text-sm text-[var(--ink-primary)] hover:border-[var(--accent-seal)] hover:text-[var(--accent-seal)]"
            aria-label="Close Chinese display card"
            @click="closeModal"
          >
            ×
          </button>
        </div>

        <div class="space-y-5 py-7 text-center">
          <p class="font-sans text-3xl leading-snug font-semibold tracking-tight text-[var(--ink-primary)] sm:text-5xl">
            {{ card.chineseMain }}
          </p>
          <p class="font-mono text-sm tracking-[0.06em] text-[var(--accent-pine)]">
            {{ card.pinyin }}
          </p>
          <div class="border-y border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-5 py-5 text-left">
            <p class="font-sans text-lg leading-relaxed font-medium text-[var(--ink-primary)] sm:text-xl">
              {{ card.chinesePhrase }}
            </p>
            <p class="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
              English meaning: {{ card.englishPhrase }}
            </p>
          </div>
          <p v-if="card.caution" class="text-left text-xs leading-relaxed text-[var(--accent-seal)]">
            <strong class="font-semibold">Station note:</strong> {{ card.caution }}
          </p>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-5">
          <div class="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              class="cursor-pointer border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-2 font-mono text-xs tracking-[0.1em] text-[var(--ink-primary)] uppercase hover:border-[var(--accent-pine)] hover:text-[var(--accent-pine)]"
              @click="copyChinese"
            >
              {{ copied ? 'Copied ✓' : 'Copy Text' }}
            </button>

            <button
              v-if="canSpeak"
              type="button"
              class="cursor-pointer border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-2 font-mono text-xs tracking-[0.1em] text-[var(--accent-pine)] uppercase hover:border-[var(--accent-pine)]"
              @click="speakChinese"
            >
              Play Mandarin Audio
            </button>
          </div>

          <button
            type="button"
            class="cursor-pointer border border-[var(--accent-seal)] bg-[var(--accent-seal)] px-4 py-2 font-mono text-xs tracking-[0.1em] text-[var(--bg-surface)] uppercase hover:bg-[var(--accent-seal-hover)]"
            @click="closeModal"
          >
            Done (Esc)
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>
