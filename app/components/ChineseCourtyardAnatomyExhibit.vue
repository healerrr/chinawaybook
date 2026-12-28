<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  DOUGONG_ELEMENTS,
  SIHEYUAN_ZONES,
  getAnatomyNodeByIndex,
  getAnatomyNodesForView,
  type AnatomyViewMode,
} from '~/utils/exhibits/chinese-courtyard-anatomy'

const activeView = ref<AnatomyViewMode>('siheyuan')
const activeIndex = ref<number>(4) // Start on Main Hall (Zhengfang) in Siheyuan view
const soundEnabled = ref<boolean>(false)

const currentNodes = computed(() => getAnatomyNodesForView(activeView.value))
const activeNode = computed(() => getAnatomyNodeByIndex(activeView.value, activeIndex.value))

function playWoodChime(freqHz: number) {
  if (!soundEnabled.value || typeof window === 'undefined') {
    return
  }
  const AudioCtx = window.AudioContext || (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!AudioCtx) {
    return
  }
  try {
    const ctx = new AudioCtx()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(freqHz, ctx.currentTime)
    osc.frequency.exponentialRampToValueAtTime(freqHz * 0.92, ctx.currentTime + 0.16)
    gain.gain.setValueAtTime(0.06, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.22)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start()
    osc.stop(ctx.currentTime + 0.24)
    setTimeout(() => ctx.close().catch(() => {}), 300)
  }
  catch {
    // Ignore audio context restrictions
  }
}

function switchView(view: AnatomyViewMode) {
  activeView.value = view
  activeIndex.value = view === 'siheyuan' ? 4 : 2 // Default to Main Hall or Interlocking Gong
  playWoodChime(activeNode.value.chimeHz)
}

function selectNode(index: number) {
  const list = currentNodes.value
  const clamped = Math.max(0, Math.min(list.length - 1, index))
  activeIndex.value = clamped
  playWoodChime(list[clamped]!.chimeHz)
}

function stepNode(delta: number) {
  const list = currentNodes.value
  const next = (activeIndex.value + delta + list.length) % list.length
  selectNode(next)
}

function onStageKeydown(event: KeyboardEvent) {
  if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
    event.preventDefault()
    stepNode(1)
  }
  else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
    event.preventDefault()
    stepNode(-1)
  }
}

function isSelected(id: string): boolean {
  return activeNode.value.id === id
}
</script>

<template>
  <section
    aria-labelledby="courtyard-exhibit-heading"
    tabindex="0"
    class="exhibition-card overflow-hidden bg-[var(--bg-surface)] focus:outline-1 focus:outline-[var(--accent-seal)]"
    @keydown="onStageKeydown"
  >
    <!-- Header Bar with Dual Architectural View Switcher -->
    <div class="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] px-5 py-4 sm:px-7">
      <div class="space-y-1">
        <p class="editorial-eyebrow text-[var(--accent-seal)]">
          INTERACTIVE EXHIBIT 06 · ARCHITECTURAL ANATOMY PLATE
        </p>
        <h2 id="courtyard-exhibit-heading" class="font-serif text-xl font-normal text-[var(--ink-primary)] sm:text-2xl">
          {{ activeView === 'siheyuan' ? 'Beijing Siheyuan — Three-Bay Courtyard Plan' : 'Dou-Gong — Interlocking Timber Bracket Section' }}
        </h2>
      </div>

      <div class="flex flex-wrap items-center gap-2 shrink-0">
        <div role="group" aria-label="Switch architectural view" class="inline-flex border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          <button
            type="button"
            class="cursor-pointer px-3.5 py-1.5 font-mono text-[11px] tracking-[0.12em] uppercase transition-colors"
            :class="
              activeView === 'siheyuan'
                ? 'bg-[var(--accent-seal)] text-[var(--bg-surface)]'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            "
            :aria-pressed="activeView === 'siheyuan'"
            @click="switchView('siheyuan')"
          >
            01 · Siheyuan Plan
          </button>
          <button
            type="button"
            class="cursor-pointer border-l border-[var(--border-hairline)] px-3.5 py-1.5 font-mono text-[11px] tracking-[0.12em] uppercase transition-colors"
            :class="
              activeView === 'dougong'
                ? 'bg-[var(--accent-seal)] text-[var(--bg-surface)]'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            "
            :aria-pressed="activeView === 'dougong'"
            @click="switchView('dougong')"
          >
            02 · Dou-Gong Section
          </button>
        </div>

        <button
          type="button"
          class="cursor-pointer border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-[11px] tracking-[0.12em] uppercase transition-colors"
          :class="soundEnabled ? 'border-[var(--accent-pine)] text-[var(--accent-pine)]' : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'"
          :aria-pressed="soundEnabled"
          @click="soundEnabled = !soundEnabled"
        >
          Chime: {{ soundEnabled ? 'On' : 'Muted' }}
        </button>
      </div>
    </div>

    <!-- Main 12-Col Architectural Stage + Inspector Drawer -->
    <div class="grid lg:grid-cols-12">
      <!-- Left 8 Cols: Crisp V&A Vector Plate -->
      <div class="border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 sm:p-6 lg:col-span-8 lg:border-r lg:border-b-0">
        <!-- VIEW A: SIHEYUAN COURTYARD PLAN SVG -->
        <svg
          v-if="activeView === 'siheyuan'"
          viewBox="0 0 760 520"
          class="h-auto w-full"
          role="img"
          aria-label="Interactive architectural plan of a traditional Beijing Siheyuan courtyard house with six clickable spatial zones"
        >
          <!-- Paper Frame & Coordinate Grid -->
          <rect x="10" y="10" width="740" height="500" fill="#F6F3EC" stroke="#CFC7B8" stroke-width="1.2" />
          <g stroke="#E5DFD3" stroke-width="0.8">
            <line x1="140" y1="10" x2="140" y2="510" />
            <line x1="260" y1="10" x2="260" y2="510" />
            <line x1="380" y1="10" x2="380" y2="510" />
            <line x1="500" y1="10" x2="500" y2="510" />
            <line x1="620" y1="10" x2="620" y2="510" />
            <line x1="10" y1="120" x2="750" y2="120" />
            <line x1="10" y1="260" x2="750" y2="260" />
            <line x1="10" y1="400" x2="750" y2="400" />
          </g>

          <!-- North Compass & Solar Arc Indicator -->
          <g fill="#575B5A" font-family="IBM Plex Mono, Consolas, monospace" font-size="10" letter-spacing="1.2">
            <text x="28" y="34" fill="#264540">NORTH · WINTER WINDBREAK</text>
            <text x="732" y="34" text-anchor="end">SCALE 1:200 · BEIJING 39.9°N</text>
            <text x="380" y="498" text-anchor="middle" fill="#9E2F26">SOUTH · HUTONG LANE &amp; WINTER SOLAR EXPOSURE</text>
          </g>

          <!-- Central North-South Symmetry Spine -->
          <line x1="380" y1="46" x2="380" y2="472" stroke="#9E2F26" stroke-width="1" stroke-dasharray="4 4" stroke-opacity="0.55" />

          <!-- Compound Perimeter Wall -->
          <rect x="148" y="54" width="464" height="414" fill="#FDFCF9" stroke="#181A1B" stroke-width="2" />

          <!-- 06: Rear Hall (Houzhaofang) & Flanking Side Wings (Xiangfang) -->
          <g class="cursor-pointer" @click="selectNode(5)">
            <!-- Rear Hall -->
            <rect
              x="162"
              y="64"
              width="436"
              height="42"
              :fill="isSelected('xiangfang-houzhaofang') ? '#9E2F26' : '#ECE7DC'"
              :fill-opacity="isSelected('xiangfang-houzhaofang') ? 0.22 : 0.85"
              :stroke="isSelected('xiangfang-houzhaofang') ? '#9E2F26' : '#181A1B'"
              :stroke-width="isSelected('xiangfang-houzhaofang') ? 2 : 1.2"
            />
            <!-- West Side Wing -->
            <rect
              x="162"
              y="224"
              width="86"
              height="118"
              :fill="isSelected('xiangfang-houzhaofang') ? '#9E2F26' : '#ECE7DC'"
              :fill-opacity="isSelected('xiangfang-houzhaofang') ? 0.22 : 0.85"
              :stroke="isSelected('xiangfang-houzhaofang') ? '#9E2F26' : '#181A1B'"
              :stroke-width="isSelected('xiangfang-houzhaofang') ? 2 : 1.2"
            />
            <!-- East Side Wing -->
            <rect
              x="512"
              y="224"
              width="86"
              height="118"
              :fill="isSelected('xiangfang-houzhaofang') ? '#9E2F26' : '#ECE7DC'"
              :fill-opacity="isSelected('xiangfang-houzhaofang') ? 0.22 : 0.85"
              :stroke="isSelected('xiangfang-houzhaofang') ? '#9E2F26' : '#181A1B'"
              :stroke-width="isSelected('xiangfang-houzhaofang') ? 2 : 1.2"
            />
            <text x="380" y="89" text-anchor="middle" fill="#181A1B" font-family="IBM Plex Mono, Consolas, monospace" font-size="10.5">
              06 · REAR HALL (HOUZHAOFANG)
            </text>
            <text x="205" y="286" text-anchor="middle" fill="#181A1B" font-family="IBM Plex Mono, Consolas, monospace" font-size="9.5">
              WEST WING
            </text>
            <text x="555" y="286" text-anchor="middle" fill="#181A1B" font-family="IBM Plex Mono, Consolas, monospace" font-size="9.5">
              EAST WING
            </text>
          </g>

          <!-- 05: South-Facing Main Hall (Zhengfang) -->
          <g class="cursor-pointer" @click="selectNode(4)">
            <!-- Flanking Ear Rooms -->
            <rect x="172" y="138" width="52" height="58" fill="#F6F3EC" stroke="#575B5A" stroke-width="1" />
            <rect x="536" y="138" width="52" height="58" fill="#F6F3EC" stroke="#575B5A" stroke-width="1" />
            <!-- Main 3-Bay Hall -->
            <rect
              x="224"
              y="124"
              width="312"
              height="76"
              :fill="isSelected('zhengfang') ? '#9E2F26' : '#264540'"
              :fill-opacity="isSelected('zhengfang') ? 0.24 : 0.14"
              :stroke="isSelected('zhengfang') ? '#9E2F26' : '#181A1B'"
              :stroke-width="isSelected('zhengfang') ? 2.2 : 1.5"
            />
            <!-- Column dots inside Main Hall -->
            <g fill="#181A1B">
              <circle cx="256" cy="196" r="2.5" />
              <circle cx="338" cy="196" r="2.5" />
              <circle cx="422" cy="196" r="2.5" />
              <circle cx="504" cy="196" r="2.5" />
            </g>
            <!-- Stone Entry Steps -->
            <rect x="352" y="200" width="56" height="12" fill="#FDFCF9" stroke="#575B5A" stroke-width="1" />
            <text x="380" y="158" text-anchor="middle" fill="#181A1B" font-family="Georgia, serif" font-size="14">
              05 · Main Hall (Zhengfang)
            </text>
            <text x="380" y="177" text-anchor="middle" fill="#264540" font-family="IBM Plex Mono, Consolas, monospace" font-size="9.5" letter-spacing="1">
              FACES DUE SOUTH · WINTER SOLAR GAIN
            </text>
          </g>

          <!-- Central Open Courtyard Garden + Tree Canopies -->
          <rect x="262" y="224" width="236" height="118" fill="#F6F3EC" stroke="#DDD7CA" stroke-width="1" stroke-dasharray="3 3" />
          <circle cx="294" cy="278" r="16" fill="#264540" fill-opacity="0.11" stroke="#264540" stroke-width="1" />
          <circle cx="466" cy="278" r="16" fill="#264540" fill-opacity="0.11" stroke="#264540" stroke-width="1" />
          <text x="380" y="282" text-anchor="middle" fill="#575B5A" font-family="IBM Plex Mono, Consolas, monospace" font-size="9.5" letter-spacing="1.2">
            INNER SKY COURT
          </text>

          <!-- 04: Festooned Inner Gate (Chuihuamen) -->
          <g class="cursor-pointer" @click="selectNode(3)">
            <line x1="162" y1="362" x2="342" y2="362" stroke="#181A1B" stroke-width="1.5" />
            <line x1="418" y1="362" x2="598" y2="362" stroke="#181A1B" stroke-width="1.5" />
            <rect
              x="342"
              y="346"
              width="76"
              height="32"
              :fill="isSelected('chuihuamen') ? '#9E2F26' : '#FDFCF9'"
              :fill-opacity="isSelected('chuihuamen') ? 0.25 : 1"
              :stroke="isSelected('chuihuamen') ? '#9E2F26' : '#181A1B'"
              :stroke-width="isSelected('chuihuamen') ? 2.2 : 1.5"
            />
            <text x="380" y="366" text-anchor="middle" fill="#181A1B" font-family="IBM Plex Mono, Consolas, monospace" font-size="9.5">
              04 · GATE
            </text>
          </g>

          <!-- 03: Outer Court & Reverse Hall (Daozuofang) -->
          <g class="cursor-pointer" @click="selectNode(2)">
            <rect
              x="162"
              y="412"
              width="342"
              height="46"
              :fill="isSelected('outer-court') ? '#9E2F26' : '#ECE7DC'"
              :fill-opacity="isSelected('outer-court') ? 0.22 : 0.85"
              :stroke="isSelected('outer-court') ? '#9E2F26' : '#181A1B'"
              :stroke-width="isSelected('outer-court') ? 2 : 1.2"
            />
            <text x="333" y="439" text-anchor="middle" fill="#181A1B" font-family="IBM Plex Mono, Consolas, monospace" font-size="10">
              03 · OUTER REVERSE HALL (DAOZUOFANG)
            </text>
          </g>

          <!-- 02: Screen Wall (Yingbi) -->
          <g class="cursor-pointer" @click="selectNode(1)">
            <rect
              x="518"
              y="386"
              width="72"
              height="14"
              :fill="isSelected('yingbi-screen-wall') ? '#9E2F26' : '#264540'"
              :stroke="isSelected('yingbi-screen-wall') ? '#181A1B' : '#264540'"
              stroke-width="1.2"
            />
            <text x="554" y="378" text-anchor="middle" fill="#264540" font-family="IBM Plex Mono, Consolas, monospace" font-size="9.5">
              02 · YINGBI
            </text>
          </g>

          <!-- 01: Southeast Entry Gate (Da Men) -->
          <g class="cursor-pointer" @click="selectNode(0)">
            <rect
              x="524"
              y="430"
              width="62"
              height="38"
              :fill="isSelected('southeast-gate') ? '#9E2F26' : '#FDFCF9'"
              :fill-opacity="isSelected('southeast-gate') ? 0.28 : 1"
              :stroke="isSelected('southeast-gate') ? '#9E2F26' : '#181A1B'"
              :stroke-width="isSelected('southeast-gate') ? 2.2 : 1.5"
            />
            <text x="555" y="453" text-anchor="middle" fill="#181A1B" font-family="IBM Plex Mono, Consolas, monospace" font-size="9.5">
              01 · ENTRY
            </text>
          </g>

          <!-- Entry Path Arrow (Deflected by Screen Wall; breaks cleanly around Entry Gate box) -->
          <path
            d="M 555 478 L 555 468 M 555 430 L 555 408 L 494 408 L 494 388 L 380 388 L 380 378"
            fill="none"
            stroke="#9E2F26"
            stroke-width="1.6"
            stroke-dasharray="4 3"
          />
          <circle cx="555" cy="478" r="3.5" fill="#9E2F26" />
        </svg>

        <!-- VIEW B: DOU-GONG TIMBER BRACKET CROSS-SECTION SVG -->
        <svg
          v-else
          viewBox="0 0 760 520"
          class="h-auto w-full"
          role="img"
          aria-label="Interactive architectural cross-section of a nail-free Chinese Dou-Gong timber bracket set with five clickable load-path components"
        >
          <!-- Paper Frame & Elevation Grid -->
          <rect x="10" y="10" width="740" height="500" fill="#F6F3EC" stroke="#CFC7B8" stroke-width="1.2" />
          <g stroke="#E5DFD3" stroke-width="0.8">
            <line x1="160" y1="10" x2="160" y2="510" />
            <line x1="340" y1="10" x2="340" y2="510" />
            <line x1="520" y1="10" x2="520" y2="510" />
            <line x1="10" y1="140" x2="750" y2="140" />
            <line x1="10" y1="280" x2="750" y2="280" />
            <line x1="10" y1="420" x2="750" y2="420" />
          </g>

          <g fill="#575B5A" font-family="IBM Plex Mono, Consolas, monospace" font-size="10" letter-spacing="1.2">
            <text x="28" y="34" fill="#264540">EXTERIOR OVERHANGING EAVE</text>
            <text x="732" y="34" text-anchor="end">INTERIOR HALL BAY · ZERO NAILS</text>
          </g>

          <!-- Vertical Column Center Axis -->
          <line x1="410" y1="48" x2="410" y2="482" stroke="#9E2F26" stroke-width="1" stroke-dasharray="4 4" stroke-opacity="0.55" />

          <!-- 05: Roof Slope, Ceramic Tile Deck & Purlins (Lin & Tiaoyan) -->
          <g class="cursor-pointer" @click="selectNode(4)">
            <path
              d="M 64 218 Q 220 176 420 104 L 680 60 L 680 96 L 428 138 Q 238 206 86 244 Z"
              :fill="isSelected('purlin-eave') ? '#9E2F26' : '#C69C53'"
              :fill-opacity="isSelected('purlin-eave') ? 0.32 : 0.34"
              :stroke="isSelected('purlin-eave') ? '#9E2F26' : '#181A1B'"
              :stroke-width="isSelected('purlin-eave') ? 2.2 : 1.5"
            />
            <!-- Circular Purlin Sections -->
            <circle cx="148" cy="214" r="14" fill="#FDFCF9" stroke="#181A1B" stroke-width="1.5" />
            <circle cx="290" cy="168" r="14" fill="#FDFCF9" stroke="#181A1B" stroke-width="1.5" />
            <circle cx="442" cy="118" r="15" fill="#FDFCF9" stroke="#181A1B" stroke-width="1.5" />
            <text x="172" y="96" fill="#181A1B" font-family="IBM Plex Mono, Consolas, monospace" font-size="10.5">
              05 · PURLIN &amp; TILED EAVE
            </text>
            <line x1="348" y1="92" x2="412" y2="108" stroke="#575B5A" stroke-width="1" />
          </g>

          <!-- 04: Diagonal Lever Arm (Ang) -->
          <g class="cursor-pointer" @click="selectNode(3)">
            <polygon
              points="158,244 172,226 594,142 594,166 184,254"
              :fill="isSelected('ang-lever') ? '#9E2F26' : '#264540'"
              :fill-opacity="isSelected('ang-lever') ? 0.82 : 0.28"
              :stroke="isSelected('ang-lever') ? '#181A1B' : '#264540'"
              stroke-width="1.6"
            />
            <text x="546" y="192" fill="#264540" font-family="IBM Plex Mono, Consolas, monospace" font-size="10.5">
              04 · ANG LEVER (SEESAW)
            </text>
          </g>

          <!-- 03: Interlocking Stepped Bracket Arms (Gong) -->
          <g class="cursor-pointer" @click="selectNode(2)">
            <!-- Upper Gong Tier -->
            <rect
              x="236"
              y="222"
              width="348"
              height="24"
              :fill="isSelected('hua-gong') ? '#9E2F26' : '#ECE7DC'"
              :fill-opacity="isSelected('hua-gong') ? 0.30 : 0.95"
              :stroke="isSelected('hua-gong') ? '#9E2F26' : '#181A1B'"
              :stroke-width="isSelected('hua-gong') ? 2.2 : 1.4"
            />
            <!-- Middle Gong Tier -->
            <rect
              x="284"
              y="254"
              width="252"
              height="24"
              :fill="isSelected('hua-gong') ? '#9E2F26' : '#ECE7DC'"
              :fill-opacity="isSelected('hua-gong') ? 0.30 : 0.95"
              :stroke="isSelected('hua-gong') ? '#9E2F26' : '#181A1B'"
              :stroke-width="isSelected('hua-gong') ? 2.2 : 1.4"
            />
            <!-- Small intermediate Dou blocks -->
            <rect x="252" y="208" width="24" height="14" fill="#FDFCF9" stroke="#181A1B" stroke-width="1.2" />
            <rect x="398" y="208" width="24" height="14" fill="#FDFCF9" stroke="#181A1B" stroke-width="1.2" />
            <rect x="544" y="208" width="24" height="14" fill="#FDFCF9" stroke="#181A1B" stroke-width="1.2" />
            <rect x="300" y="242" width="24" height="12" fill="#FDFCF9" stroke="#181A1B" stroke-width="1.2" />
            <rect x="496" y="242" width="24" height="12" fill="#FDFCF9" stroke="#181A1B" stroke-width="1.2" />
            <text x="122" y="272" fill="#181A1B" font-family="IBM Plex Mono, Consolas, monospace" font-size="10.5">
              03 · GONG ARMS
            </text>
            <line x1="224" y1="266" x2="280" y2="266" stroke="#575B5A" stroke-width="1" />
          </g>

          <!-- 02: Bearing Cap Block (Ludou) -->
          <g class="cursor-pointer" @click="selectNode(1)">
            <polygon
              points="360,278 460,278 448,314 372,314"
              :fill="isSelected('lu-dou') ? '#9E2F26' : '#9E2F26'"
              :fill-opacity="isSelected('lu-dou') ? 0.85 : 0.25"
              stroke="#181A1B"
              :stroke-width="isSelected('lu-dou') ? 2.2 : 1.5"
            />
            <text x="484" y="300" fill="#181A1B" font-family="IBM Plex Mono, Consolas, monospace" font-size="10.5">
              02 · LUDOU CAP BLOCK
            </text>
            <line x1="454" y1="296" x2="478" y2="296" stroke="#575B5A" stroke-width="1" />
          </g>

          <!-- 01: Timber Column & Unbolted Stone Plinth (Zhu & Zhuchu) -->
          <g class="cursor-pointer" @click="selectNode(0)">
            <!-- Architrave beam -->
            <rect x="446" y="314" width="224" height="32" fill="#ECE7DC" stroke="#181A1B" stroke-width="1.3" />
            <!-- Timber Column Shaft -->
            <rect
              x="374"
              y="314"
              width="72"
              height="130"
              :fill="isSelected('column-e-fang') ? '#9E2F26' : '#9E2F26'"
              :fill-opacity="isSelected('column-e-fang') ? 0.34 : 0.16"
              :stroke="isSelected('column-e-fang') ? '#9E2F26' : '#181A1B'"
              :stroke-width="isSelected('column-e-fang') ? 2.2 : 1.5"
            />
            <!-- Stone Plinth (Unbolted Base Isolation) -->
            <polygon
              points="356,444 464,444 476,472 344,472"
              :fill="isSelected('column-e-fang') ? '#264540' : '#DDD7CA'"
              :fill-opacity="isSelected('column-e-fang') ? 0.3 : 0.9"
              stroke="#181A1B"
              stroke-width="1.5"
            />
            <line x1="210" y1="472" x2="670" y2="472" stroke="#181A1B" stroke-width="2" />
            <text x="492" y="458" fill="#181A1B" font-family="IBM Plex Mono, Consolas, monospace" font-size="10.5">
              01 · COLUMN ON STONE PLINTH (UNBOLTED)
            </text>
          </g>

          <!-- Downward Gravity Load Arrows -->
          <g stroke="#9E2F26" stroke-width="1.2" fill="none" stroke-opacity="0.75">
            <path d="M 148 232 L 148 260" />
            <path d="M 410 142 L 410 202" />
            <path d="M 410 326 L 410 434" />
          </g>
        </svg>

        <!-- Bottom Node Stepper Strip -->
        <div class="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4">
          <div class="flex flex-wrap gap-1.5">
            <button
              v-for="(node, idx) in currentNodes"
              :key="node.id"
              type="button"
              class="cursor-pointer border px-2.5 py-1 font-mono text-[11px] transition-colors"
              :class="
                activeIndex === idx
                  ? 'border-[var(--accent-seal)] bg-[var(--accent-seal)] text-[var(--bg-surface)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
              "
              @click="selectNode(idx)"
            >
              {{ node.index }} · {{ node.pinyin }}
            </button>
          </div>

          <div class="flex items-center gap-2">
            <button
              type="button"
              class="cursor-pointer border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-xs text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-seal)]"
              aria-label="Previous architectural element"
              @click="stepNode(-1)"
            >
              ← Prev
            </button>
            <button
              type="button"
              class="cursor-pointer border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-xs text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-seal)]"
              aria-label="Next architectural element"
              @click="stepNode(1)"
            >
              Next →
            </button>
          </div>
        </div>
      </div>

      <!-- Right 4 Cols: Museum Dossier Card -->
      <div class="flex flex-col justify-between space-y-6 p-5 sm:p-6 lg:col-span-4">
        <div class="space-y-4">
          <div class="flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
            <span class="editorial-eyebrow text-[var(--accent-seal)]">
              NODE {{ activeNode.index }} / {{ String(currentNodes.length).padStart(2, '0') }}
            </span>
            <span class="editorial-eyebrow text-[var(--accent-pine)]">
              {{ activeNode.roleBadge }}
            </span>
          </div>

          <div class="space-y-1">
            <h3 class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
              {{ activeNode.name }}
            </h3>
            <p class="font-mono text-xs tracking-[0.12em] text-[var(--ink-secondary)]">
              {{ activeNode.pinyin }} · {{ activeNode.chinese }}
            </p>
          </div>

          <div class="border-y border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5">
            <p class="font-mono text-[10px] tracking-[0.14em] text-[var(--ink-secondary)] uppercase">
              STRUCTURAL SPECIFICATION
            </p>
            <p class="mt-0.5 font-mono text-xs font-medium text-[var(--accent-pine)]">
              {{ activeNode.structuralMetric }}
            </p>
          </div>

          <p class="text-sm leading-relaxed text-[var(--ink-primary)]">
            {{ activeNode.summary }}
          </p>

          <div class="border-l-2 border-l-[var(--accent-seal)] bg-[var(--bg-canvas)] p-3.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
            <p class="font-mono text-[10px] tracking-[0.14em] text-[var(--accent-seal)] uppercase">
              FIELD OBSERVATION TIP
            </p>
            <p class="mt-1">
              {{ activeNode.fieldObservation }}
            </p>
          </div>
        </div>

        <p class="border-t border-[var(--border-hairline)] pt-4 font-mono text-[10px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
          KEYBOARD: ← / → TO STEP · {{ SIHEYUAN_ZONES.length }} COURTYARD ZONES · {{ DOUGONG_ELEMENTS.length }} BRACKET LAYERS
        </p>
      </div>
    </div>
  </section>
</template>
