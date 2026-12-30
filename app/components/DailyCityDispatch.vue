<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import {
  getAllDailyCities,
  getDailyDispatchDateLabel,
  getDailyFeaturedCityIndex,
  toDailyCityBilingualCard,
  UNDERRATED_CITIES_PATH,
} from '~/utils/content/daily-cities'
import type { BilingualCardItem } from '~/utils/content/taxi-cards'

withDefaults(
  defineProps<{
    showDirectoryLink?: boolean
  }>(),
  {
    showDirectoryLink: true,
  },
)

const cities = getAllDailyCities()
const currentIndex = ref(0)
const todayIndex = ref<number | null>(null)
const dateLabel = ref('DAILY EDITION')
const activeModalCard = ref<BilingualCardItem | null>(null)

const currentCity = computed(() => cities[currentIndex.value] || cities[0]!)
const isTodayEdition = computed(() => todayIndex.value !== null && currentIndex.value === todayIndex.value)

function showPrev() {
  currentIndex.value = (currentIndex.value - 1 + cities.length) % cities.length
}

function showNext() {
  currentIndex.value = (currentIndex.value + 1) % cities.length
}

function shuffleCity() {
  if (cities.length <= 1) {
    return
  }
  let nextIdx = currentIndex.value
  while (nextIdx === currentIndex.value) {
    nextIdx = Math.floor(Math.random() * cities.length)
  }
  currentIndex.value = nextIdx
}

function resetToToday() {
  if (todayIndex.value !== null) {
    currentIndex.value = todayIndex.value
  }
}

function openStationCard() {
  activeModalCard.value = toDailyCityBilingualCard(currentCity.value)
}

onMounted(() => {
  const now = new Date()
  const idx = getDailyFeaturedCityIndex(now, cities.length)
  todayIndex.value = idx
  currentIndex.value = idx
  dateLabel.value = getDailyDispatchDateLabel(now)
})
</script>

<template>
  <section
    aria-label="Daily China City Dispatch"
    class="border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
  >
    <!-- Archival Dispatch Header Bar -->
    <div class="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] px-5 py-3.5 sm:px-7">
      <div class="flex flex-wrap items-center gap-x-3 gap-y-1">
        <p class="editorial-eyebrow text-[var(--accent-seal)]">
          DAILY CITY DISPATCH · {{ dateLabel }}
        </p>
        <span class="font-mono text-[11px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
          ENTRY {{ currentCity.index }} / {{ String(cities.length).padStart(2, '0') }}
        </span>
        <span
          v-if="isTodayEdition"
          class="border border-[var(--accent-pine)] bg-[var(--accent-pine-soft)] px-2 py-0.5 font-mono text-[10px] tracking-[0.12em] text-[var(--accent-pine)] uppercase"
        >
          Today’s Pick
        </span>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <button
          v-if="todayIndex !== null && !isTodayEdition"
          type="button"
          class="cursor-pointer border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[11px] tracking-[0.1em] text-[var(--accent-pine)] uppercase transition-colors hover:border-[var(--accent-pine)]"
          @click="resetToToday"
        >
          Today
        </button>
        <button
          type="button"
          aria-label="Previous Chinese city"
          class="cursor-pointer border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-[11px] tracking-[0.1em] text-[var(--ink-primary)] uppercase transition-colors hover:border-[var(--accent-seal)] hover:text-[var(--accent-seal)]"
          @click="showPrev"
        >
          ← Prev
        </button>
        <button
          type="button"
          aria-label="Next Chinese city"
          class="cursor-pointer border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-[11px] tracking-[0.1em] text-[var(--ink-primary)] uppercase transition-colors hover:border-[var(--accent-seal)] hover:text-[var(--accent-seal)]"
          @click="showNext"
        >
          Next →
        </button>
        <button
          type="button"
          class="cursor-pointer border border-[var(--ink-primary)] bg-[var(--ink-primary)] px-3 py-1 font-mono text-[11px] tracking-[0.1em] text-[var(--bg-surface)] uppercase transition-colors hover:border-[var(--accent-seal)] hover:bg-[var(--accent-seal)]"
          @click="shuffleCity"
        >
          Shuffle City
        </button>
      </div>
    </div>

    <!-- Asymmetric 7/5 Archival Field Postcard Body -->
    <div class="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-start">
      <!-- 7-Col Documentary Photograph + Narrative & Primary Field Actions -->
      <div class="space-y-5 lg:col-span-7">
        <EditorialPhotoFigure
          :media="{
            src: currentCity.photo.src,
            width: currentCity.photo.width,
            height: currentCity.photo.height,
            alt: currentCity.photo.alt,
            caption: currentCity.photo.caption,
            badge: `CITY ${currentCity.index} · ${currentCity.province}`,
            credit: currentCity.photo.credit,
            license: currentCity.photo.license,
            sourceUrl: currentCity.photo.sourceUrl,
          }"
        />

        <div class="space-y-2.5">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            {{ currentCity.region.toUpperCase() }} · {{ currentCity.province.toUpperCase() }} · {{ currentCity.coordinates }}
          </p>

          <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h3 class="font-serif text-3xl font-normal tracking-[-0.02em] text-[var(--ink-primary)] sm:text-4xl">
              <NuxtLink :to="`/cities/${currentCity.id}/`" class="transition-colors hover:text-[var(--accent-seal)]">
                {{ currentCity.name }}
              </NuxtLink>
            </h3>
            <span class="font-sans text-xl font-normal text-[var(--ink-secondary)]">
              {{ currentCity.chineseName }}
            </span>
          </div>

          <p class="font-serif text-lg italic leading-snug text-[var(--ink-primary)]">
            {{ currentCity.tagline }}
          </p>
        </div>

        <p class="text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
          {{ currentCity.summary }}
        </p>

        <div class="flex flex-wrap items-center gap-3 pt-2">
          <NuxtLink
            :to="`/cities/${currentCity.id}/`"
            class="inline-flex items-center border border-[var(--accent-seal)] bg-[var(--accent-seal)] px-4 py-2 font-mono text-[11px] tracking-[0.11em] text-[var(--bg-surface)] uppercase transition-colors hover:bg-[var(--accent-seal-hover)]"
          >
            Read {{ currentCity.name }} Guide →
          </NuxtLink>

          <button
            type="button"
            class="cursor-pointer border border-[var(--ink-primary)] bg-[var(--ink-primary)] px-4 py-2 font-mono text-[11px] tracking-[0.11em] text-[var(--bg-surface)] uppercase transition-colors hover:border-[var(--accent-pine)] hover:bg-[var(--accent-pine)]"
            @click="openStationCard"
          >
            Station Card →
          </button>

          <NuxtLink
            v-if="showDirectoryLink"
            :to="UNDERRATED_CITIES_PATH"
            class="editorial-link ml-auto text-xs font-semibold text-[var(--accent-pine)]"
          >
            Explore All 20 Cities →
          </NuxtLink>
        </div>
      </div>

      <!-- 5-Col Practical Field Spec Ledger -->
      <dl class="divide-y divide-[var(--border-hairline)] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm lg:col-span-5">
        <div class="space-y-1 px-4 py-3.5">
          <dt class="editorial-eyebrow text-[var(--ink-secondary)]">
            240-HOUR TRANSIT STATUS
          </dt>
          <dd class="space-y-1">
            <span
              class="inline-block border px-2 py-0.5 font-mono text-[10px] tracking-[0.11em] uppercase"
              :class="
                currentCity.visa240h === 'permitted'
                  ? 'border-[var(--accent-pine)] bg-[var(--accent-pine-soft)] text-[var(--accent-pine)]'
                  : 'border-[var(--accent-seal)] bg-[var(--accent-seal-soft)] text-[var(--accent-seal)]'
              "
            >
              {{ currentCity.visa240h === 'permitted' ? '240h Transit Permitted' : '30-Day / L-Visa Required' }}
            </span>
            <p class="text-xs leading-relaxed text-[var(--ink-secondary)]">
              {{ currentCity.visaNote }}
            </p>
          </dd>
        </div>

        <div class="grid grid-cols-2 divide-x divide-[var(--border-hairline)]">
          <div class="space-y-1 px-4 py-3">
            <dt class="editorial-eyebrow text-[var(--ink-secondary)]">
              FROM HUB
            </dt>
            <dd class="font-semibold text-[var(--ink-primary)]">
              {{ currentCity.hsrTime }}
            </dd>
            <dd class="text-xs text-[var(--ink-secondary)]">
              via {{ currentCity.nearestHub }}
            </dd>
          </div>

          <div class="space-y-1 px-4 py-3">
            <dt class="editorial-eyebrow text-[var(--ink-secondary)]">
              IDEAL STAY
            </dt>
            <dd class="font-semibold text-[var(--accent-pine)]">
              {{ currentCity.idealNights }}
            </dd>
            <dd class="text-xs text-[var(--ink-secondary)]">
              Best: {{ currentCity.bestMonths }}
            </dd>
          </div>
        </div>

        <div class="space-y-1 px-4 py-3">
          <dt class="editorial-eyebrow text-[var(--ink-secondary)]">
            RAIL STATION
          </dt>
          <dd class="font-medium text-[var(--ink-primary)]">
            {{ currentCity.hsrStationEn }} · <span class="font-semibold">{{ currentCity.hsrStationZh }}</span>
          </dd>
          <dd class="font-mono text-[11px] text-[var(--ink-secondary)]">
            {{ currentCity.hsrStationPinyin }}
          </dd>
        </div>

        <div class="space-y-1 px-4 py-3">
          <dt class="editorial-eyebrow text-[var(--ink-secondary)]">
            SIGNATURE SITE
          </dt>
          <dd class="text-xs leading-relaxed font-medium text-[var(--ink-primary)]">
            {{ currentCity.signatureSite }}
          </dd>
        </div>

        <div class="space-y-1 px-4 py-3">
          <dt class="editorial-eyebrow text-[var(--ink-secondary)]">
            REGIONAL TABLE
          </dt>
          <dd class="text-xs leading-relaxed text-[var(--ink-secondary)]">
            {{ currentCity.localDish }}
          </dd>
        </div>
      </dl>
    </div>

    <BilingualCardModal
      :card="activeModalCard"
      @close="activeModalCard = null"
    />
  </section>
</template>
