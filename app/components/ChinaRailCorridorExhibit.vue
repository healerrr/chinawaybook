<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import {
  CHINA_RAIL_CORRIDOR_STATIONS,
  getRailTerrainLinePoints,
  getRailTerrainPolygonPoints,
  interpolateRailCorridor,
  type RailCorridorStation,
} from '~/utils/exhibits/china-rail-corridor'

type TravelMode = 'all-rail' | 'hybrid-flight'

const progressPct = ref<number>(33)
const travelMode = ref<TravelMode>('all-rail')
const audioEnabled = ref<boolean>(false)

let audioCtx: AudioContext | null = null

const state = computed(() => interpolateRailCorridor(progressPct.value))
const activeStation = computed(() => state.value.nearestStation)

const stationIndex = computed(() =>
  CHINA_RAIL_CORRIDOR_STATIONS.findIndex(st => st.id === activeStation.value.id),
)

const terrainPolygon = getRailTerrainPolygonPoints(300, 178, 1500)
const terrainLine = getRailTerrainLinePoints(300, 178, 1500)

const markerElevationY = computed(() =>
  Math.round((300 - (state.value.elevationMeters / 1500) * 178) * 10) / 10,
)

const totalModeHours = computed(() =>
  travelMode.value === 'hybrid-flight' ? '15.0 HRS (HYBRID)' : '20.4 HRS (ALL-RAIL)',
)

function displayHubHours(station: RailCorridorStation): string {
  if (travelMode.value === 'hybrid-flight' && station.cumulativeRailHours >= 11) {
    return `${(station.cumulativeRailHours - 5.4).toFixed(1)}h`
  }
  return `${station.cumulativeRailHours}h`
}

function playStationTone(freq: number): void {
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
    osc.frequency.setValueAtTime(freq, now)
    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.exponentialRampToValueAtTime(0.03, now + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.34)
    osc.connect(gain)
    gain.connect(audioCtx.destination)
    osc.start(now)
    osc.stop(now + 0.36)
  } catch {
    // Graceful fallback if audio is blocked
  }
}

function selectStation(station: RailCorridorStation): void {
  progressPct.value = station.progressPct
  playStationTone(station.chimeFrequencyHz)
}

function stepStation(delta: -1 | 1): void {
  const nextIdx = Math.max(0, Math.min(CHINA_RAIL_CORRIDOR_STATIONS.length - 1, stationIndex.value + delta))
  const target = CHINA_RAIL_CORRIDOR_STATIONS[nextIdx]
  if (target) selectStation(target)
}

function toggleAudio(): void {
  audioEnabled.value = !audioEnabled.value
  if (audioEnabled.value) playStationTone(activeStation.value.chimeFrequencyHz)
}

function handleKeydown(event: KeyboardEvent): void {
  if (event.key === 'ArrowLeft') {
    event.preventDefault()
    stepStation(-1)
  } else if (event.key === 'ArrowRight') {
    event.preventDefault()
    stepStation(1)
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
    aria-labelledby="rail-exhibit-heading"
    class="border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
    @keydown="handleKeydown"
  >
    <!-- Header & Controls -->
    <div class="flex flex-col gap-4 border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
      <div class="space-y-1">
        <p class="editorial-eyebrow text-[var(--accent-seal)]">
          EXHIBIT 02 · INTERACTIVE RAIL ELEVATION &amp; SPEED CROSS-SECTION
        </p>
        <h2 id="rail-exhibit-heading" class="font-serif text-xl font-normal text-[var(--ink-primary)] sm:text-2xl">
          Beijing West → Hong Kong West Kowloon (2,120 km)
        </h2>
      </div>

      <div class="flex flex-wrap items-center gap-2" role="toolbar" aria-label="Corridor mode options">
        <button
          type="button"
          class="cursor-pointer border px-3 py-1.5 font-mono text-[11px] font-medium tracking-[0.12em] uppercase transition-colors"
          :class="
            travelMode === 'all-rail'
              ? 'border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--bg-surface)]'
              : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
          "
          :aria-pressed="travelMode === 'all-rail'"
          @click="travelMode = 'all-rail'"
        >
          All-Rail Spine
        </button>

        <button
          type="button"
          class="cursor-pointer border px-3 py-1.5 font-mono text-[11px] font-medium tracking-[0.12em] uppercase transition-colors"
          :class="
            travelMode === 'hybrid-flight'
              ? 'border-[var(--accent-seal)] bg-[var(--accent-seal)] text-[var(--bg-surface)]'
              : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
          "
          :aria-pressed="travelMode === 'hybrid-flight'"
          @click="travelMode = 'hybrid-flight'"
        >
          Hybrid (+XIY→DYG Flight)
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

    <!-- Live Telemetry Strip -->
    <div class="grid grid-cols-2 divide-x divide-y divide-[var(--border-hairline)] border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] sm:grid-cols-4 sm:divide-y-0">
      <div class="px-4 py-3 sm:px-5">
        <p class="editorial-eyebrow text-[var(--ink-secondary)]">CORRIDOR DISTANCE</p>
        <p class="mt-0.5 font-mono text-sm font-medium text-[var(--ink-primary)]">
          {{ state.distanceKm.toLocaleString('en-US') }} KM / 2,120 KM
        </p>
      </div>
      <div class="px-4 py-3 sm:px-5">
        <p class="editorial-eyebrow text-[var(--ink-secondary)]">TERRAIN ELEVATION</p>
        <p class="mt-0.5 font-mono text-sm font-medium text-[var(--ink-primary)]">
          +{{ state.elevationMeters.toLocaleString('en-US') }} M ASL
        </p>
      </div>
      <div class="px-4 py-3 sm:px-5">
        <p class="editorial-eyebrow text-[var(--ink-secondary)]">LINE SPEED</p>
        <p class="mt-0.5 font-mono text-sm font-medium text-[var(--accent-pine)]">
          {{ state.cruisingKmh }} KM/H FUXING
        </p>
      </div>
      <div class="px-4 py-3 sm:px-5">
        <p class="editorial-eyebrow text-[var(--ink-secondary)]">CORRIDOR TRANSIT</p>
        <p class="mt-0.5 font-mono text-sm font-medium text-[var(--accent-seal)]">
          {{ totalModeHours }}
        </p>
      </div>
    </div>

    <!-- Pure Vector SVG Elevation & Rail Corridor Cross-Section -->
    <div class="overflow-x-auto bg-[var(--bg-surface)] px-3 py-5 sm:px-6 sm:py-6">
      <svg
        viewBox="0 0 980 390"
        class="h-auto w-full min-w-[680px]"
        role="img"
        aria-label="Interactive topographic elevation cross-section and high-speed rail route profile from Beijing West across the Qinling Mountains to Xi'an, Zhangjiajie, Guilin, and Hong Kong West Kowloon"
      >
        <!-- Reference Horizontal Elevation Rules -->
        <g stroke="#DDD7CA" stroke-width="0.75" stroke-dasharray="2 4">
          <line x1="78" y1="122" x2="918" y2="122" />
          <line x1="78" y1="181" x2="918" y2="181" />
          <line x1="78" y1="241" x2="918" y2="241" />
        </g>
        <g fill="#575B5A" font-family="IBM Plex Mono, monospace" font-size="9">
          <text x="26" y="125">1,500 M</text>
          <text x="26" y="184">1,000 M</text>
          <text x="32" y="244">500 M</text>
          <text x="44" y="303">0 M</text>
        </g>

        <text x="78" y="26" fill="#575B5A" font-family="IBM Plex Mono, monospace" font-size="10" letter-spacing="1.4">
          NORTH-TO-SOUTH TOPOGRAPHIC CROSS-SECTION · 39.89°N BEIJING → 22.30°N HONG KONG
        </text>

        <!-- Vertical Station Reference Hairlines -->
        <g stroke="#DDD7CA" stroke-width="0.8" stroke-dasharray="3 3">
          <line
            v-for="st in CHINA_RAIL_CORRIDOR_STATIONS"
            :key="`grid-${st.id}`"
            :x1="st.svgX"
            y1="44"
            :x2="st.svgX"
            y2="340"
          />
        </g>

        <!-- Filled Topographic Relief Cross-Section -->
        <polygon :points="terrainPolygon" fill="#ECE7DC" />
        <polyline :points="terrainLine" fill="none" stroke="#264540" stroke-width="1.6" />

        <!-- Topographic Feature Annotations -->
        <text x="448" y="128" text-anchor="middle" fill="#264540" font-family="IBM Plex Mono, monospace" font-size="9.5" letter-spacing="0.8">
          QINLING MOUNTAIN BARRIER · 1,350 M
        </text>
        <text x="215" y="256" text-anchor="middle" fill="#575B5A" font-family="IBM Plex Mono, monospace" font-size="9">
          NORTH CHINA PLAIN (350 KM/H)
        </text>
        <text x="767" y="256" text-anchor="middle" fill="#575B5A" font-family="IBM Plex Mono, monospace" font-size="9">
          GUANGXI KARST
        </text>

        <!-- Hybrid Domestic Flight Arc (Xi'an XIY -> Zhangjiajie DYG) when active -->
        <g v-if="travelMode === 'hybrid-flight'">
          <path
            d="M 355 253 Q 468 48 582 271"
            fill="none"
            stroke="#9E2F26"
            stroke-width="1.75"
            stroke-dasharray="5 4"
          />
          <text x="468" y="68" text-anchor="middle" fill="#9E2F26" font-family="IBM Plex Mono, monospace" font-size="9.5" letter-spacing="0.9">
            NONSTOP FLIGHT XIY → DYG · 1H 40M (SAVES ~5 HRS)
          </text>
        </g>

        <!-- Baseline & Rail Spine Track -->
        <line x1="78" y1="300" x2="918" y2="300" stroke="#181A1B" stroke-width="1.25" />
        <line x1="78" y1="330" x2="918" y2="330" stroke="#DDD7CA" stroke-width="3" />
        <line
          x1="78"
          y1="330"
          :x2="state.markerX"
          y2="330"
          stroke="#9E2F26"
          stroke-width="3"
        />

        <!-- Active Position Scrubber Reticle -->
        <line
          :x1="state.markerX"
          y1="44"
          :x2="state.markerX"
          y2="342"
          stroke="#9E2F26"
          stroke-width="1"
          stroke-dasharray="3 3"
        />
        <circle
          :cx="state.markerX"
          :cy="markerElevationY"
          r="5"
          fill="#9E2F26"
          stroke="#FDFCF9"
          stroke-width="1.5"
        />

        <!-- Interactive Station Nodes -->
        <g
          v-for="st in CHINA_RAIL_CORRIDOR_STATIONS"
          :key="st.id"
          class="cursor-pointer"
          role="button"
          tabindex="0"
          :aria-label="`Jump to ${st.index} ${st.city}`"
          @click="selectStation(st)"
          @keydown.enter.prevent="selectStation(st)"
          @keydown.space.prevent="selectStation(st)"
        >
          <circle
            :cx="st.svgX"
            cy="330"
            :r="activeStation.id === st.id ? 8.5 : 6"
            :fill="activeStation.id === st.id ? '#9E2F26' : '#FDFCF9'"
            :stroke="activeStation.id === st.id ? '#9E2F26' : '#181A1B'"
            stroke-width="1.5"
          />
          <text
            :x="st.svgX"
            y="360"
            text-anchor="middle"
            :fill="activeStation.id === st.id ? '#9E2F26' : '#181A1B'"
            font-family="IBM Plex Mono, monospace"
            font-size="10"
            letter-spacing="0.7"
          >
            {{ st.index }} {{ st.city.toUpperCase() }}
          </text>
          <text
            :x="st.svgX"
            y="376"
            text-anchor="middle"
            fill="#575B5A"
            font-family="IBM Plex Mono, monospace"
            font-size="9"
          >
            {{ st.distanceKm }} KM
          </text>
        </g>
      </svg>
    </div>

    <!-- Tactile Scrubber -->
    <div class="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-5 py-4 sm:px-6">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
        <label for="rail-corridor-scrubber" class="editorial-eyebrow shrink-0 text-[var(--ink-primary)]">
          SCRUB NORTH → SOUTH
        </label>

        <input
          id="rail-corridor-scrubber"
          v-model.number="progressPct"
          type="range"
          min="0"
          max="100"
          step="1"
          class="rail-scrubber w-full cursor-pointer"
          :aria-valuetext="`${activeStation.city} at ${state.distanceKm} kilometers`"
        >

        <div class="flex shrink-0 items-center gap-2">
          <button
            type="button"
            class="cursor-pointer border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-[11px] uppercase transition-colors hover:border-[var(--ink-primary)] disabled:cursor-not-allowed disabled:opacity-40"
            :disabled="stationIndex <= 0"
            @click="stepStation(-1)"
          >
            ← North
          </button>
          <button
            type="button"
            class="cursor-pointer border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-[11px] uppercase transition-colors hover:border-[var(--ink-primary)] disabled:cursor-not-allowed disabled:opacity-40"
            :disabled="stationIndex >= CHINA_RAIL_CORRIDOR_STATIONS.length - 1"
            @click="stepStation(1)"
          >
            South →
          </button>
        </div>
      </div>
    </div>

    <!-- Station Dossier & 5-Hub Selector -->
    <div class="grid border-t border-[var(--border-hairline)] lg:grid-cols-12">
      <div class="space-y-4 p-6 lg:col-span-7 lg:border-r lg:border-[var(--border-hairline)]">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="editorial-eyebrow text-[var(--accent-seal)]">
            HUB {{ activeStation.index }} · {{ activeStation.province }} · {{ activeStation.latitude }}
          </span>
          <span class="editorial-eyebrow text-[var(--accent-pine)]">
            {{ activeStation.terrainZone }}
          </span>
        </div>

        <div class="space-y-1">
          <h3 class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            {{ activeStation.stationName }}
          </h3>
          <p class="font-mono text-xs text-[var(--ink-secondary)]">
            {{ activeStation.chineseStation }} · {{ activeStation.legFromPrev }}
          </p>
        </div>

        <p class="text-base leading-relaxed text-[var(--ink-primary)]">
          {{ activeStation.landscapeHighlight }}
        </p>

        <div class="grid gap-3 sm:grid-cols-2">
          <div class="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 text-xs leading-relaxed">
            <p class="editorial-eyebrow text-[var(--accent-pine)]">STATION TRANSFER</p>
            <p class="mt-1 text-[var(--ink-primary)]">{{ activeStation.transferNote }}</p>
          </div>
          <div class="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 text-xs leading-relaxed">
            <p class="editorial-eyebrow text-[var(--accent-seal)]">AIR COMPARISON</p>
            <p class="mt-1 text-[var(--ink-primary)]">{{ activeStation.flightAlternativeHours }}</p>
          </div>
        </div>
      </div>

      <ol class="divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)] lg:col-span-5 lg:border-t-0">
        <li v-for="st in CHINA_RAIL_CORRIDOR_STATIONS" :key="st.id">
          <button
            type="button"
            class="flex w-full cursor-pointer items-baseline justify-between gap-3 px-5 py-3.5 text-left transition-colors"
            :class="
              activeStation.id === st.id
                ? 'bg-[var(--accent-seal-soft)] text-[var(--accent-seal)]'
                : 'bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:bg-[var(--bg-canvas)]'
            "
            @click="selectStation(st)"
          >
            <span class="flex items-baseline gap-3">
              <span class="font-mono text-[11px]" :class="activeStation.id === st.id ? 'text-[var(--accent-seal)]' : 'text-[var(--ink-secondary)]'">
                {{ st.index }}
              </span>
              <span class="font-serif text-base font-normal">{{ st.city }}</span>
            </span>
            <span class="font-mono text-[11px] text-[var(--ink-secondary)]">
              {{ st.distanceKm }} km · {{ displayHubHours(st) }}
            </span>
          </button>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.rail-scrubber {
  -webkit-appearance: none;
  appearance: none;
  height: 2px;
  background: var(--border-hairline);
}

.rail-scrubber::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 14px;
  height: 14px;
  border-radius: 9999px;
  background: var(--accent-seal);
  border: 2px solid var(--bg-surface);
  cursor: pointer;
}

.rail-scrubber::-moz-range-thumb {
  width: 14px;
  height: 14px;
  border-radius: 9999px;
  background: var(--accent-seal);
  border: 2px solid var(--bg-surface);
  cursor: pointer;
}
</style>
