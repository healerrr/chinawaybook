<script setup lang="ts">
import { computed, ref } from 'vue'
import { trackEditorialEvent } from '~/utils/analytics'
import {
  calculate12306ReleaseDate,
  OFFICIAL_12306_EN_URL,
  OFFICIAL_12306_HELP_URL,
  STATION_RELEASE_HINTS,
} from '~/utils/rail-release'

const travelDate = ref<string>('2027-04-15')
const stationId = ref<string>('beijing-west')

const result = computed(() => calculate12306ReleaseDate(travelDate.value, stationId.value))

function onSelectionChange() {
  if (result.value) {
    trackEditorialEvent('rail_release_calculated', {
      station_id: stationId.value,
      sale_date: result.value.saleDateIso,
    })
  }
}
</script>

<template>
  <section
    id="rail-release-calculator"
    aria-labelledby="rail-release-calc-heading"
    class="exhibition-card scroll-mt-8 border-t-2 border-t-[var(--accent-seal)] bg-[var(--bg-surface)] p-5 sm:p-7"
  >
    <div class="space-y-2 border-b border-[var(--border-hairline)] pb-5">
      <p class="editorial-eyebrow text-[var(--accent-seal)]">
        INTERACTIVE TOOL · CHINA RAILWAY 12306 RELEASE CALCULATOR
      </p>
      <h2 id="rail-release-calc-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
        When Do My China Train Tickets Go on Sale?
      </h2>
      <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
        China Railway 12306 uses a <strong>15-day advance window including your travel date</strong>—so tickets
        generally go on sale <strong>14 days before departure</strong>, with staggered release hours by departure station.
      </p>
    </div>

    <div class="mt-5 grid gap-6 lg:grid-cols-12 lg:items-start">
      <form class="space-y-4 lg:col-span-5" @submit.prevent>
        <div class="space-y-1.5">
          <label for="rail-travel-date" class="block font-mono text-[11px] font-medium tracking-[0.12em] text-[var(--ink-primary)] uppercase">
            1. Planned Travel Date (China Time, UTC+8)
          </label>
          <input
            id="rail-travel-date"
            v-model="travelDate"
            type="date"
            min="2026-01-01"
            max="2035-12-31"
            class="w-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] focus:border-[var(--accent-pine)] focus:outline-none"
            @change="onSelectionChange"
          >
        </div>

        <div class="space-y-1.5">
          <label for="rail-departure-station" class="block font-mono text-[11px] font-medium tracking-[0.12em] text-[var(--ink-primary)] uppercase">
            2. Departure Station
          </label>
          <select
            id="rail-departure-station"
            v-model="stationId"
            class="w-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] focus:border-[var(--accent-pine)] focus:outline-none"
            @change="onSelectionChange"
          >
            <option v-for="st in STATION_RELEASE_HINTS" :key="st.id" :value="st.id">
              {{ st.stationEn }} ({{ st.stationZh }})
            </option>
          </select>
        </div>
      </form>

      <div
        v-if="result"
        class="space-y-4 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5 lg:col-span-7"
        aria-live="polite"
      >
        <div class="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
          <span class="editorial-eyebrow text-[var(--accent-pine)]">
            ESTIMATED ON-SALE DATE (14 DAYS BEFORE TRAVEL)
          </span>
          <span class="font-mono text-[11px] text-[var(--ink-secondary)]">
            {{ result.station.stationZh }}
          </span>
        </div>

        <div class="grid gap-4 sm:grid-cols-2">
          <div>
            <p class="font-mono text-[10px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
              TICKETS GENERALLY OPEN ON
            </p>
            <p class="mt-1 font-serif text-2xl font-normal text-[var(--accent-seal)]">
              {{ result.saleDateHuman }}
            </p>
            <p class="mt-0.5 font-mono text-xs text-[var(--ink-primary)]">
              Typical station window: {{ result.station.typicalWindowUtc8 }}
            </p>
          </div>

          <div class="border-t border-[var(--border-hairline)] pt-3 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-4">
            <p class="font-mono text-[10px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
              FOR TRAIN DEPARTING
            </p>
            <p class="mt-1 font-serif text-xl font-normal text-[var(--ink-primary)]">
              {{ result.travelDateHuman }}
            </p>
            <p class="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
              {{ result.station.note }}
            </p>
          </div>
        </div>

        <p class="border-t border-[var(--border-hairline)] pt-3 text-xs leading-relaxed text-[var(--ink-secondary)]">
          Release hours vary by departure station and may change during timetable updates or public holidays. Always
          confirm the exact on-sale time on official
          <a
            :href="OFFICIAL_12306_EN_URL"
            target="_blank"
            rel="noopener noreferrer"
            class="editorial-link font-semibold text-[var(--accent-pine)]"
          >
            Railway 12306 (English) ↗
          </a>
          or check
          <a
            :href="OFFICIAL_12306_HELP_URL"
            target="_blank"
            rel="noopener noreferrer"
            class="editorial-link text-[var(--ink-primary)]"
          >
            12306 advance-sale rules ↗
          </a>.
        </p>
      </div>
    </div>
  </section>
</template>
