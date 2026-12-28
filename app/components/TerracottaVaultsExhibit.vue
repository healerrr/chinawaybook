<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import {
  TERRACOTTA_VAULT_UNITS,
  getTotalRecommendedVisitMinutes,
  getVaultUnitById,
  type TerracottaVaultUnit,
} from '~/utils/exhibits/terracotta-vaults'

type DiagramMode = 'formation' | 'anticrowd'

const selectedId = ref<string>('pit-1-vanguard')
const mode = ref<DiagramMode>('formation')
const audioEnabled = ref<boolean>(false)

let audioCtx: AudioContext | null = null

const activeUnit = computed(() => getVaultUnitById(selectedId.value))
const activeIndex = computed(() =>
  TERRACOTTA_VAULT_UNITS.findIndex(u => u.id === activeUnit.value.id),
)
const totalVisitMinutes = getTotalRecommendedVisitMinutes()

function playChime(freq: number): void {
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
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.36)
    osc.connect(gain)
    gain.connect(audioCtx.destination)
    osc.start(now)
    osc.stop(now + 0.38)
  } catch {
    // Graceful no-op
  }
}

function selectUnit(unit: TerracottaVaultUnit): void {
  selectedId.value = unit.id
  playChime(unit.chimeFrequencyHz)
}

function stepUnit(delta: -1 | 1): void {
  const nextIdx = Math.max(0, Math.min(TERRACOTTA_VAULT_UNITS.length - 1, activeIndex.value + delta))
  const next = TERRACOTTA_VAULT_UNITS[nextIdx]
  if (next) selectUnit(next)
}

function toggleAudio(): void {
  audioEnabled.value = !audioEnabled.value
  if (audioEnabled.value) playChime(activeUnit.value.chimeFrequencyHz)
}

function handleKeydown(event: KeyboardEvent): void {
  if (event.key === 'ArrowLeft') {
    event.preventDefault()
    stepUnit(-1)
  } else if (event.key === 'ArrowRight') {
    event.preventDefault()
    stepUnit(1)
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
    aria-labelledby="vaults-exhibit-heading"
    class="border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
    @keydown="handleKeydown"
  >
    <!-- Header Bar -->
    <div class="flex flex-col gap-4 border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
      <div class="space-y-1">
        <p class="editorial-eyebrow text-[var(--accent-seal)]">
          EXHIBIT 03 · ARCHAEOLOGICAL VAULTS &amp; ANTI-CROWD SEQUENCE
        </p>
        <h2 id="vaults-exhibit-heading" class="font-serif text-xl font-normal text-[var(--ink-primary)] sm:text-2xl">
          Qin’s Subterranean Army: Pits 1–3 &amp; Lishan
        </h2>
      </div>

      <div class="flex shrink-0 flex-wrap items-center gap-2" role="toolbar" aria-label="Vault diagram layers">
        <button
          type="button"
          class="cursor-pointer border px-3 py-1.5 font-mono text-[11px] font-medium tracking-[0.12em] uppercase transition-colors"
          :class="
            mode === 'formation'
              ? 'border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--bg-surface)]'
              : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
          "
          :aria-pressed="mode === 'formation'"
          @click="mode = 'formation'"
        >
          Battle Formation
        </button>

        <button
          type="button"
          class="cursor-pointer border px-3 py-1.5 font-mono text-[11px] font-medium tracking-[0.12em] uppercase transition-colors"
          :class="
            mode === 'anticrowd'
              ? 'border-[var(--accent-seal)] bg-[var(--accent-seal)] text-[var(--bg-surface)]'
              : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
          "
          :aria-pressed="mode === 'anticrowd'"
          @click="mode = 'anticrowd'"
        >
          08:30 Anti-Crowd Loop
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
        <p class="editorial-eyebrow text-[var(--ink-secondary)]">VISIT ORDER</p>
        <p class="mt-0.5 font-mono text-sm font-medium text-[var(--accent-seal)]">
          STEP {{ activeUnit.visitSequence }} OF 5 ({{ activeUnit.pitLabel }})
        </p>
      </div>
      <div class="px-4 py-3 sm:px-5">
        <p class="editorial-eyebrow text-[var(--ink-secondary)]">VAULT SCALE</p>
        <p class="mt-0.5 font-mono text-xs font-medium text-[var(--ink-primary)]">
          {{ activeUnit.dimensions }}
        </p>
      </div>
      <div class="px-4 py-3 sm:px-5">
        <p class="editorial-eyebrow text-[var(--ink-secondary)]">SUGGESTED TIME</p>
        <p class="mt-0.5 font-mono text-sm font-medium text-[var(--ink-primary)]">
          {{ activeUnit.recommendedMinutes }} MIN ({{ totalVisitMinutes }} MIN TOTAL)
        </p>
      </div>
      <div class="px-4 py-3 sm:px-5">
        <p class="editorial-eyebrow text-[var(--ink-secondary)]">08:30 VS 11:30 CROWD</p>
        <p class="mt-0.5 font-mono text-sm font-medium text-[var(--accent-pine)]">
          {{ activeUnit.morningCrowd.toUpperCase() }} → {{ activeUnit.middayCrowd.toUpperCase() }}
        </p>
      </div>
    </div>

    <!-- Pure Vector Architectural Cutaway SVG -->
    <div class="overflow-x-auto bg-[var(--bg-surface)] px-3 py-5 sm:px-6 sm:py-6">
      <svg
        viewBox="0 0 980 390"
        class="h-auto w-full min-w-[680px]"
        role="img"
        aria-label="Interactive archaeological cutaway schematic of Xi'an's Terracotta Army Pits 1, 2, and 3 plus Lishan Garden Bronze Chariots Museum showing formation units and recommended anti-crowd walking order"
      >
        <!-- Drafting Border & Orientation Compass -->
        <text x="44" y="26" fill="#575B5A" font-family="IBM Plex Mono, monospace" font-size="10" letter-spacing="1.4">
          EXCAVATION CUTAWAY PLAN · ALL MAIN INFANTRY RANKS FACE EAST (← LEFT) · LINTONG 34.38°N
        </text>
        <g stroke="#DDD7CA" stroke-width="0.75" stroke-dasharray="2 4">
          <line x1="44" y1="42" x2="936" y2="42" />
          <line x1="44" y1="352" x2="936" y2="352" />
        </g>

        <!-- East Facing Attack Direction Indicator -->
        <g fill="#575B5A" font-family="IBM Plex Mono, monospace" font-size="9">
          <line x1="138" y1="258" x2="64" y2="258" stroke="#9E2F26" stroke-width="1.25" />
          <polygon points="64,258 72,254 72,262" fill="#9E2F26" />
          <text x="64" y="246" fill="#9E2F26">EAST FRONT</text>
          <text x="64" y="274">221 BCE AXIS</text>
        </g>

        <!-- PIT 1 MAIN HANGAR (230 m × 62 m) -->
        <g>
          <rect
            x="160"
            y="188"
            width="390"
            height="140"
            fill="#F6F3EC"
            stroke="#181A1B"
            stroke-width="1.4"
          />
          <!-- 11 Rammed-Earth Partition Corridors -->
          <g stroke="#DDD7CA" stroke-width="1.2">
            <line x1="216" y1="202" x2="536" y2="202" />
            <line x1="216" y1="216" x2="536" y2="216" />
            <line x1="216" y1="230" x2="536" y2="230" />
            <line x1="216" y1="244" x2="536" y2="244" />
            <line x1="216" y1="258" x2="536" y2="258" />
            <line x1="216" y1="272" x2="536" y2="272" />
            <line x1="216" y1="286" x2="536" y2="286" />
            <line x1="216" y1="300" x2="536" y2="300" />
            <line x1="216" y1="314" x2="536" y2="314" />
          </g>

          <!-- Clickable Zone 01: Pit 1 East Vanguard & Main Excavated Infantry -->
          <rect
            x="166"
            y="194"
            width="196"
            height="128"
            :fill="activeUnit.id === 'pit-1-vanguard' ? '#9E2F26' : '#ECE7DC'"
            :fill-opacity="activeUnit.id === 'pit-1-vanguard' ? 0.22 : 0.7"
            :stroke="activeUnit.id === 'pit-1-vanguard' ? '#9E2F26' : '#575B5A'"
            stroke-width="1.25"
            class="cursor-pointer"
            role="button"
            tabindex="0"
            aria-label="Inspect Step 1 Pit 1 East Vanguard"
            @click="selectUnit(TERRACOTTA_VAULT_UNITS[0]!)"
            @keydown.enter.prevent="selectUnit(TERRACOTTA_VAULT_UNITS[0]!)"
          />
          <!-- Schematic Vanguard Rows (3 rows of clay infantry dots) -->
          <g fill="#181A1B" opacity="0.65" pointer-events="none">
            <rect x="180" y="206" width="4" height="104" />
            <rect x="190" y="206" width="4" height="104" />
            <rect x="200" y="206" width="4" height="104" />
          </g>
          <text x="275" y="248" text-anchor="middle" fill="#181A1B" font-family="IBM Plex Mono, monospace" font-size="10" pointer-events="none">
            01 · PIT 1 VANGUARD
          </text>
          <text x="275" y="264" text-anchor="middle" fill="#575B5A" font-family="IBM Plex Mono, monospace" font-size="8.5" pointer-events="none">
            ~6,000 INFANTRY · 11 CORRIDORS
          </text>

          <!-- Clickable Zone 02: Pit 1 West Restoration Zone -->
          <rect
            x="368"
            y="194"
            width="176"
            height="128"
            :fill="activeUnit.id === 'pit-1-restoration' ? '#9E2F26' : '#FDFCF9'"
            :fill-opacity="activeUnit.id === 'pit-1-restoration' ? 0.22 : 0.9"
            :stroke="activeUnit.id === 'pit-1-restoration' ? '#9E2F26' : '#575B5A'"
            stroke-width="1.25"
            stroke-dasharray="4 3"
            class="cursor-pointer"
            role="button"
            tabindex="0"
            aria-label="Inspect Step 2 Pit 1 West Restoration Zone"
            @click="selectUnit(TERRACOTTA_VAULT_UNITS[1]!)"
            @keydown.enter.prevent="selectUnit(TERRACOTTA_VAULT_UNITS[1]!)"
          />
          <text x="456" y="248" text-anchor="middle" fill="#181A1B" font-family="IBM Plex Mono, monospace" font-size="10" pointer-events="none">
            02 · RESTORATION BAY
          </text>
          <text x="456" y="264" text-anchor="middle" fill="#575B5A" font-family="IBM Plex Mono, monospace" font-size="8.5" pointer-events="none">
            UNEXCAVATED STRATA &amp; LAB
          </text>
          <text x="355" y="344" text-anchor="middle" fill="#575B5A" font-family="IBM Plex Mono, monospace" font-size="9.5">
            PIT 1 MAIN HANGAR (230 M × 62 M)
          </text>
        </g>

        <!-- Clickable Zone 03: PIT 3 COMMAND HQ (U-shaped, NW) -->
        <g
          class="cursor-pointer"
          role="button"
          tabindex="0"
          aria-label="Inspect Step 3 Pit 3 Command Headquarters"
          @click="selectUnit(TERRACOTTA_VAULT_UNITS[2]!)"
          @keydown.enter.prevent="selectUnit(TERRACOTTA_VAULT_UNITS[2]!)"
        >
          <path
            d="M 596 96 L 724 96 L 724 176 L 694 176 L 694 128 L 626 128 L 626 176 L 596 176 Z"
            :fill="activeUnit.id === 'pit-3-command' ? '#9E2F26' : '#ECE7DC'"
            :fill-opacity="activeUnit.id === 'pit-3-command' ? 0.25 : 0.9"
            :stroke="activeUnit.id === 'pit-3-command' ? '#9E2F26' : '#181A1B'"
            stroke-width="1.4"
          />
          <text x="660" y="84" text-anchor="middle" fill="#181A1B" font-family="IBM Plex Mono, monospace" font-size="10">
            03 · PIT 3 COMMAND HQ (U-SHAPE)
          </text>
          <text x="660" y="156" text-anchor="middle" fill="#575B5A" font-family="IBM Plex Mono, monospace" font-size="8.5">
            68 GUARDS · 1 CHARIOT
          </text>
        </g>

        <!-- Clickable Zone 04: PIT 2 MIXED CORPS (L-shaped, NE) -->
        <g
          class="cursor-pointer"
          role="button"
          tabindex="0"
          aria-label="Inspect Step 4 Pit 2 Mixed Corps and Kneeling Archer"
          @click="selectUnit(TERRACOTTA_VAULT_UNITS[3]!)"
          @keydown.enter.prevent="selectUnit(TERRACOTTA_VAULT_UNITS[3]!)"
        >
          <path
            d="M 596 204 L 778 204 L 778 274 L 714 274 L 714 328 L 596 328 Z"
            :fill="activeUnit.id === 'pit-2-mixed-corps' ? '#9E2F26' : '#ECE7DC'"
            :fill-opacity="activeUnit.id === 'pit-2-mixed-corps' ? 0.25 : 0.85"
            :stroke="activeUnit.id === 'pit-2-mixed-corps' ? '#9E2F26' : '#181A1B'"
            stroke-width="1.4"
          />
          <text x="687" y="240" text-anchor="middle" fill="#181A1B" font-family="IBM Plex Mono, monospace" font-size="10">
            04 · PIT 2 MIXED CORPS
          </text>
          <text x="687" y="256" text-anchor="middle" fill="#575B5A" font-family="IBM Plex Mono, monospace" font-size="8.5">
            KNEELING ARCHER CASES
          </text>
          <text x="655" y="302" text-anchor="middle" fill="#264540" font-family="IBM Plex Mono, monospace" font-size="8">
            CAVALRY &amp; ARCHERS
          </text>
        </g>

        <!-- Shuttle Connector & Clickable Zone 05: LISHAN GARDEN & BRONZE CHARIOTS -->
        <line x1="778" y1="204" x2="824" y2="204" stroke="#264540" stroke-width="1.25" stroke-dasharray="4 3" />
        <g
          class="cursor-pointer"
          role="button"
          tabindex="0"
          aria-label="Inspect Step 5 Lishan Garden and Bronze Chariots Museum"
          @click="selectUnit(TERRACOTTA_VAULT_UNITS[4]!)"
          @keydown.enter.prevent="selectUnit(TERRACOTTA_VAULT_UNITS[4]!)"
        >
          <rect
            x="824"
            y="112"
            width="108"
            height="184"
            :fill="activeUnit.id === 'lishan-bronze-chariots' ? '#264540' : '#E6ECEA'"
            :fill-opacity="activeUnit.id === 'lishan-bronze-chariots' ? 0.25 : 0.85"
            :stroke="activeUnit.id === 'lishan-bronze-chariots' ? '#9E2F26' : '#264540'"
            stroke-width="1.4"
          />
          <circle cx="878" cy="158" r="24" fill="none" stroke="#264540" stroke-width="1" stroke-dasharray="3 2" />
          <text x="878" y="161" text-anchor="middle" fill="#264540" font-family="IBM Plex Mono, monospace" font-size="8">
            TOMB MOUND
          </text>
          <text x="878" y="218" text-anchor="middle" fill="#181A1B" font-family="IBM Plex Mono, monospace" font-size="9.5">
            05 · LISHAN
          </text>
          <text x="878" y="234" text-anchor="middle" fill="#575B5A" font-family="IBM Plex Mono, monospace" font-size="8">
            BRONZE CHARIOTS
          </text>
          <text x="878" y="250" text-anchor="middle" fill="#264540" font-family="IBM Plex Mono, monospace" font-size="8">
            FREE SHUTTLE
          </text>
        </g>

        <!-- 08:30 Anti-Crowd Walking Sequence Overlay -->
        <g v-if="mode === 'anticrowd'" pointer-events="none">
          <path
            d="M 184 206 L 386 206 L 560 112 L 612 112 L 612 218 L 840 128"
            fill="none"
            stroke="#9E2F26"
            stroke-width="1.75"
            stroke-dasharray="6 4"
          />
          <g v-for="u in TERRACOTTA_VAULT_UNITS" :key="`seq-${u.id}`">
            <circle :cx="u.svgFocusX" :cy="u.svgFocusY" r="11" fill="#9E2F26" />
            <text
              :x="u.svgFocusX"
              :y="u.svgFocusY + 3.5"
              text-anchor="middle"
              fill="#FDFCF9"
              font-family="IBM Plex Mono, monospace"
              font-size="10"
              font-weight="600"
            >
              {{ u.visitSequence }}
            </text>
          </g>
          <text x="490" y="374" text-anchor="middle" fill="#9E2F26" font-family="IBM Plex Mono, monospace" font-size="9.5" letter-spacing="0.9">
            OPTIMAL 08:30 LOOP: PIT 1 EAST (1) → PIT 1 WEST (2) → PIT 3 (3) → PIT 2 CASES (4) → LISHAN SHUTTLE (5)
          </text>
        </g>
      </svg>
    </div>

    <!-- Step Controls -->
    <div class="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-5 py-3.5 sm:px-6">
      <p class="editorial-eyebrow text-[var(--ink-secondary)]">
        CLICK ANY VAULT ABOVE OR STEP THROUGH THE 5-STAGE SEQUENCE
      </p>
      <div class="flex items-center gap-2">
        <button
          type="button"
          class="cursor-pointer border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-[11px] uppercase transition-colors hover:border-[var(--ink-primary)] disabled:cursor-not-allowed disabled:opacity-40"
          :disabled="activeIndex <= 0"
          @click="stepUnit(-1)"
        >
          ← Prev Vault
        </button>
        <button
          type="button"
          class="cursor-pointer border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-[11px] uppercase transition-colors hover:border-[var(--ink-primary)] disabled:cursor-not-allowed disabled:opacity-40"
          :disabled="activeIndex >= TERRACOTTA_VAULT_UNITS.length - 1"
          @click="stepUnit(1)"
        >
          Next Vault →
        </button>
      </div>
    </div>

    <!-- Active Vault Dossier + 5-Step Selector -->
    <div class="grid border-t border-[var(--border-hairline)] lg:grid-cols-12">
      <div class="space-y-4 p-6 lg:col-span-7 lg:border-r lg:border-[var(--border-hairline)]">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="editorial-eyebrow text-[var(--accent-seal)]">
            {{ activeUnit.pitLabel }} · STEP {{ activeUnit.visitSequence }} OF 5
          </span>
          <span class="editorial-eyebrow text-[var(--accent-pine)]">
            {{ activeUnit.estimatedFigures }}
          </span>
        </div>

        <div class="space-y-1">
          <h3 class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
            {{ activeUnit.name }}
          </h3>
          <p class="font-mono text-xs text-[var(--ink-secondary)]">
            {{ activeUnit.chineseName }} · {{ activeUnit.formationRole }}
          </p>
        </div>

        <p class="text-base leading-relaxed text-[var(--ink-primary)]">
          {{ activeUnit.archaeologicalNote }}
        </p>

        <div class="border-l-2 border-l-[var(--accent-pine)] bg-[var(--bg-canvas)] px-4 py-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
          <strong class="font-mono text-[11px] font-medium tracking-[0.12em] text-[var(--accent-pine)] uppercase">
            Anti-Crowd Tactic ·
          </strong>
          {{ activeUnit.antiCrowdTactic }}
        </div>
      </div>

      <ol class="divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)] lg:col-span-5 lg:border-t-0">
        <li v-for="unit in TERRACOTTA_VAULT_UNITS" :key="unit.id">
          <button
            type="button"
            class="flex w-full cursor-pointer items-baseline justify-between gap-3 px-5 py-3.5 text-left transition-colors"
            :class="
              activeUnit.id === unit.id
                ? 'bg-[var(--accent-seal-soft)] text-[var(--accent-seal)]'
                : 'bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:bg-[var(--bg-canvas)]'
            "
            @click="selectUnit(unit)"
          >
            <span class="flex items-baseline gap-3">
              <span class="font-mono text-[11px]" :class="activeUnit.id === unit.id ? 'text-[var(--accent-seal)]' : 'text-[var(--ink-secondary)]'">
                {{ unit.order }}
              </span>
              <span class="font-serif text-base font-normal">{{ unit.name }}</span>
            </span>
            <span class="font-mono text-[11px] text-[var(--ink-secondary)]">
              {{ unit.recommendedMinutes }}m
            </span>
          </button>
        </li>
      </ol>
    </div>
  </section>
</template>
