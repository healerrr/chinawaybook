<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  CHINA_CORRIDOR_HUBS,
  CHINA_CORRIDOR_LEGS,
  CORRIDOR_FILTERS,
  getHubById,
  isHubActiveInFilter,
  isLegActiveInFilter,
  type CorridorFilterId,
} from '~/utils/exhibits/china-corridor-map'

const activeFilter = ref<CorridorFilterId>('all')
const activeHubId = ref<string>('beijing')

const selectedHub = computed(() => getHubById(activeHubId.value))
const activeFilterMeta = computed(() => CORRIDOR_FILTERS.find(f => f.id === activeFilter.value)!)

function setFilter(filter: CorridorFilterId) {
  activeFilter.value = filter
  if (!isHubActiveInFilter(selectedHub.value, filter)) {
    const firstActive = CHINA_CORRIDOR_HUBS.find(hub => isHubActiveInFilter(hub, filter))
    if (firstActive) {
      activeHubId.value = firstActive.id
    }
  }
}

function getLegCoords(fromId: string, toId: string) {
  const from = getHubById(fromId)
  const to = getHubById(toId)
  return {
    x1: from.svgX,
    y1: from.svgY,
    x2: to.svgX,
    y2: to.svgY,
    mx: (from.svgX + to.svgX) / 2,
    my: (from.svgY + to.svgY) / 2,
  }
}
</script>

<template>
  <section
    aria-labelledby="china-corridor-map-heading"
    class="exhibition-card overflow-hidden bg-[var(--bg-surface)]"
  >
    <!-- Header Bar + Route Filter Switcher -->
    <div class="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] px-5 py-4 sm:px-7">
      <div class="space-y-1">
        <p class="editorial-eyebrow text-[var(--accent-seal)]">
          ARCHIVAL CORRIDOR ATLAS · ZERO-WEBGL SVG CARTOGRAPHY
        </p>
        <h2 id="china-corridor-map-heading" class="font-serif text-xl font-normal text-[var(--ink-primary)] sm:text-2xl">
          How China’s Seven Core Travel Hubs Connect by Rail
        </h2>
      </div>

      <div role="group" aria-label="Filter corridor route" class="flex flex-wrap gap-1.5 shrink-0">
        <button
          v-for="item in CORRIDOR_FILTERS"
          :key="item.id"
          type="button"
          class="cursor-pointer border px-3 py-1.5 font-mono text-[11px] tracking-[0.1em] uppercase transition-colors"
          :class="
            activeFilter === item.id
              ? 'border-[var(--accent-seal)] bg-[var(--accent-seal)] text-[var(--bg-surface)]'
              : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
          "
          :aria-pressed="activeFilter === item.id"
          @click="setFilter(item.id)"
        >
          {{ item.label }}
        </button>
      </div>
    </div>

    <!-- 12-Col Map + Selected Hub Dispatch Panel -->
    <div class="grid lg:grid-cols-12">
      <!-- Left 8 Cols: Paper Cartographic SVG -->
      <div class="border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 sm:p-6 lg:col-span-8 lg:border-r lg:border-b-0">
        <svg
          viewBox="0 0 760 480"
          class="h-auto w-full"
          role="img"
          aria-label="Interactive archival map of eastern and central China showing high-speed rail links among Beijing, Xi'an, Chengdu, Zhangjiajie, Guilin, Suzhou, Shanghai, and Hong Kong"
        >
          <rect x="8" y="8" width="744" height="464" fill="#F6F3EC" stroke="#CFC7B8" stroke-width="1.2" />

          <!-- Latitude / Longitude Graticule -->
          <g stroke="#E4DDD0" stroke-width="0.85">
            <line x1="160" y1="8" x2="160" y2="472" />
            <line x1="320" y1="8" x2="320" y2="472" />
            <line x1="480" y1="8" x2="480" y2="472" />
            <line x1="640" y1="8" x2="640" y2="472" />
            <line x1="8" y1="112" x2="752" y2="112" />
            <line x1="8" y1="220" x2="752" y2="220" />
            <line x1="8" y1="328" x2="752" y2="328" />
            <line x1="8" y1="432" x2="752" y2="432" />
          </g>

          <!-- Graticule Coordinate Labels -->
          <g fill="#575B5A" font-family="IBM Plex Mono, Consolas, monospace" font-size="9.5" letter-spacing="1">
            <text x="18" y="106">40°N</text>
            <text x="18" y="214">34°N</text>
            <text x="18" y="322">28°N</text>
            <text x="18" y="426">22°N</text>
            <text x="160" y="26" text-anchor="middle">100°E</text>
            <text x="320" y="26" text-anchor="middle">108°E</text>
            <text x="480" y="26" text-anchor="middle">116°E</text>
            <text x="640" y="26" text-anchor="middle">122°E</text>
          </g>

          <!-- Minimalist Archival Eastern/Central China Mainland & Coastline Silhouette -->
          <path
            d="M 86 64 L 580 56 L 636 86 L 604 128 L 560 132 L 582 158 L 638 168 L 598 206 L 614 242 L 648 278 L 636 318 L 600 364 L 542 416 L 478 446 L 418 456 L 354 446 L 288 430 L 180 412 L 106 346 L 76 238 Z"
            fill="#ECE7DC"
            fill-opacity="0.72"
            stroke="#CFC7B8"
            stroke-width="1.2"
          />

          <!-- Stylized Yellow & Yangtze River Traces (Subtle Cartographic Reference) -->
          <path
            d="M 160 198 Q 280 218 390 196 Q 480 184 568 158"
            fill="none"
            stroke="#264540"
            stroke-opacity="0.22"
            stroke-width="1.2"
          />
          <path
            d="M 140 286 Q 260 302 396 286 Q 510 278 634 274"
            fill="none"
            stroke="#264540"
            stroke-opacity="0.28"
            stroke-width="1.4"
          />
          <text x="738" y="194" text-anchor="end" fill="#575B5A" font-family="IBM Plex Mono, Consolas, monospace" font-size="9" letter-spacing="1.4">
            EAST CHINA SEA
          </text>
          <text x="738" y="424" text-anchor="end" fill="#575B5A" font-family="IBM Plex Mono, Consolas, monospace" font-size="9" letter-spacing="1.4">
            SOUTH CHINA SEA
          </text>

          <!-- Corridor Rail & Hybrid Flight Connections -->
          <g v-for="leg in CHINA_CORRIDOR_LEGS" :key="leg.id">
            <line
              :x1="getLegCoords(leg.from, leg.to).x1"
              :y1="getLegCoords(leg.from, leg.to).y1"
              :x2="getLegCoords(leg.from, leg.to).x2"
              :y2="getLegCoords(leg.from, leg.to).y2"
              :stroke="isLegActiveInFilter(leg, activeFilter) ? (leg.mode === 'rail' ? '#9E2F26' : '#264540') : '#CFC7B8'"
              :stroke-width="isLegActiveInFilter(leg, activeFilter) ? 2.2 : 1.1"
              :stroke-dasharray="leg.mode === 'flight' ? '5 4' : undefined"
              :stroke-opacity="isLegActiveInFilter(leg, activeFilter) ? 0.9 : 0.45"
            />
          </g>

          <!-- Interactive Hub Nodes -->
          <g
            v-for="hub in CHINA_CORRIDOR_HUBS"
            :key="hub.id"
            class="cursor-pointer"
            @click="activeHubId = hub.id"
          >
            <!-- Outer Selection Halo -->
            <circle
              v-if="activeHubId === hub.id"
              :cx="hub.svgX"
              :cy="hub.svgY"
              r="12"
              fill="#9E2F26"
              fill-opacity="0.14"
              stroke="#9E2F26"
              stroke-width="1.3"
            />
            <circle
              :cx="hub.svgX"
              :cy="hub.svgY"
              :r="activeHubId === hub.id ? 6 : 4.8"
              :fill="
                activeHubId === hub.id
                  ? '#9E2F26'
                  : isHubActiveInFilter(hub, activeFilter)
                    ? '#181A1B'
                    : '#A6A096'
              "
              stroke="#FDFCF9"
              stroke-width="1.5"
            />
            <text
              :x="hub.svgX + hub.labelDx"
              :y="hub.svgY + hub.labelDy"
              :text-anchor="hub.labelAnchor"
              :fill="
                activeHubId === hub.id
                  ? '#9E2F26'
                  : isHubActiveInFilter(hub, activeFilter)
                    ? '#181A1B'
                    : '#7A7670'
              "
              font-family="IBM Plex Mono, Consolas, monospace"
              :font-size="activeHubId === hub.id ? 11.5 : 10.5"
              :font-weight="activeHubId === hub.id ? '600' : '500'"
            >
              {{ hub.name.toUpperCase() }}
            </text>
          </g>

          <!-- Legend Strip -->
          <g transform="translate(26, 456)" font-family="IBM Plex Mono, Consolas, monospace" font-size="9.5" fill="#575B5A">
            <line x1="0" y1="-4" x2="22" y2="-4" stroke="#9E2F26" stroke-width="2.2" />
            <text x="28" y="0">HIGH-SPEED RAIL (300–350 KM/H)</text>
            <line x1="250" y1="-4" x2="272" y2="-4" stroke="#264540" stroke-width="2" stroke-dasharray="4 3" />
            <text x="278" y="0">SHORT HYBRID FLIGHT</text>
          </g>
        </svg>

        <!-- Quick City Selector Pills Below Map -->
        <div class="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--border-hairline)] pt-4">
          <button
            v-for="hub in CHINA_CORRIDOR_HUBS"
            :key="`btn-${hub.id}`"
            type="button"
            class="cursor-pointer border px-2.5 py-1 font-mono text-[11px] transition-colors"
            :class="
              activeHubId === hub.id
                ? 'border-[var(--accent-seal)] bg-[var(--accent-seal)] text-[var(--bg-surface)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
            "
            @click="activeHubId = hub.id"
          >
            {{ hub.name }}
          </button>
        </div>
      </div>

      <!-- Right 4 Cols: Hub Dossier Inspector -->
      <div class="flex flex-col justify-between space-y-6 p-5 sm:p-6 lg:col-span-4">
        <div class="space-y-4">
          <div class="flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
            <span class="editorial-eyebrow text-[var(--accent-seal)]">
              {{ selectedHub.coordinates }}
            </span>
            <span class="editorial-eyebrow text-[var(--accent-pine)]">
              {{ selectedHub.idealNights }}
            </span>
          </div>

          <div class="space-y-1">
            <h3 class="font-serif text-2xl font-normal text-[var(--ink-primary)]">
              {{ selectedHub.name }}
              <span class="ml-1 font-sans text-sm text-[var(--ink-secondary)]">{{ selectedHub.chinese }}</span>
            </h3>
            <p class="editorial-eyebrow text-[var(--ink-secondary)]">
              {{ selectedHub.region }}
            </p>
          </div>

          <p class="text-sm leading-relaxed text-[var(--ink-primary)]">
            {{ selectedHub.signatureHighlight }}
          </p>

          <dl class="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] text-xs">
            <div class="py-2.5">
              <dt class="editorial-eyebrow text-[var(--accent-pine)]">
                RAIL &amp; AIR CONNECTIONS
              </dt>
              <dd class="mt-1 leading-relaxed text-[var(--ink-primary)]">
                {{ selectedHub.railSummary }}
              </dd>
            </div>
            <div class="py-2.5">
              <dt class="editorial-eyebrow text-[var(--accent-pine)]">
                240-HOUR TRANSIT STATUS
              </dt>
              <dd class="mt-1 leading-relaxed text-[var(--ink-secondary)]">
                {{ selectedHub.transit240h }}
              </dd>
            </div>
          </dl>
        </div>

        <div class="space-y-2.5 border-t border-[var(--border-hairline)] pt-4">
          <NuxtLink
            v-if="selectedHub.landmarkPath"
            :to="selectedHub.landmarkPath"
            class="flex items-center justify-between border border-[var(--accent-seal)] bg-[var(--accent-seal)] px-4 py-2 text-xs font-semibold text-[var(--bg-surface)] transition-colors hover:bg-[var(--accent-seal-hover)]"
          >
            <span>{{ selectedHub.landmarkLabel }}</span>
            <span aria-hidden="true">→</span>
          </NuxtLink>

          <NuxtLink
            v-if="selectedHub.stayPath"
            :to="selectedHub.stayPath"
            class="flex items-center justify-between border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-pine)] hover:text-[var(--accent-pine)]"
          >
            <span>Where to Stay in {{ selectedHub.name }}</span>
            <span aria-hidden="true">→</span>
          </NuxtLink>

          <NuxtLink
            v-if="activeFilterMeta.routePath"
            :to="activeFilterMeta.routePath"
            class="editorial-link block pt-1 font-mono text-[11px] tracking-[0.1em] text-[var(--accent-pine)] uppercase"
          >
            Open {{ activeFilterMeta.label }} Blueprint →
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>
