<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import {
  FORBIDDEN_CITY_AXIS_WAYPOINTS,
  getAxisElevationPolylinePoints,
  interpolateAxisState,
  type AxisWaypoint,
} from '~/utils/exhibits/forbidden-city-axis'

type LayerMode = 'architecture' | 'crowd'

const progressPct = ref<number>(34)
const layerMode = ref<LayerMode>('architecture')
const audioEnabled = ref<boolean>(false)

let audioCtx: AudioContext | null = null

const currentState = computed(() => interpolateAxisState(progressPct.value))
const activeWaypoint = computed(() => currentState.value.nearestWaypoint)
const elevationPoints = getAxisElevationPolylinePoints(426, 68, 48)

const currentWaypointIndex = computed(() =>
  FORBIDDEN_CITY_AXIS_WAYPOINTS.findIndex(wp => wp.id === activeWaypoint.value.id),
)

const markerElevationY = computed(() =>
  Number((426 - (currentState.value.elevationMeters / 48) * 68).toFixed(1)),
)

function playSubtleChime(frequencyHz: number): void {
  if (!audioEnabled.value || typeof window === 'undefined') return
  const AudioContextCtor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!AudioContextCtor) return

  try {
    if (!audioCtx) {
      audioCtx = new AudioContextCtor()
    }
    if (audioCtx.state === 'suspended') {
      void audioCtx.resume()
    }

    const now = audioCtx.currentTime
    const osc = audioCtx.createOscillator()
    const overtone = audioCtx.createOscillator()
    const gain = audioCtx.createGain()

    osc.type = 'sine'
    osc.frequency.setValueAtTime(frequencyHz, now)

    overtone.type = 'triangle'
    overtone.frequency.setValueAtTime(frequencyHz * 2, now)

    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.exponentialRampToValueAtTime(0.035, now + 0.025)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42)

    osc.connect(gain)
    overtone.connect(gain)
    gain.connect(audioCtx.destination)

    osc.start(now)
    overtone.start(now)
    osc.stop(now + 0.44)
    overtone.stop(now + 0.44)
  } catch {
    // Web Audio gracefully degrades on restricted contexts
  }
}

function selectWaypoint(wp: AxisWaypoint): void {
  progressPct.value = wp.progressPct
  playSubtleChime(wp.chimeFrequencyHz)
}

function stepWaypoint(delta: -1 | 1): void {
  const nextIndex = Math.max(
    0,
    Math.min(FORBIDDEN_CITY_AXIS_WAYPOINTS.length - 1, currentWaypointIndex.value + delta),
  )
  const target = FORBIDDEN_CITY_AXIS_WAYPOINTS[nextIndex]
  if (target) {
    selectWaypoint(target)
  }
}

function toggleAudio(): void {
  audioEnabled.value = !audioEnabled.value
  if (audioEnabled.value) {
    playSubtleChime(activeWaypoint.value.chimeFrequencyHz)
  }
}

function handleKeydown(event: KeyboardEvent): void {
  if (event.key === 'ArrowLeft') {
    event.preventDefault()
    stepWaypoint(-1)
  } else if (event.key === 'ArrowRight') {
    event.preventDefault()
    stepWaypoint(1)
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
    aria-labelledby="exhibit-stage-heading"
    class="border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
    @keydown="handleKeydown"
  >
    <!-- Stage Header & Mode Controls -->
    <div class="flex flex-col gap-4 border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
      <div class="space-y-1">
        <p class="editorial-eyebrow text-[var(--accent-seal)]">
          EXHIBIT 01 · INTERACTIVE ARCHITECTURAL PLAN &amp; ELEVATION
        </p>
        <h2 id="exhibit-stage-heading" class="font-serif text-xl font-normal text-[var(--ink-primary)] sm:text-2xl">
          The Forbidden City Central Axis (South → North · 1,450 m)
        </h2>
      </div>

      <div class="flex flex-wrap items-center gap-2" role="toolbar" aria-label="Exhibit display options">
        <button
          type="button"
          class="cursor-pointer border px-3 py-1.5 font-mono text-[11px] font-medium tracking-[0.12em] uppercase transition-colors"
          :class="
            layerMode === 'architecture'
              ? 'border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--bg-surface)]'
              : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
          "
          :aria-pressed="layerMode === 'architecture'"
          @click="layerMode = 'architecture'"
        >
          Plan View
        </button>

        <button
          type="button"
          class="cursor-pointer border px-3 py-1.5 font-mono text-[11px] font-medium tracking-[0.12em] uppercase transition-colors"
          :class="
            layerMode === 'crowd'
              ? 'border-[var(--accent-seal)] bg-[var(--accent-seal)] text-[var(--bg-surface)]'
              : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
          "
          :aria-pressed="layerMode === 'crowd'"
          @click="layerMode = 'crowd'"
        >
          Crowd Timing Layer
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
        <p class="editorial-eyebrow text-[var(--ink-secondary)]">
          AXIS DISTANCE
        </p>
        <p class="mt-0.5 font-mono text-sm font-medium text-[var(--ink-primary)]">
          {{ (currentState.distanceMeters / 1000).toFixed(2) }} KM / 1.45 KM
        </p>
      </div>
      <div class="px-4 py-3 sm:px-5">
        <p class="editorial-eyebrow text-[var(--ink-secondary)]">
          ROOF / SUMMIT HEIGHT
        </p>
        <p class="mt-0.5 font-mono text-sm font-medium text-[var(--ink-primary)]">
          +{{ currentState.elevationMeters.toFixed(1) }} M
        </p>
      </div>
      <div class="px-4 py-3 sm:px-5">
        <p class="editorial-eyebrow text-[var(--ink-secondary)]">
          EST. WALKING PACE
        </p>
        <p class="mt-0.5 font-mono text-sm font-medium text-[var(--ink-primary)]">
          {{ currentState.elapsedMinutes }} MIN ELAPSED
        </p>
      </div>
      <div class="px-4 py-3 sm:px-5">
        <p class="editorial-eyebrow text-[var(--ink-secondary)]">
          {{ layerMode === 'crowd' ? '08:30 VS 11:30 CROWD' : 'COORDINATES' }}
        </p>
        <p class="mt-0.5 font-mono text-sm font-medium" :class="layerMode === 'crowd' ? 'text-[var(--accent-seal)]' : 'text-[var(--accent-pine)]'">
          {{
            layerMode === 'crowd'
              ? `${activeWaypoint.morningCrowd.toUpperCase()} → ${activeWaypoint.middayCrowd.toUpperCase()}`
              : activeWaypoint.coordinates
          }}
        </p>
      </div>
    </div>

    <!-- Architectural Vector SVG Stage (Zero WebGL, 1.25px Ink Drafting) -->
    <div class="overflow-x-auto bg-[var(--bg-surface)] px-3 py-5 sm:px-6 sm:py-6">
      <svg
        viewBox="0 0 980 470"
        class="h-auto w-full min-w-[680px]"
        role="img"
        aria-label="Interactive architectural plan and elevation diagram of Beijing's Forbidden City south-to-north central axis from Meridian Gate to Jingshan Hilltop"
      >
        <!-- Subtle Archival Drafting Grid -->
        <g stroke="#DDD7CA" stroke-width="0.75" stroke-dasharray="2 4" opacity="0.75">
          <line x1="112" y1="34" x2="112" y2="430" />
          <line x1="246" y1="34" x2="246" y2="430" />
          <line x1="410" y1="34" x2="410" y2="430" />
          <line x1="595" y1="34" x2="595" y2="430" />
          <line x1="738" y1="34" x2="738" y2="430" />
          <line x1="892" y1="34" x2="892" y2="430" />
        </g>

        <!-- Section Header Labels -->
        <text x="44" y="24" fill="#575B5A" font-family="IBM Plex Mono, monospace" font-size="10" letter-spacing="1.4">
          PLAN VIEW · SOUTH (LEFT) → NORTH (RIGHT) · 961 M PALACE WALLS + JINGSHAN HILL
        </text>
        <text x="44" y="342" fill="#575B5A" font-family="IBM Plex Mono, monospace" font-size="10" letter-spacing="1.4">
          ELEVATION PROFILE · ROOF RIDGE &amp; HILLTOP HEIGHT (METERS ABOVE STREET GRADE)
        </text>

        <!-- Outer Palace Moat (52m wide) -->
        <rect
          x="74"
          y="46"
          width="716"
          height="248"
          fill="#E6ECEA"
          stroke="#264540"
          stroke-width="1"
          stroke-opacity="0.55"
        />

        <!-- Outer Palace Wall Perimeter -->
        <rect
          x="94"
          y="64"
          width="676"
          height="212"
          fill="#F6F3EC"
          stroke="#181A1B"
          stroke-width="1.4"
        />

        <!-- Donghuamen Eastern Bypass Approach (dashed pine line) -->
        <path
          d="M 188 286 L 106 286 L 106 170"
          fill="none"
          stroke="#264540"
          stroke-width="1.25"
          stroke-dasharray="4 3"
        />
        <text x="195" y="290" fill="#264540" font-family="IBM Plex Mono, monospace" font-size="9.5" letter-spacing="0.8">
          DONGHUAMEN MOAT APPROACH (BYPASSES TIANANMEN QUEUE)
        </text>

        <!-- Inner Court / Outer Court Dividing Wall -->
        <line x1="518" y1="64" x2="518" y2="276" stroke="#181A1B" stroke-width="1" stroke-dasharray="5 3" />
        <text x="308" y="82" text-anchor="middle" fill="#575B5A" font-family="IBM Plex Mono, monospace" font-size="9.5" letter-spacing="1.3">
          OUTER COURT · STATE CEREMONY
        </text>
        <text x="640" y="82" text-anchor="middle" fill="#575B5A" font-family="IBM Plex Mono, monospace" font-size="9.5" letter-spacing="1.3">
          INNER COURT · RESIDENTIAL QUARTER
        </text>

        <!-- 01. Meridian Gate (U-shaped Wumen) -->
        <path
          d="M 94 128 L 132 128 L 132 146 L 112 146 L 112 194 L 132 194 L 132 212 L 94 212 Z"
          :fill="activeWaypoint.id === 'meridian-gate' ? '#9E2F26' : '#ECE7DC'"
          stroke="#181A1B"
          stroke-width="1.25"
        />

        <!-- 02. Inner Golden Water River & Five Marble Bridges -->
        <path
          d="M 228 96 Q 262 170 228 244"
          fill="none"
          stroke="#264540"
          stroke-width="10"
          stroke-opacity="0.28"
        />
        <path
          d="M 228 96 Q 262 170 228 244"
          fill="none"
          stroke="#264540"
          stroke-width="1.25"
        />
        <g :stroke="activeWaypoint.id === 'golden-water-bridges' ? '#9E2F26' : '#181A1B'" stroke-width="1.6">
          <line x1="238" y1="138" x2="254" y2="138" />
          <line x1="241" y1="154" x2="257" y2="154" />
          <line x1="242" y1="170" x2="259" y2="170" />
          <line x1="241" y1="186" x2="257" y2="186" />
          <line x1="238" y1="202" x2="254" y2="202" />
        </g>

        <!-- Gate of Supreme Harmony -->
        <rect x="286" y="142" width="24" height="56" fill="#ECE7DC" stroke="#181A1B" stroke-width="1.15" />

        <!-- 03. Three Great Ceremonial Halls on I-shaped 3-Tier Marble Terrace -->
        <rect
          x="342"
          y="112"
          width="148"
          height="116"
          fill="#FDFCF9"
          stroke="#575B5A"
          stroke-width="1"
        />
        <rect
          x="350"
          y="120"
          width="132"
          height="100"
          fill="#FDFCF9"
          stroke="#575B5A"
          stroke-width="0.9"
        />
        <!-- Hall of Supreme Harmony (Taihedian) -->
        <rect
          x="360"
          y="132"
          width="48"
          height="76"
          :fill="activeWaypoint.id === 'three-great-halls' ? '#9E2F26' : '#ECE7DC'"
          stroke="#181A1B"
          stroke-width="1.35"
        />
        <!-- Hall of Central Harmony (Zhonghedian) -->
        <rect
          x="416"
          y="153"
          width="24"
          height="34"
          :fill="activeWaypoint.id === 'three-great-halls' ? '#9E2F26' : '#ECE7DC'"
          stroke="#181A1B"
          stroke-width="1.15"
        />
        <!-- Hall of Preserving Harmony (Baohedian) -->
        <rect
          x="448"
          y="141"
          width="28"
          height="58"
          :fill="activeWaypoint.id === 'three-great-halls' ? '#9E2F26' : '#ECE7DC'"
          stroke="#181A1B"
          stroke-width="1.2"
        />

        <!-- 04. Inner Court Palaces + Flanking East/West Six Courts & Treasure Wing -->
        <g fill="#ECE7DC" stroke="#575B5A" stroke-width="0.9">
          <rect x="544" y="96" width="108" height="24" />
          <rect x="544" y="220" width="108" height="24" />
        </g>
        <text x="598" y="236" text-anchor="middle" fill="#264540" font-family="IBM Plex Mono, monospace" font-size="8.5" letter-spacing="0.8">
          TREASURE WING (QUIETER)
        </text>
        <rect
          x="554"
          y="142"
          width="34"
          height="56"
          :fill="activeWaypoint.id === 'inner-court-palaces' ? '#9E2F26' : '#ECE7DC'"
          stroke="#181A1B"
          stroke-width="1.25"
        />
        <rect
          x="596"
          y="156"
          width="18"
          height="28"
          :fill="activeWaypoint.id === 'inner-court-palaces' ? '#9E2F26' : '#ECE7DC'"
          stroke="#181A1B"
          stroke-width="1.1"
        />
        <rect
          x="622"
          y="146"
          width="26"
          height="48"
          :fill="activeWaypoint.id === 'inner-court-palaces' ? '#9E2F26' : '#ECE7DC'"
          stroke="#181A1B"
          stroke-width="1.2"
        />

        <!-- 05. Imperial Garden & North Gate (Shenwumen) -->
        <rect
          x="686"
          y="112"
          width="66"
          height="116"
          :fill="activeWaypoint.id === 'imperial-garden' ? '#E6ECEA' : '#ECE7DC'"
          stroke="#264540"
          stroke-width="1.15"
        />
        <g fill="#264540" opacity="0.65">
          <circle cx="704" cy="134" r="4" />
          <circle cx="728" cy="140" r="3.5" />
          <circle cx="708" cy="202" r="4" />
          <circle cx="732" cy="196" r="3.5" />
        </g>
        <rect
          x="754"
          y="148"
          width="16"
          height="44"
          :fill="activeWaypoint.id === 'imperial-garden' ? '#9E2F26' : '#ECE7DC'"
          stroke="#181A1B"
          stroke-width="1.25"
        />

        <!-- Northern Avenue Between Shenwumen and Jingshan -->
        <line x1="806" y1="46" x2="806" y2="294" stroke="#DDD7CA" stroke-width="10" />
        <text x="806" y="40" text-anchor="middle" fill="#575B5A" font-family="IBM Plex Mono, monospace" font-size="8.5" letter-spacing="1">
          UNDERPASS
        </text>

        <!-- 06. Jingshan Park Contour Rings & Wanchun Pavilion -->
        <g fill="none" stroke="#264540">
          <ellipse cx="892" cy="170" rx="54" ry="88" stroke-width="1" stroke-opacity="0.4" />
          <ellipse cx="892" cy="170" rx="38" ry="62" stroke-width="1" stroke-opacity="0.6" />
          <ellipse cx="892" cy="170" rx="22" ry="36" stroke-width="1.1" stroke-opacity="0.85" />
        </g>
        <rect
          x="882"
          y="160"
          width="20"
          height="20"
          :fill="activeWaypoint.id === 'jingshan-hilltop' ? '#9E2F26' : '#FDFCF9'"
          stroke="#181A1B"
          stroke-width="1.35"
        />
        <text x="892" y="274" text-anchor="middle" fill="#264540" font-family="IBM Plex Mono, monospace" font-size="9.5" letter-spacing="1">
          JINGSHAN · 45.7 M
        </text>

        <!-- Optional Crowd Density Overlay (Midday 11:30 Bottlenecks) -->
        <g v-if="layerMode === 'crowd'" pointer-events="none">
          <circle cx="112" cy="170" r="24" fill="#9E2F26" fill-opacity="0.16" stroke="#9E2F26" stroke-width="1" stroke-dasharray="3 3" />
          <circle cx="246" cy="170" r="20" fill="#9E2F26" fill-opacity="0.12" stroke="#9E2F26" stroke-width="1" stroke-dasharray="3 3" />
          <circle cx="384" cy="170" r="34" fill="#9E2F26" fill-opacity="0.2" stroke="#9E2F26" stroke-width="1.25" stroke-dasharray="3 3" />
          <circle cx="738" cy="170" r="24" fill="#9E2F26" fill-opacity="0.14" stroke="#9E2F26" stroke-width="1" stroke-dasharray="3 3" />
          <text x="384" y="106" text-anchor="middle" fill="#9E2F26" font-family="IBM Plex Mono, monospace" font-size="9" letter-spacing="0.9">
            PEAK BOTTLENECK 10:30–14:00
          </text>
        </g>

        <!-- Central Meridian Line & Progressed Walk Track -->
        <line x1="94" y1="170" x2="892" y2="170" stroke="#DDD7CA" stroke-width="2" />
        <line
          x1="112"
          y1="170"
          :x2="currentState.planMarkerX"
          y2="170"
          stroke="#9E2F26"
          stroke-width="2.5"
        />

        <!-- Interactive Waypoint Nodes on Plan -->
        <g
          v-for="wp in FORBIDDEN_CITY_AXIS_WAYPOINTS"
          :key="wp.id"
          class="cursor-pointer"
          role="button"
          tabindex="0"
          :aria-label="`Jump to ${wp.index} ${wp.name}`"
          @click="selectWaypoint(wp)"
          @keydown.enter.prevent="selectWaypoint(wp)"
          @keydown.space.prevent="selectWaypoint(wp)"
        >
          <circle
            :cx="wp.planX"
            cy="170"
            :r="activeWaypoint.id === wp.id ? 9 : 6"
            :fill="activeWaypoint.id === wp.id ? '#9E2F26' : '#FDFCF9'"
            :stroke="activeWaypoint.id === wp.id ? '#9E2F26' : '#181A1B'"
            stroke-width="1.5"
          />
          <text
            :x="wp.planX"
            y="314"
            text-anchor="middle"
            :fill="activeWaypoint.id === wp.id ? '#9E2F26' : '#575B5A'"
            font-family="IBM Plex Mono, monospace"
            font-size="10"
            letter-spacing="0.8"
          >
            {{ wp.index }}
          </text>
        </g>

        <!-- Active Position Scrubber Reticle -->
        <line
          :x1="currentState.planMarkerX"
          y1="44"
          :x2="currentState.planMarkerX"
          y2="430"
          stroke="#9E2F26"
          stroke-width="1"
          stroke-dasharray="3 3"
        />

        <!-- Bottom Elevation Profile Chart -->
        <line x1="74" y1="426" x2="940" y2="426" stroke="#181A1B" stroke-width="1" />
        <line x1="74" y1="358" x2="940" y2="358" stroke="#DDD7CA" stroke-width="0.75" stroke-dasharray="2 3" />
        <text x="44" y="362" fill="#575B5A" font-family="IBM Plex Mono, monospace" font-size="9">48 M</text>
        <text x="44" y="429" fill="#575B5A" font-family="IBM Plex Mono, monospace" font-size="9">0 M</text>

        <polyline
          :points="elevationPoints"
          fill="none"
          stroke="#264540"
          stroke-width="1.75"
        />

        <circle
          :cx="currentState.planMarkerX"
          :cy="markerElevationY"
          r="5"
          fill="#9E2F26"
          stroke="#FDFCF9"
          stroke-width="1.5"
        />

        <text x="112" y="452" text-anchor="middle" fill="#575B5A" font-family="IBM Plex Mono, monospace" font-size="9">0 M</text>
        <text x="410" y="452" text-anchor="middle" fill="#575B5A" font-family="IBM Plex Mono, monospace" font-size="9">490 M</text>
        <text x="738" y="452" text-anchor="middle" fill="#575B5A" font-family="IBM Plex Mono, monospace" font-size="9">1,090 M</text>
        <text x="892" y="452" text-anchor="middle" fill="#575B5A" font-family="IBM Plex Mono, monospace" font-size="9">1,450 M</text>
      </svg>
    </div>

    <!-- Tactile Scrubber Bar -->
    <div class="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-5 py-4 sm:px-6">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
        <label for="axis-scrubber" class="editorial-eyebrow shrink-0 text-[var(--ink-primary)]">
          SCRUB SOUTH → NORTH
        </label>

        <input
          id="axis-scrubber"
          v-model.number="progressPct"
          type="range"
          min="0"
          max="100"
          step="1"
          class="exhibit-scrubber w-full cursor-pointer"
          :aria-valuetext="`${activeWaypoint.name} at ${currentState.distanceMeters} meters`"
        >

        <div class="flex shrink-0 items-center gap-2">
          <button
            type="button"
            class="cursor-pointer border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-[11px] uppercase transition-colors hover:border-[var(--ink-primary)] disabled:cursor-not-allowed disabled:opacity-40"
            :disabled="currentWaypointIndex <= 0"
            @click="stepWaypoint(-1)"
          >
            ← Prev
          </button>
          <button
            type="button"
            class="cursor-pointer border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-[11px] uppercase transition-colors hover:border-[var(--ink-primary)] disabled:cursor-not-allowed disabled:opacity-40"
            :disabled="currentWaypointIndex >= FORBIDDEN_CITY_AXIS_WAYPOINTS.length - 1"
            @click="stepWaypoint(1)"
          >
            Next →
          </button>
        </div>
      </div>
    </div>

    <!-- Active Waypoint Dossier Readout + 6-Station Selector -->
    <div class="grid border-t border-[var(--border-hairline)] lg:grid-cols-12">
      <!-- Active Station Editorial Card -->
      <div class="space-y-4 p-6 lg:col-span-7 lg:border-r lg:border-[var(--border-hairline)]">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="editorial-eyebrow text-[var(--accent-seal)]">
            STATION {{ activeWaypoint.index }} · {{ activeWaypoint.zone }}
          </span>
          <span class="editorial-eyebrow text-[var(--accent-pine)]">
            {{ activeWaypoint.structuralMetric }}
          </span>
        </div>

        <div class="space-y-1">
          <h3 class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            {{ activeWaypoint.name }}
          </h3>
          <p class="font-mono text-xs text-[var(--ink-secondary)]">
            {{ activeWaypoint.chineseName }}
          </p>
        </div>

        <p class="text-base leading-relaxed text-[var(--ink-primary)]">
          {{ activeWaypoint.architecturalNote }}
        </p>

        <div class="border-l-2 border-l-[var(--accent-pine)] bg-[var(--bg-canvas)] px-4 py-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
          <strong class="font-mono text-[11px] font-medium tracking-[0.12em] text-[var(--accent-pine)] uppercase">
            Field Strategy ·
          </strong>
          {{ activeWaypoint.fieldStrategy }}
        </div>
      </div>

      <!-- 6-Stage Index Selector (SSR Complete) -->
      <ol class="divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)] lg:col-span-5 lg:border-t-0">
        <li
          v-for="wp in FORBIDDEN_CITY_AXIS_WAYPOINTS"
          :key="wp.id"
        >
          <button
            type="button"
            class="flex w-full cursor-pointer items-baseline justify-between gap-3 px-5 py-3 text-left transition-colors"
            :class="
              activeWaypoint.id === wp.id
                ? 'bg-[var(--accent-seal-soft)] text-[var(--accent-seal)]'
                : 'bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:bg-[var(--bg-canvas)]'
            "
            @click="selectWaypoint(wp)"
          >
            <span class="flex items-baseline gap-3">
              <span class="font-mono text-[11px] tracking-[0.1em]" :class="activeWaypoint.id === wp.id ? 'text-[var(--accent-seal)]' : 'text-[var(--ink-secondary)]'">
                {{ wp.index }}
              </span>
              <span class="font-serif text-base font-normal">
                {{ wp.name }}
              </span>
            </span>
            <span class="font-mono text-[11px] text-[var(--ink-secondary)]">
              {{ wp.distanceMeters }} m
            </span>
          </button>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.exhibit-scrubber {
  -webkit-appearance: none;
  appearance: none;
  height: 2px;
  background: var(--border-hairline);
}

.exhibit-scrubber::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 14px;
  height: 14px;
  border-radius: 9999px;
  background: var(--accent-seal);
  border: 2px solid var(--bg-surface);
  cursor: pointer;
}

.exhibit-scrubber::-moz-range-thumb {
  width: 14px;
  height: 14px;
  border-radius: 9999px;
  background: var(--accent-seal);
  border: 2px solid var(--bg-surface);
  cursor: pointer;
}
</style>
