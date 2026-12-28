<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import {
  CHINA_CLIMATE_MONTHS,
  CLIMATE_REGION_META,
  CLIMATE_REGION_ORDER,
  getClimateMonth,
  getRainBarHeight,
  getTempPolylinePoints,
  type ClimateRegionId,
} from '~/utils/exhibits/china-climate-calendar'

type ChartLayer = 'temperature' | 'rainfall'

const activeMonthIdx = ref<number>(9) // Default: October (Prime post-Golden-Week window)
const layer = ref<ChartLayer>('temperature')
const focusRegion = ref<ClimateRegionId>('guilin')
const audioEnabled = ref<boolean>(false)

let audioCtx: AudioContext | null = null

const activeMonth = computed(() => getClimateMonth(activeMonthIdx.value))

const tempPolylines = computed(() =>
  CLIMATE_REGION_ORDER.map(id => ({
    id,
    meta: CLIMATE_REGION_META[id],
    points: getTempPolylinePoints(id, 286, 190, -5, 38),
  })),
)

const rainBars = computed(() =>
  CHINA_CLIMATE_MONTHS.map(m => ({
    monthIndex: m.monthIndex,
    svgX: m.svgX,
    rainMm: m.cities[focusRegion.value].rainMm,
    height: getRainBarHeight(m.cities[focusRegion.value].rainMm, 185, 380),
  })),
)

function playTone(idx: number): void {
  if (!audioEnabled.value || typeof window === 'undefined') return
  const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!Ctor) return
  try {
    if (!audioCtx) audioCtx = new Ctor()
    if (audioCtx.state === 'suspended') void audioCtx.resume()
    const now = audioCtx.currentTime
    const osc = audioCtx.createOscillator()
    const gain = audioCtx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(340 + idx * 24, now)
    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.exponentialRampToValueAtTime(0.028, now + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28)
    osc.connect(gain)
    gain.connect(audioCtx.destination)
    osc.start(now)
    osc.stop(now + 0.3)
  } catch {
    // Graceful no-op
  }
}

function selectMonth(idx: number): void {
  activeMonthIdx.value = idx
  playTone(idx)
}

function stepMonth(delta: -1 | 1): void {
  const next = (activeMonthIdx.value + delta + 12) % 12
  selectMonth(next)
}

function toggleAudio(): void {
  audioEnabled.value = !audioEnabled.value
  if (audioEnabled.value) playTone(activeMonthIdx.value)
}

function handleKeydown(event: KeyboardEvent): void {
  if (event.key === 'ArrowLeft') {
    event.preventDefault()
    stepMonth(-1)
  } else if (event.key === 'ArrowRight') {
    event.preventDefault()
    stepMonth(1)
  }
}

onBeforeUnmount(() => {
  if (audioCtx) {
    void audioCtx.close()
    audioCtx = null
  }
})
</script>

<template>
  <section
    aria-labelledby="climate-exhibit-heading"
    class="border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
    @keydown="handleKeydown"
  >
    <!-- Header Bar -->
    <div class="flex flex-col gap-4 border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
      <div class="space-y-1">
        <p class="editorial-eyebrow text-[var(--accent-seal)]">
          EXHIBIT 04 · 12-MONTH REGIONAL CLIMATE &amp; HOLIDAY CROWD PLANNER
        </p>
        <h2 id="climate-exhibit-heading" class="font-serif text-xl font-normal text-[var(--ink-primary)] sm:text-2xl">
          Five-City Weather, Monsoon &amp; Golden Week Matrix
        </h2>
      </div>

      <div class="flex shrink-0 flex-wrap items-center gap-2" role="toolbar" aria-label="Climate diagram layer">
        <button
          type="button"
          class="cursor-pointer border px-3 py-1.5 font-mono text-[11px] font-medium tracking-[0.12em] uppercase transition-colors"
          :class="
            layer === 'temperature'
              ? 'border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--bg-surface)]'
              : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
          "
          :aria-pressed="layer === 'temperature'"
          @click="layer = 'temperature'"
        >
          Temperature (°C)
        </button>

        <button
          type="button"
          class="cursor-pointer border px-3 py-1.5 font-mono text-[11px] font-medium tracking-[0.12em] uppercase transition-colors"
          :class="
            layer === 'rainfall'
              ? 'border-[var(--accent-seal)] bg-[var(--accent-seal)] text-[var(--bg-surface)]'
              : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
          "
          :aria-pressed="layer === 'rainfall'"
          @click="layer = 'rainfall'"
        >
          Rainfall &amp; Crowds
        </button>

        <button
          type="button"
          class="cursor-pointer border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-[11px] font-medium tracking-[0.12em] text-[var(--ink-secondary)] uppercase transition-colors hover:border-[var(--accent-pine)] hover:text-[var(--accent-pine)]"
          :aria-pressed="audioEnabled"
          @click="toggleAudio"
        >
          Chime · {{ audioEnabled ? 'On' : 'Off' }}
        </button>
      </div>
    </div>

    <!-- Live Readout Bar -->
    <div class="grid grid-cols-2 divide-x divide-y divide-[var(--border-hairline)] border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] sm:grid-cols-4 sm:divide-y-0">
      <div class="px-4 py-3 sm:px-5">
        <p class="editorial-eyebrow text-[var(--ink-secondary)]">SELECTED MONTH</p>
        <p class="mt-0.5 font-mono text-sm font-medium text-[var(--ink-primary)]">
          {{ activeMonth.fullName.toUpperCase() }}
        </p>
      </div>
      <div class="px-4 py-3 sm:px-5">
        <p class="editorial-eyebrow text-[var(--ink-secondary)]">CORRIDOR INDEX</p>
        <p class="mt-0.5 font-mono text-sm font-medium text-[var(--accent-pine)]">
          {{ activeMonth.suitabilityScore }} / 100 · {{ activeMonth.verdict.toUpperCase() }}
        </p>
      </div>
      <div class="px-4 py-3 sm:px-5">
        <p class="editorial-eyebrow text-[var(--ink-secondary)]">CROWD PRESSURE</p>
        <p
          class="mt-0.5 font-mono text-sm font-medium"
          :class="activeMonth.crowdLevel === 'Extreme Peak' ? 'text-[var(--accent-seal)]' : 'text-[var(--ink-primary)]'"
        >
          {{ activeMonth.crowdLevel.toUpperCase() }}
        </p>
      </div>
      <div class="px-4 py-3 sm:px-5">
        <p class="editorial-eyebrow text-[var(--ink-secondary)]">HOLIDAY NOTICE</p>
        <p class="mt-0.5 font-mono text-xs font-medium" :class="activeMonth.holidayAlert ? 'text-[var(--accent-seal)]' : 'text-[var(--accent-pine)]'">
          {{ activeMonth.holidayAlert ? 'SURGE WINDOW' : 'NO MAJOR SURGE' }}
        </p>
      </div>
    </div>

    <!-- Region Selector Pill Strip (for Rainfall Bar Focus) -->
    <div
      v-if="layer === 'rainfall'"
      class="flex flex-wrap items-center gap-2 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-2.5 sm:px-6"
    >
      <span class="editorial-eyebrow mr-2 text-[var(--ink-secondary)]">RAINFALL CITY:</span>
      <button
        v-for="id in CLIMATE_REGION_ORDER"
        :key="`rain-sel-${id}`"
        type="button"
        class="cursor-pointer border px-2.5 py-1 font-mono text-[11px] uppercase transition-colors"
        :class="
          focusRegion === id
            ? 'border-[var(--accent-pine)] bg-[var(--accent-pine)] text-[var(--bg-surface)]'
            : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
        "
        @click="focusRegion = id"
      >
        {{ CLIMATE_REGION_META[id].label }}
      </button>
    </div>

    <!-- Pure Vector SVG 12-Month Chart -->
    <div class="overflow-x-auto bg-[var(--bg-surface)] px-3 py-5 sm:px-6 sm:py-6">
      <svg
        viewBox="0 0 960 340"
        class="h-auto w-full min-w-[680px]"
        role="img"
        aria-label="Interactive 12-month climate, rainfall, and public holiday crowd chart across Beijing, Xi'an, Zhangjiajie, Guilin, and Shanghai"
      >
        <text x="58" y="24" fill="#575B5A" font-family="IBM Plex Mono, monospace" font-size="10" letter-spacing="1.4">
          {{
            layer === 'temperature'
              ? 'AVERAGE DAYTIME HIGH TEMPERATURES (°C) · SHADED BANDS = MAJOR CHINESE PUBLIC HOLIDAYS'
              : `MONTHLY RAINFALL (MM) IN ${CLIMATE_REGION_META[focusRegion].label.toUpperCase()} · SHADED BANDS = HOLIDAY SURGES`
          }}
        </text>

        <!-- Shaded National Holiday Surge Columns (Feb CNY, May 1–5, Oct 1–7) -->
        <g pointer-events="none">
          <rect x="134" y="48" width="60" height="238" fill="#9E2F26" fill-opacity="0.08" />
          <text x="164" y="64" text-anchor="middle" fill="#9E2F26" font-family="IBM Plex Mono, monospace" font-size="8.5">CNY PEAK</text>

          <rect x="356" y="48" width="60" height="238" fill="#9E2F26" fill-opacity="0.08" />
          <text x="386" y="64" text-anchor="middle" fill="#9E2F26" font-family="IBM Plex Mono, monospace" font-size="8.5">MAY 1–5</text>

          <rect x="726" y="48" width="60" height="238" fill="#9E2F26" fill-opacity="0.11" />
          <text x="756" y="64" text-anchor="middle" fill="#9E2F26" font-family="IBM Plex Mono, monospace" font-size="8.5">OCT 1–7</text>
        </g>

        <!-- Horizontal Reference Rules -->
        <g stroke="#DDD7CA" stroke-width="0.75" stroke-dasharray="2 4">
          <line x1="60" y1="96" x2="930" y2="96" />
          <line x1="60" y1="159" x2="930" y2="159" />
          <line x1="60" y1="222" x2="930" y2="222" />
        </g>
        <g fill="#575B5A" font-family="IBM Plex Mono, monospace" font-size="9">
          <template v-if="layer === 'temperature'">
            <text x="20" y="100">35°C</text>
            <text x="20" y="163">22°C</text>
            <text x="20" y="226">10°C</text>
            <text x="24" y="289">-5°C</text>
          </template>
          <template v-else>
            <text x="16" y="100">380mm</text>
            <text x="16" y="163">250mm</text>
            <text x="16" y="226">125mm</text>
            <text x="26" y="289">0mm</text>
          </template>
        </g>

        <!-- Baseline -->
        <line x1="60" y1="286" x2="930" y2="286" stroke="#181A1B" stroke-width="1.2" />

        <!-- LAYER A: 5-Region Temperature Curves -->
        <g v-if="layer === 'temperature'">
          <polyline
            v-for="series in tempPolylines"
            :key="series.id"
            :points="series.points"
            fill="none"
            :stroke="series.meta.color"
            stroke-width="1.8"
            :stroke-dasharray="series.meta.strokeDash || undefined"
          />
        </g>

        <!-- LAYER B: Rainfall Bars -->
        <g v-else>
          <rect
            v-for="bar in rainBars"
            :key="`bar-${bar.monthIndex}`"
            :x="bar.svgX - 16"
            :y="286 - bar.height"
            width="32"
            :height="bar.height"
            :fill="bar.monthIndex === activeMonthIdx ? '#9E2F26' : '#264540'"
            :fill-opacity="bar.monthIndex === activeMonthIdx ? 0.85 : 0.35"
            stroke="#181A1B"
            stroke-width="0.9"
            class="cursor-pointer"
            @click="selectMonth(bar.monthIndex)"
          />
        </g>

        <!-- Active Month Vertical Reticle -->
        <line
          :x1="activeMonth.svgX"
          y1="48"
          :x2="activeMonth.svgX"
          y2="294"
          stroke="#9E2F26"
          stroke-width="1.35"
          stroke-dasharray="3 3"
        />

        <!-- Interactive 12-Month X-Axis Labels -->
        <g
          v-for="m in CHINA_CLIMATE_MONTHS"
          :key="m.shortLabel"
          class="cursor-pointer"
          role="button"
          tabindex="0"
          :aria-label="`Inspect ${m.fullName} climate`"
          @click="selectMonth(m.monthIndex)"
          @keydown.enter.prevent="selectMonth(m.monthIndex)"
          @keydown.space.prevent="selectMonth(m.monthIndex)"
        >
          <circle
            :cx="m.svgX"
            cy="286"
            :r="m.monthIndex === activeMonthIdx ? 5.5 : 3.5"
            :fill="m.monthIndex === activeMonthIdx ? '#9E2F26' : '#FDFCF9'"
            :stroke="m.monthIndex === activeMonthIdx ? '#9E2F26' : '#181A1B'"
            stroke-width="1.25"
          />
          <text
            :x="m.svgX"
            y="314"
            text-anchor="middle"
            :fill="m.monthIndex === activeMonthIdx ? '#9E2F26' : '#575B5A'"
            font-family="IBM Plex Mono, monospace"
            font-size="10"
            :font-weight="m.monthIndex === activeMonthIdx ? '600' : '400'"
          >
            {{ m.shortLabel }}
          </text>
        </g>
      </svg>

      <!-- Temperature Series Legend -->
      <div
        v-if="layer === 'temperature'"
        class="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[var(--border-hairline)] pt-3"
      >
        <span
          v-for="id in CLIMATE_REGION_ORDER"
          :key="`legend-${id}`"
          class="inline-flex items-center gap-2 font-mono text-[11px] text-[var(--ink-secondary)] uppercase"
        >
          <span
            class="inline-block h-0.5 w-4"
            :style="{ backgroundColor: CLIMATE_REGION_META[id].color }"
            aria-hidden="true"
          />
          {{ CLIMATE_REGION_META[id].label }}
        </span>
      </div>
    </div>

    <!-- Tactile 12-Month Bar + Scrubber -->
    <div class="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-5 py-4 sm:px-6">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
        <label for="climate-month-scrubber" class="editorial-eyebrow shrink-0 text-[var(--ink-primary)]">
          SCRUB JAN → DEC
        </label>

        <input
          id="climate-month-scrubber"
          v-model.number="activeMonthIdx"
          type="range"
          min="0"
          max="11"
          step="1"
          class="climate-scrubber w-full cursor-pointer"
          :aria-valuetext="`${activeMonth.fullName} — Corridor Score ${activeMonth.suitabilityScore} of 100`"
        >

        <div class="flex shrink-0 items-center gap-2">
          <button
            type="button"
            class="cursor-pointer border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-[11px] uppercase transition-colors hover:border-[var(--ink-primary)]"
            @click="stepMonth(-1)"
          >
            ← Prev
          </button>
          <button
            type="button"
            class="cursor-pointer border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-[11px] uppercase transition-colors hover:border-[var(--ink-primary)]"
            @click="stepMonth(1)"
          >
            Next →
          </button>
        </div>
      </div>
    </div>

    <!-- Active Month Editorial Take + 5-City Readings Grid -->
    <div class="space-y-6 border-t border-[var(--border-hairline)] p-6">
      <div class="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
        <div class="space-y-1">
          <h3 class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
            {{ activeMonth.fullName }} — {{ activeMonth.verdict }}
          </h3>
          <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
            {{ activeMonth.editorialTake }}
          </p>
        </div>
        <p
          v-if="activeMonth.holidayAlert"
          class="shrink-0 border border-[var(--accent-seal)]/40 bg-[var(--accent-seal-soft)] px-3 py-1.5 font-mono text-[11px] text-[var(--accent-seal)]"
        >
          {{ activeMonth.holidayAlert }}
        </p>
      </div>

      <dl class="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <div
          v-for="id in CLIMATE_REGION_ORDER"
          :key="`card-${id}`"
          class="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4"
        >
          <dt class="editorial-eyebrow text-[var(--accent-pine)]">
            {{ activeMonth.cities[id].city }}
          </dt>
          <dd class="mt-1.5 space-y-1">
            <p class="font-mono text-base font-medium text-[var(--ink-primary)]">
              {{ activeMonth.cities[id].highC }}° / {{ activeMonth.cities[id].lowC }}°C
            </p>
            <p class="font-mono text-[11px] text-[var(--ink-secondary)]">
              RAIN · {{ activeMonth.cities[id].rainMm }} MM
            </p>
            <p class="text-xs text-[var(--ink-secondary)]">
              {{ activeMonth.cities[id].condition }}
            </p>
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.climate-scrubber {
  -webkit-appearance: none;
  appearance: none;
  height: 2px;
  background: var(--border-hairline);
}

.climate-scrubber::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 14px;
  height: 14px;
  border-radius: 9999px;
  background: var(--accent-seal);
  border: 2px solid var(--bg-surface);
  cursor: pointer;
}

.climate-scrubber::-moz-range-thumb {
  width: 14px;
  height: 14px;
  border-radius: 9999px;
  background: var(--accent-seal);
  border: 2px solid var(--bg-surface);
  cursor: pointer;
}
</style>
