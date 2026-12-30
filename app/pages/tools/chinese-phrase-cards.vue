<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import type { ArticleSidebarMeta, ArticleTocItem } from '~/components/EditorialArticleShell.vue'
import { trackEditorialEvent } from '~/utils/analytics'
import { getExhibitTripStackItem } from '~/utils/content/exhibit-stack'
import type { BilingualCardItem } from '~/utils/content/taxi-cards'
import {
  CURATED_PHRASE_CARDS,
  PHRASE_CARD_CATEGORIES,
  PHRASE_CARDS_FAQS,
  buildCustomHotelCard,
  renderPhraseCardToPngDataUrl,
  type PhraseCardCategoryId,
} from '~/utils/exhibits/phrase-card-canvas'
import {
  buildBreadcrumbSchema,
  buildFaqPageSchema,
  buildWebPageSchema,
  normalizeCanonicalUrl,
} from '~/utils/seo'

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const siteName = config.public.siteName

const path = '/tools/chinese-phrase-cards/'
const title = 'Offline Chinese Phrase Cards & Hotel Address PNG Generator'
const description =
  'Create custom Chinese hotel driver cards or pick verified airport, rail, peanut allergy & celiac cards—export crisp 1080×1440 PNGs for offline use in China.'

usePageSeo({
  title,
  description,
  path,
  ogType: 'article',
  jsonLd: [
    buildWebPageSchema({
      siteUrl,
      siteName,
      path,
      title,
      description,
    }),
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: `${title} — ${siteName}`,
      url: normalizeCanonicalUrl(siteUrl, path),
      applicationCategory: 'TravelApplication',
      operatingSystem: 'Web',
      inLanguage: 'en',
      description,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    buildFaqPageSchema([...PHRASE_CARDS_FAQS]),
    buildBreadcrumbSchema(siteUrl, [
      { name: 'Home', path: '/' },
      { name: 'Travel Tools', path: '/exhibits/' },
      { name: 'Offline Chinese Phrase Cards', path },
    ]),
  ],
})

const tripStackItem = getExhibitTripStackItem(path)
const activeCategory = ref<PhraseCardCategoryId>('custom-hotel')
const hotelEnglishName = ref<string>('The Courtyard Hotel Dongcheng (Sample)')
const hotelChineseAddress = ref<string>('北京市东城区东四北大街128号（请替换为您的酒店中文地址）')
const hotelExtraNote = ref<string>('')

const activeModalCard = ref<BilingualCardItem | null>(null)
const copiedId = ref<string>('')
const exportedId = ref<string>('')
const canSpeak = ref<boolean>(false)

const customHotelCard = computed<BilingualCardItem>(() =>
  buildCustomHotelCard({
    hotelEnglishName: hotelEnglishName.value,
    hotelChineseAddress: hotelChineseAddress.value,
    extraNote: hotelExtraNote.value,
  }),
)

const filteredPresets = computed(() => {
  if (activeCategory.value === 'custom-hotel') {
    return CURATED_PHRASE_CARDS
  }
  return CURATED_PHRASE_CARDS.filter(card => card.category === activeCategory.value)
})

onMounted(() => {
  canSpeak.value = typeof window !== 'undefined' && 'speechSynthesis' in window
})

function downloadCardPng(card: BilingualCardItem) {
  const dataUrl = renderPhraseCardToPngDataUrl(card)
  if (!dataUrl || typeof document === 'undefined') {
    return
  }
  const link = document.createElement('a')
  link.href = dataUrl
  link.download = `chinawaybook-${card.id}.png`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)

  exportedId.value = card.id
  setTimeout(() => {
    if (exportedId.value === card.id) {
      exportedId.value = ''
    }
  }, 2400)

  trackEditorialEvent('phrase_card_png_exported', {
    card_id: card.id,
    card_badge: card.badge,
  })
}

async function copyCardChinese(card: BilingualCardItem) {
  if (typeof navigator === 'undefined' || !navigator.clipboard) return
  try {
    await navigator.clipboard.writeText(card.chinesePhrase)
    copiedId.value = card.id
    setTimeout(() => {
      if (copiedId.value === card.id) copiedId.value = ''
    }, 2000)
  }
  catch {
    // Ignore clipboard unavailability
  }
}

function speakCardChinese(text: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
  try {
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'zh-CN'
    utterance.rate = 0.88
    window.speechSynthesis.speak(utterance)
  }
  catch {
    // Ignore speech synthesis errors
  }
}

const tocItems: ArticleTocItem[] = [
  { id: 'card-builder', label: 'Custom Hotel Card & Presets' },
  { id: 'why-offline-png', label: 'Why Save Cards as Offline PNGs' },
  { id: 'card-reference-table', label: 'All Ready-Made Chinese Cards' },
  { id: 'phrase-cards-faq', label: 'Offline Cards FAQ' },
]

const sidebarMeta: ArticleSidebarMeta[] = [
  { label: 'EXPORT', value: '1080×1440 PNG' },
  { label: 'PRIVACY', value: '100% Local Browser' },
  { label: 'PRESETS', value: `${CURATED_PHRASE_CARDS.length} Verified Cards` },
  { label: 'OFFLINE', value: 'Zero Signal Needed' },
]

const relatedLinks = [
  {
    title: 'I’ve Just Landed — China Airport Arrival Hub',
    category: 'Arrival Survival',
    description: 'Fastest airport express trains, late-night taxi rules, passport Wi-Fi kiosks, and NIA 12367 help.',
    to: '/first-day/',
    meta: '6 Major Hubs',
  },
  {
    title: 'China Food, QR Menus & Severe Allergy Guide',
    category: 'Dining Safety',
    description: 'How WeChat table QR menus work, regional spice levels, and peanut/celiac cross-contact realities.',
    to: '/guides/china-food-dietary-qr-ordering/',
    meta: '5 Dietary Cards',
  },
  {
    title: 'Before You Fly — Interactive China Checklist',
    category: 'Pre-Flight Tool',
    description: 'Track all 10 pre-departure tasks including Alipay, eSIM, 3C power banks, and offline maps.',
    to: '/guides/china-travel-apps-checklist/',
    meta: '10-Step Progress',
  },
  {
    title: '240-Hour Transit & 30-Day Visa-Free Calculator',
    category: 'Entry Compliance',
    description: 'Confirm your entry pathway and exact next-day 00:00 CST stay cutoff before flying.',
    to: '/tools/240-hour-visa-free-checker/',
    meta: 'NIA Verified',
  },
]
</script>

<template>
  <article class="space-y-16">
    <!-- Header -->
    <header class="space-y-6 border-b border-[var(--border-hairline)] pb-10">
      <nav aria-label="Breadcrumb" class="editorial-eyebrow flex flex-wrap items-center gap-2 text-[var(--ink-secondary)]">
        <NuxtLink to="/" class="transition-colors hover:text-[var(--ink-primary)]">
          Home
        </NuxtLink>
        <span aria-hidden="true">/</span>
        <NuxtLink to="/exhibits/" class="transition-colors hover:text-[var(--ink-primary)]">
          Travel Tools
        </NuxtLink>
        <span aria-hidden="true">/</span>
        <span class="text-[var(--accent-seal)]">Offline Chinese Phrase Cards</span>
      </nav>

      <div class="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div class="max-w-3xl space-y-4">
          <p class="editorial-eyebrow inline-flex flex-wrap items-center gap-2 text-[var(--accent-seal)]">
            <span class="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent-seal)]" aria-hidden="true" />
            <span>OFFLINE TRAVEL TOOL · 100% LOCAL CANVAS PNG · ZERO UPLOAD</span>
          </p>

          <h1 class="font-serif text-3xl font-normal tracking-[-0.025em] text-[var(--ink-primary)] sm:text-5xl">
            Offline Chinese Phrase Cards &amp; Hotel Address PNG Generator
          </h1>

          <p class="editorial-prose text-[var(--ink-secondary)]">
            Type your hotel’s Chinese street address—or pick a verified airport, railway, severe allergy, or celiac
            card—and save a crisp 1080×1440 high-contrast PNG straight to your phone’s Photos for zero-signal taxi rides
            and restaurant kitchens.
          </p>
        </div>

        <div class="shrink-0 lg:pt-6">
          <TripStackButton :item="tripStackItem" />
        </div>
      </div>
    </header>

    <!-- Full-Width Interactive Card Builder & Preset Library -->
    <section id="card-builder" aria-labelledby="card-builder-heading" class="exhibition-card scroll-mt-8 overflow-hidden bg-[var(--bg-surface)]">
      <!-- Category Tabs -->
      <div class="border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] px-5 py-4 sm:px-7">
        <p class="editorial-eyebrow text-[var(--accent-pine)]">
          SELECT CARD TYPE · TAP SAVE PNG TO KEEP IN PHONE PHOTOS
        </p>
        <h2 id="card-builder-heading" class="mt-0.5 font-serif text-xl font-normal text-[var(--ink-primary)] sm:text-2xl">
          Build Your Custom Hotel Card or Export Ready-Made Cards
        </h2>

        <div class="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Phrase card categories">
          <button
            v-for="cat in PHRASE_CARD_CATEGORIES"
            :key="cat.id"
            type="button"
            role="tab"
            :aria-selected="activeCategory === cat.id"
            class="cursor-pointer border px-3.5 py-2 font-mono text-[11px] tracking-[0.08em] uppercase transition-colors"
            :class="
              activeCategory === cat.id
                ? 'border-[var(--accent-seal)] bg-[var(--accent-seal)] text-[var(--bg-surface)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--ink-primary)]'
            "
            @click="activeCategory = cat.id"
          >
            {{ cat.shortLabel }}
          </button>
        </div>
      </div>

      <!-- Custom Hotel Address Builder (Visible on Custom Hotel tab) -->
      <div
        v-if="activeCategory === 'custom-hotel'"
        class="grid gap-7 border-b border-[var(--border-hairline)] p-5 sm:p-7 lg:grid-cols-12"
      >
        <form class="space-y-4 lg:col-span-6" @submit.prevent>
          <p class="editorial-eyebrow text-[var(--accent-seal)]">
            CUSTOM HOTEL / DESTINATION DRIVER CARD
          </p>

          <div class="space-y-1.5">
            <label for="card-hotel-en" class="block text-xs font-semibold tracking-wide text-[var(--ink-primary)] uppercase">
              1. Hotel or Landmark Name (English — For Your Reference)
            </label>
            <input
              id="card-hotel-en"
              v-model="hotelEnglishName"
              type="text"
              maxlength="90"
              placeholder="e.g., Park Plaza Beijing Wangfujing"
              class="w-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] focus:border-[var(--accent-pine)] focus:outline-none"
            >
          </div>

          <div class="space-y-1.5">
            <label for="card-hotel-zh" class="block text-xs font-semibold tracking-wide text-[var(--ink-primary)] uppercase">
              2. Exact Chinese Hotel Name &amp; Street Address (Copy from Booking Email)
            </label>
            <textarea
              id="card-hotel-zh"
              v-model="hotelChineseAddress"
              rows="3"
              maxlength="160"
              placeholder="e.g., 北京市东城区金宝街97号 丽亭酒店"
              class="w-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] focus:border-[var(--accent-pine)] focus:outline-none"
            />
          </div>

          <div class="space-y-1.5">
            <label for="card-hotel-note" class="block text-xs font-semibold tracking-wide text-[var(--ink-primary)] uppercase">
              3. Optional Driver Note (e.g., Main Lobby / North Gate / Phone)
            </label>
            <input
              id="card-hotel-note"
              v-model="hotelExtraNote"
              type="text"
              maxlength="80"
              placeholder="e.g., 正门大堂下车 / Front lobby drop-off"
              class="w-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] focus:border-[var(--accent-pine)] focus:outline-none"
            >
          </div>

          <p class="border-l-2 border-l-[var(--accent-pine)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
            <strong class="text-[var(--ink-primary)]">100% Private &amp; Offline-Ready:</strong>
            Your hotel details never leave your browser. Click <strong>Save Offline PNG</strong> to generate a crisp
            1080×1440 photo you can pin to your phone’s Favorites album before boarding.
          </p>
        </form>

        <!-- Live High-Contrast Archival Card Preview -->
        <div class="flex flex-col justify-between gap-4 border border-[var(--ink-primary)] bg-[var(--bg-canvas)] p-5 lg:col-span-6">
          <div class="space-y-3">
            <div class="flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-2.5">
              <span class="editorial-eyebrow text-[var(--accent-seal)]">
                LIVE PREVIEW · {{ customHotelCard.badge }}
              </span>
              <span class="font-mono text-[10px] tracking-[0.12em] text-[var(--accent-pine)] uppercase">
                1080 × 1440 PNG
              </span>
            </div>

            <p class="text-xs font-semibold text-[var(--ink-secondary)]">
              {{ customHotelCard.englishTitle }}
            </p>

            <div class="space-y-2 border-y border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-4">
              <p class="font-sans text-xl leading-snug font-semibold text-[var(--ink-primary)] sm:text-2xl">
                {{ customHotelCard.chineseMain }}
              </p>
              <p class="font-mono text-[11px] text-[var(--accent-pine)]">
                {{ customHotelCard.pinyin }}
              </p>
              <p class="border-t border-[var(--border-hairline)] pt-2 text-xs leading-relaxed text-[var(--ink-primary)]">
                {{ customHotelCard.chinesePhrase }}
              </p>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              class="cursor-pointer border border-[var(--accent-seal)] bg-[var(--accent-seal)] px-4 py-2 font-mono text-xs tracking-[0.1em] text-[var(--bg-surface)] uppercase transition-colors hover:bg-[var(--accent-seal-hover)]"
              @click="downloadCardPng(customHotelCard)"
            >
              {{ exportedId === customHotelCard.id ? 'Saved PNG ✓' : 'Save Offline PNG ↓' }}
            </button>
            <button
              type="button"
              class="cursor-pointer border border-[var(--ink-primary)] bg-[var(--ink-primary)] px-3.5 py-2 font-mono text-xs tracking-[0.1em] text-[var(--bg-surface)] uppercase transition-colors hover:border-[var(--accent-pine)] hover:bg-[var(--accent-pine)]"
              @click="activeModalCard = customHotelCard"
            >
              Show Full Screen →
            </button>
            <button
              type="button"
              class="cursor-pointer border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 font-mono text-xs tracking-[0.1em] text-[var(--ink-primary)] uppercase hover:border-[var(--accent-pine)]"
              @click="copyCardChinese(customHotelCard)"
            >
              {{ copiedId === customHotelCard.id ? 'Copied ✓' : 'Copy' }}
            </button>
          </div>
        </div>
      </div>

      <!-- Ready-Made Verified Cards Grid -->
      <div class="space-y-4 p-5 sm:p-7">
        <div class="flex flex-wrap items-baseline justify-between gap-2">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            {{ activeCategory === 'custom-hotel' ? `ALL ${filteredPresets.length} READY-MADE FIELD CARDS` : `${filteredPresets.length} CARDS IN THIS CATEGORY` }}
          </p>
          <p class="font-mono text-[10px] tracking-[0.1em] text-[var(--ink-secondary)] uppercase">
            TAP SAVE PNG OR FULL SCREEN · ZERO SIGNAL REQUIRED ONCE SAVED
          </p>
        </div>

        <div class="grid gap-4 md:grid-cols-2">
          <article
            v-for="card in filteredPresets"
            :key="card.id"
            class="flex flex-col justify-between gap-4 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5"
          >
            <div class="space-y-2.5">
              <div class="flex items-center justify-between gap-2">
                <span class="editorial-eyebrow border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5 text-[var(--accent-pine)]">
                  {{ card.badge }}
                </span>
                <span class="font-mono text-[10px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
                  PNG + AUDIO
                </span>
              </div>

              <h3 class="font-serif text-lg font-normal text-[var(--ink-primary)]">
                {{ card.englishTitle }}
              </h3>

              <div class="space-y-1.5 border-y border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-3">
                <p class="font-sans text-lg font-semibold text-[var(--ink-primary)]">
                  {{ card.chineseMain }}
                </p>
                <p class="font-mono text-[11px] text-[var(--ink-secondary)]">
                  {{ card.pinyin }}
                </p>
                <p class="border-t border-[var(--border-hairline)] pt-2 text-xs leading-relaxed text-[var(--ink-primary)]">
                  {{ card.chinesePhrase }}
                </p>
              </div>

              <p v-if="card.caution" class="text-xs leading-relaxed text-[var(--accent-seal)]">
                <strong class="font-semibold">Note:</strong> {{ card.caution }}
              </p>
            </div>

            <div class="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                class="cursor-pointer border border-[var(--accent-seal)] bg-[var(--accent-seal)] px-3 py-1.5 font-mono text-[11px] tracking-[0.08em] text-[var(--bg-surface)] uppercase transition-colors hover:bg-[var(--accent-seal-hover)]"
                @click="downloadCardPng(card)"
              >
                {{ exportedId === card.id ? 'Saved PNG ✓' : 'Save PNG ↓' }}
              </button>
              <button
                type="button"
                class="cursor-pointer border border-[var(--ink-primary)] bg-[var(--ink-primary)] px-3 py-1.5 font-mono text-[11px] tracking-[0.08em] text-[var(--bg-surface)] uppercase transition-colors hover:border-[var(--accent-pine)] hover:bg-[var(--accent-pine)]"
                @click="activeModalCard = card"
              >
                Full Screen →
              </button>
              <button
                type="button"
                class="cursor-pointer border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-mono text-[11px] tracking-[0.08em] text-[var(--ink-primary)] uppercase hover:border-[var(--accent-pine)]"
                @click="copyCardChinese(card)"
              >
                {{ copiedId === card.id ? 'Copied ✓' : 'Copy' }}
              </button>
              <button
                v-if="canSpeak"
                type="button"
                class="cursor-pointer border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-mono text-[11px] tracking-[0.08em] text-[var(--accent-pine)] uppercase hover:border-[var(--accent-pine)]"
                @click="speakCardChinese(card.chinesePhrase)"
              >
                Audio
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- 720px Static Editorial Context (400+ Words SSR) + 300px Sidebar -->
    <EditorialArticleShell :toc="tocItems" :meta-items="sidebarMeta">
      <section id="why-offline-png" aria-labelledby="why-offline-heading" class="scroll-mt-8 space-y-4">
        <p class="editorial-eyebrow text-[var(--accent-pine)]">
          01 · FIELD COMMUNICATION GUIDE
        </p>
        <h2 id="why-offline-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
          Why Offline Chinese Cards Outperform Live Translation Apps in Key Moments
        </h2>
        <div class="editorial-prose space-y-4 text-[var(--ink-primary)]">
          <p>
            Voice translation apps work well in quiet hotel lobbies, but they frequently stall in the exact moments
            independent travelers need clear communication most: underground airport taxi queues, crowded high-speed
            railway security concourses, noisy noodle shops, and fast-moving restaurant kitchens. A static, oversized
            Chinese card saved in your phone’s Photos album opens in one tap with zero mobile signal, zero battery
            drain, and zero voice-recognition errors.
          </p>
          <p>
            Taxi drivers in Beijing, Xi’an, Chengdu, and Guilin almost never recognize romanized English hotel names or
            Pinyin street spellings. Even when a hotel has an international chain name, drivers search their GPS by the
            Chinese character street address and intersection. Pasting your booking confirmation’s exact Chinese street
            address into the custom builder above before you board your outbound flight eliminates the most common
            arrival-night headache in China.
          </p>
          <p>
            For severe food allergies (such as peanuts, peanut oil, and tree nuts) or autoimmune conditions like celiac
            disease, relying on casual verbal translation carries serious risk. Our dietary cards explicitly separate
            peanut/nut anaphylaxis, celiac strict gluten-free requirements, and wheat allergy, instructing kitchen staff
            to verify ingredients, cooking oils, and separately cleaned woks, fryers, noodle water, and utensils—and to
            tell you plainly if they cannot confirm safety so you can decline immediately.
          </p>
        </div>
      </section>

      <!-- Full SSR Summary Table of Curated Cards -->
      <section id="card-reference-table" aria-labelledby="card-ref-heading" class="scroll-mt-8 space-y-4 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-1.5">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            02 · QUICK REFERENCE INDEX
          </p>
          <h2 id="card-ref-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            All Ready-Made Chinese Phrase Cards on This Page
          </h2>
        </div>

        <div class="exhibition-card overflow-x-auto">
          <table class="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead>
              <tr class="border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] font-mono text-[11px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
                <th scope="col" class="px-4 py-3 font-medium">Scenario</th>
                <th scope="col" class="px-4 py-3 font-medium">Chinese Headline</th>
                <th scope="col" class="px-4 py-3 font-medium">Category</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--border-hairline)]">
              <tr v-for="card in CURATED_PHRASE_CARDS" :key="`tbl-${card.id}`" class="bg-[var(--bg-surface)]">
                <th scope="row" class="px-4 py-3 text-xs font-semibold text-[var(--ink-primary)]">
                  {{ card.englishTitle }}
                </th>
                <td class="px-4 py-3 text-xs text-[var(--ink-primary)]">
                  {{ card.chineseMain }}
                </td>
                <td class="px-4 py-3 font-mono text-[11px] text-[var(--accent-pine)] uppercase">
                  {{ card.badge }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- Verification Disclaimer -->
      <aside
        role="note"
        aria-label="Dietary and emergency safety verification disclaimer"
        class="exhibition-card border-l-2 border-l-[var(--accent-seal)] bg-[var(--bg-surface)] p-6"
      >
        <p class="editorial-eyebrow text-[var(--accent-seal)]">
          SAFETY &amp; KITCHEN VERIFICATION NOTICE
        </p>
        <p class="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
          Bilingual cards are communication aids and cannot guarantee allergen-free or gluten-free preparation in any
          kitchen. Travelers with severe food allergies (peanuts, tree nuts, shellfish) or celiac disease (an autoimmune
          reaction to gluten) must confirm ingredients and separately cleaned cookware directly with restaurant staff,
          decline unconfirmed dishes, and carry prescribed emergency medication.
        </p>
      </aside>

      <!-- Native <details> FAQ -->
      <section id="phrase-cards-faq" aria-labelledby="phrase-cards-faq-heading" class="scroll-mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-12">
        <div class="space-y-1.5">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            03 · FREQUENTLY ASKED QUESTIONS
          </p>
          <h2 id="phrase-cards-faq-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            Offline Chinese Cards FAQ
          </h2>
        </div>

        <div class="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          <details
            v-for="(item, index) in PHRASE_CARDS_FAQS"
            :key="item.question"
            class="group bg-[var(--bg-surface)] px-5 py-5"
            :open="index === 0"
          >
            <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-lg font-normal text-[var(--ink-primary)]">
              <span>{{ item.question }}</span>
              <span class="shrink-0 font-mono text-sm text-[var(--accent-pine)] transition-transform duration-200 group-open:rotate-45" aria-hidden="true">
                +
              </span>
            </summary>
            <p class="mt-3 border-t border-[var(--border-hairline)] pt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {{ item.answer }}
            </p>
          </details>
        </div>
      </section>
    </EditorialArticleShell>

    <RelatedLinksGrid
      :links="relatedLinks"
      heading="Pair Your Offline Cards with Arrival & Dining Guides"
      eyebrow="CONNECTED TOOLS"
    />

    <BilingualCardModal :card="activeModalCard" @close="activeModalCard = null" />
  </article>
</template>
