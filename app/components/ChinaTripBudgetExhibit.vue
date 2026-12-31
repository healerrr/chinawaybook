<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useTripStack } from '~/composables/useTripStack'
import { trackEditorialEvent } from '~/utils/analytics'
import {
  BUDGET_CITIES,
  BUDGET_FX_CNY_PER_USD,
  BUDGET_MAX_DAYS,
  BUDGET_MAX_TRAVELERS,
  BUDGET_MIN_DAYS,
  BUDGET_MIN_TRAVELERS,
  BUDGET_SVG_BAR_WIDTH,
  BUDGET_TIERS,
  DEFAULT_BUDGET_CITIES,
  RAIL_CLASSES,
  calculateChinaTripBudget,
  type BudgetCityId,
  type BudgetTierId,
  type RailClassId,
} from '~/utils/exhibits/china-trip-budget'
import type { TripStackItem } from '~/utils/trip-stack'

const emit = defineEmits<{
  'update:tripStackItem': [item: TripStackItem]
  'update:selectedCities': [cities: BudgetCityId[]]
}>()

const { items: savedItems, addItem: saveTripItem, openDrawer } = useTripStack()
const route = useRoute()

const selectedTier = ref<BudgetTierId>('mid-range')
const days = ref<number>(10)
const travelers = ref<number>(2)
const selectedCities = ref<BudgetCityId[]>([...DEFAULT_BUDGET_CITIES])
const selectedRailClass = ref<RailClassId>('second')
const activeCategoryId = ref<string>('lodging')
const savedFlash = ref<boolean>(false)

const VALID_TIERS = new Set<string>(BUDGET_TIERS.map(t => t.id))
const VALID_RAILS = new Set<string>(RAIL_CLASSES.map(r => r.id))
const VALID_CITIES = new Set<string>(BUDGET_CITIES.map(c => c.id))

const estimate = computed(() =>
  calculateChinaTripBudget({
    tier: selectedTier.value,
    days: days.value,
    travelers: travelers.value,
    cities: selectedCities.value,
    railClass: selectedRailClass.value,
  }),
)

const liveBudgetTripStackItem = computed<TripStackItem>(() => {
  const tierLabel = BUDGET_TIERS.find(t => t.id === selectedTier.value)?.label || 'Mid-Range'
  const railLabel = RAIL_CLASSES.find(r => r.id === selectedRailClass.value)?.label || '2nd Class'
  const query = `days=${days.value}&travelers=${travelers.value}&tier=${selectedTier.value}&rail=${selectedRailClass.value}&cities=${selectedCities.value.join(',')}`
  return {
    path: '/exhibits/china-trip-budget-estimator/',
    title: 'China Trip Budget Estimate',
    category: 'tool',
    region: `${days.value}d · ${travelers.value} ${travelers.value === 1 ? 'traveler' : 'travelers'} · ${tierLabel}`,
    summary: `Est. ${formatCny(estimate.value.perPersonCny)} (${formatUsd(estimate.value.perPersonUsd)})/person · ${selectedCities.value.length} cities · ${railLabel} rail`,
    query,
  }
})

const existingSavedBudget = computed(() =>
  savedItems.value.find(item => item.path === '/exhibits/china-trip-budget-estimator/'),
)

const isCurrentSnapshotSaved = computed(
  () => Boolean(existingSavedBudget.value && existingSavedBudget.value.query === liveBudgetTripStackItem.value.query),
)

watch(
  liveBudgetTripStackItem,
  (item) => {
    emit('update:tripStackItem', item)
  },
  { immediate: true },
)

watch(
  selectedCities,
  (cities) => {
    emit('update:selectedCities', [...cities])
  },
  { immediate: true },
)

function saveCurrentEstimate() {
  saveTripItem(liveBudgetTripStackItem.value)
  trackEditorialEvent('budget_snapshot_saved', {
    days: days.value,
    travelers: travelers.value,
    tier: selectedTier.value,
    rail_class: selectedRailClass.value,
    cities_count: selectedCities.value.length,
    per_person_usd: estimate.value.perPersonUsd,
  })
  savedFlash.value = true
  setTimeout(() => {
    savedFlash.value = false
  }, 2400)
}

onMounted(() => {
  const q = route.query
  const daysNum = Number(q.days)
  if (Number.isFinite(daysNum) && daysNum >= BUDGET_MIN_DAYS && daysNum <= BUDGET_MAX_DAYS) {
    days.value = Math.round(daysNum)
  }
  const travelersNum = Number(q.travelers)
  if (Number.isFinite(travelersNum) && travelersNum >= BUDGET_MIN_TRAVELERS && travelersNum <= BUDGET_MAX_TRAVELERS) {
    travelers.value = Math.round(travelersNum)
  }
  if (typeof q.tier === 'string' && VALID_TIERS.has(q.tier)) {
    selectedTier.value = q.tier as BudgetTierId
  }
  if (typeof q.rail === 'string' && VALID_RAILS.has(q.rail)) {
    selectedRailClass.value = q.rail as RailClassId
  }
  if (typeof q.cities === 'string' && q.cities.trim()) {
    const parsedCities = q.cities.split(',').filter(c => VALID_CITIES.has(c)) as BudgetCityId[]
    if (parsedCities.length > 0) {
      selectedCities.value = parsedCities
    }
  }
})

const activeCategory = computed(
  () => estimate.value.categories.find(cat => cat.id === activeCategoryId.value) || estimate.value.categories[0]!,
)

function toggleCity(cityId: BudgetCityId) {
  const current = selectedCities.value
  if (current.includes(cityId)) {
    if (current.length <= 1) {
      return
    }
    selectedCities.value = current.filter(id => id !== cityId)
  }
  else {
    selectedCities.value = [...current, cityId]
  }
}

function applyPreset(preset: '7d' | '10d' | '14d') {
  selectedTier.value = 'mid-range'
  travelers.value = 2
  selectedRailClass.value = 'second'
  if (preset === '7d') {
    days.value = 7
    selectedCities.value = ['beijing', 'xian', 'shanghai']
    return
  }
  if (preset === '10d') {
    days.value = 10
    selectedCities.value = ['beijing', 'xian', 'zhangjiajie', 'guilin']
    return
  }
  days.value = 14
  selectedCities.value = ['beijing', 'xian', 'chengdu', 'guilin', 'shanghai']
}

function formatCny(amount: number): string {
  return `¥${amount.toLocaleString('en-US')}`
}

function formatUsd(amount: number): string {
  return `$${amount.toLocaleString('en-US')}`
}
</script>

<template>
  <section
    aria-labelledby="budget-exhibit-heading"
    class="exhibition-card overflow-hidden bg-[var(--bg-surface)]"
  >
    <!-- Top Museum Telemetry Header -->
    <div class="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] px-5 py-4 sm:px-7">
      <div class="space-y-1">
        <p class="editorial-eyebrow text-[var(--accent-seal)]">
          INTERACTIVE TOOL · CHINA TRIP BUDGET CALCULATOR
        </p>
        <h2 id="budget-exhibit-heading" class="font-serif text-xl font-normal text-[var(--ink-primary)] sm:text-2xl">
          Daily Trip Cost &amp; High-Speed Rail Class Estimator
        </h2>
      </div>

      <div class="flex flex-wrap items-center gap-2 shrink-0">
        <span class="font-mono text-[10px] tracking-[0.14em] text-[var(--ink-secondary)] uppercase">
          Corridor Presets:
        </span>
        <button
          type="button"
          class="cursor-pointer border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[11px] tracking-[0.1em] text-[var(--ink-primary)] uppercase transition-colors hover:border-[var(--accent-seal)] hover:text-[var(--accent-seal)]"
          @click="applyPreset('7d')"
        >
          7-Day Express
        </button>
        <button
          type="button"
          class="cursor-pointer border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[11px] tracking-[0.1em] text-[var(--ink-primary)] uppercase transition-colors hover:border-[var(--accent-seal)] hover:text-[var(--accent-seal)]"
          @click="applyPreset('10d')"
        >
          10-Day Classic
        </button>
        <button
          type="button"
          class="cursor-pointer border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[11px] tracking-[0.1em] text-[var(--ink-primary)] uppercase transition-colors hover:border-[var(--accent-seal)] hover:text-[var(--accent-seal)]"
          @click="applyPreset('14d')"
        >
          14-Day Grand
        </button>
      </div>
    </div>

    <!-- Interactive Control Matrix + Readout Split -->
    <div class="grid gap-8 border-b border-[var(--border-hairline)] p-5 sm:p-7 lg:grid-cols-12">
      <!-- Left 7 Cols: Controls -->
      <div class="space-y-6 lg:col-span-7">
        <!-- 1. Travel Tier -->
        <fieldset class="space-y-2.5">
          <legend class="editorial-eyebrow text-[var(--accent-pine)]">
            01 · ACCOMMODATION &amp; DINING TIER
          </legend>
          <div class="grid gap-2.5 sm:grid-cols-3">
            <button
              v-for="tier in BUDGET_TIERS"
              :key="tier.id"
              type="button"
              class="cursor-pointer border p-3 text-left transition-colors"
              :class="
                selectedTier === tier.id
                  ? 'border-[var(--accent-seal)] bg-[var(--bg-canvas)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
              "
              :aria-pressed="selectedTier === tier.id"
              @click="selectedTier = tier.id"
            >
              <p class="font-mono text-[11px] tracking-[0.12em] uppercase" :class="selectedTier === tier.id ? 'text-[var(--accent-seal)]' : 'text-[var(--ink-secondary)]'">
                {{ tier.shortLabel }}
              </p>
              <p class="mt-1 font-serif text-base font-normal text-[var(--ink-primary)]">
                {{ formatCny(tier.roomRateCny) }}<span class="text-xs text-[var(--ink-secondary)]"> / rm</span>
              </p>
            </button>
          </div>
          <p class="text-xs leading-relaxed text-[var(--ink-secondary)]">
            {{ estimate.tier.summary }}
          </p>
        </fieldset>

        <!-- 2. Days Slider & Travelers Counter -->
        <div class="grid gap-6 border-t border-[var(--border-hairline)] pt-5 sm:grid-cols-2">
          <div class="space-y-2.5">
            <div class="flex items-baseline justify-between">
              <label for="budget-days-slider" class="editorial-eyebrow text-[var(--accent-pine)]">
                02 · TRIP LENGTH
              </label>
              <span class="font-mono text-xs font-medium text-[var(--ink-primary)]">
                {{ estimate.days }} DAYS ({{ estimate.nights }} NIGHTS)
              </span>
            </div>
            <input
              id="budget-days-slider"
              v-model.number="days"
              type="range"
              :min="BUDGET_MIN_DAYS"
              :max="BUDGET_MAX_DAYS"
              step="1"
              class="h-1.5 w-full cursor-pointer appearance-none bg-[var(--border-hairline)] accent-[var(--accent-seal)]"
            >
            <div class="flex justify-between font-mono text-[10px] tracking-[0.1em] text-[var(--ink-secondary)] uppercase">
              <span>5d</span>
              <span>9d</span>
              <span>13d</span>
              <span>17d</span>
              <span>21d</span>
            </div>
          </div>

          <div class="space-y-2.5">
            <div class="flex items-baseline justify-between">
              <span class="editorial-eyebrow text-[var(--accent-pine)]">
                03 · TRAVELERS &amp; ROOMS
              </span>
              <span class="font-mono text-xs font-medium text-[var(--ink-primary)]">
                {{ estimate.roomsRequired }} {{ estimate.roomsRequired === 1 ? 'ROOM' : 'ROOMS' }}
              </span>
            </div>
            <div class="grid grid-cols-4 gap-2">
              <button
                v-for="count in (BUDGET_MAX_TRAVELERS - BUDGET_MIN_TRAVELERS + 1)"
                :key="count"
                type="button"
                class="cursor-pointer border py-2 font-mono text-xs transition-colors"
                :class="
                  travelers === count
                    ? 'border-[var(--accent-seal)] bg-[var(--accent-seal)] text-[var(--bg-surface)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--border-strong)]'
                "
                :aria-pressed="travelers === count"
                @click="travelers = count"
              >
                {{ count }}{{ count === 1 ? ' Solo' : '' }}
              </button>
            </div>
            <p class="text-xs text-[var(--ink-secondary)]">
              <template v-if="estimate.singleRoomPremiumPct > 0">
                Solo room occupancy adds ~{{ estimate.singleRoomPremiumPct }}% to per-person lodging vs. twin sharing.
              </template>
              <template v-else>
                Double-room occupancy splits hotel room rates across two guests per room.
              </template>
            </p>
          </div>
        </div>

        <!-- 3. Rail Seat Class -->
        <fieldset class="space-y-2.5 border-t border-[var(--border-hairline)] pt-5">
          <legend class="editorial-eyebrow text-[var(--accent-pine)]">
            04 · HIGH-SPEED RAIL CABIN CLASS ({{ estimate.intercityLegs }} INTERCITY {{ estimate.intercityLegs === 1 ? 'LEG' : 'LEGS' }})
          </legend>
          <div class="grid gap-2.5 sm:grid-cols-3">
            <button
              v-for="rail in RAIL_CLASSES"
              :key="rail.id"
              type="button"
              class="cursor-pointer border p-3 text-left transition-colors"
              :class="
                selectedRailClass === rail.id
                  ? 'border-[var(--accent-pine)] bg-[var(--bg-canvas)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
              "
              :aria-pressed="selectedRailClass === rail.id"
              @click="selectedRailClass = rail.id"
            >
              <p class="font-mono text-[11px] tracking-[0.1em] uppercase" :class="selectedRailClass === rail.id ? 'text-[var(--accent-pine)]' : 'text-[var(--ink-secondary)]'">
                {{ rail.label.split(' ')[0] }} {{ rail.label.split(' ')[1] }}
              </p>
              <p class="mt-1 text-xs text-[var(--ink-secondary)]">
                {{ rail.seatLayout }} · ~{{ formatCny(rail.baseLegCny) }}/leg
              </p>
            </button>
          </div>
        </fieldset>

        <!-- 4. Cities Toggle -->
        <fieldset class="space-y-2.5 border-t border-[var(--border-hairline)] pt-5">
          <legend class="editorial-eyebrow text-[var(--accent-pine)]">
            05 · CORRIDOR HUBS INCLUDED ({{ estimate.selectedCities.length }} OF 6 SELECTED)
          </legend>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="city in BUDGET_CITIES"
              :key="city.id"
              type="button"
              class="cursor-pointer border px-3 py-1.5 font-mono text-xs transition-colors"
              :class="
                selectedCities.includes(city.id)
                  ? 'border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--bg-surface)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
              "
              :aria-pressed="selectedCities.includes(city.id)"
              @click="toggleCity(city.id)"
            >
              {{ selectedCities.includes(city.id) ? '✓ ' : '+ ' }}{{ city.name }}
            </button>
          </div>
        </fieldset>
      </div>

      <!-- Right 5 Cols: Archival Cost Ledger Summary -->
      <div class="flex flex-col justify-between space-y-6 border-t border-[var(--border-hairline)] pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-7">
        <div class="space-y-5">
          <p class="editorial-eyebrow text-[var(--accent-seal)]">
            ESTIMATED ON-THE-GROUND TOTAL (EXCL. INTL FLIGHTS)
          </p>

          <div class="grid grid-cols-2 gap-4 border-y border-[var(--border-hairline)] py-4">
            <div>
              <p class="font-mono text-[10px] tracking-[0.14em] text-[var(--ink-secondary)] uppercase">
                PER PERSON / DAY
              </p>
              <p class="mt-1 font-serif text-3xl font-normal tracking-[-0.02em] text-[var(--accent-seal)] sm:text-4xl">
                {{ formatUsd(estimate.perPersonPerDayUsd) }}
              </p>
              <p class="font-mono text-xs text-[var(--ink-secondary)]">
                {{ formatCny(estimate.perPersonPerDayCny) }} / day
              </p>
            </div>
            <div class="border-l border-[var(--border-hairline)] pl-4">
              <p class="font-mono text-[10px] tracking-[0.14em] text-[var(--ink-secondary)] uppercase">
                PER PERSON TOTAL
              </p>
              <p class="mt-1 font-serif text-3xl font-normal tracking-[-0.02em] text-[var(--ink-primary)] sm:text-4xl">
                {{ formatUsd(estimate.perPersonUsd) }}
              </p>
              <p class="font-mono text-xs text-[var(--ink-secondary)]">
                {{ formatCny(estimate.perPersonCny) }} · {{ estimate.days }}d
              </p>
            </div>
          </div>

          <dl class="divide-y divide-[var(--border-hairline)] text-sm">
            <div class="flex items-baseline justify-between py-2.5">
              <dt class="text-[var(--ink-secondary)]">
                Full Party Total ({{ estimate.travelers }} {{ estimate.travelers === 1 ? 'traveler' : 'travelers' }})
              </dt>
              <dd class="font-mono font-medium text-[var(--ink-primary)]">
                {{ formatUsd(estimate.totalUsd) }} · {{ formatCny(estimate.totalCny) }}
              </dd>
            </div>
            <div class="flex items-baseline justify-between py-2.5">
              <dt class="text-[var(--ink-secondary)]">
                Rail Configuration
              </dt>
              <dd class="font-mono text-xs text-[var(--accent-pine)]">
                {{ estimate.intercityLegs }} legs · {{ estimate.railClass.seatLayout }}
              </dd>
            </div>
            <div class="flex items-baseline justify-between py-2.5">
              <dt class="text-[var(--ink-secondary)]">
                Reference FX Benchmark
              </dt>
              <dd class="font-mono text-xs text-[var(--ink-secondary)]">
                1 USD = {{ BUDGET_FX_CNY_PER_USD.toFixed(1) }} CNY
              </dd>
            </div>
            <div class="flex items-baseline justify-between py-2.5">
              <dt class="text-[var(--ink-secondary)]">
                Source &amp; Verification
              </dt>
              <dd class="font-mono text-[11px] text-[var(--accent-pine)]">
                12306 &amp; 2026 Tariffs · Verified Dec 2026
              </dd>
            </div>
          </dl>
        </div>

        <aside class="border-l-2 border-l-[var(--accent-pine)] bg-[var(--bg-canvas)] p-4 text-xs leading-relaxed text-[var(--ink-secondary)]">
          <p class="font-mono text-[10px] tracking-[0.14em] text-[var(--accent-pine)] uppercase">
            ALIPAY / WECHAT 200 RMB RULE
          </p>
          <p class="mt-1.5">
            {{ estimate.alipayThresholdNote }}
          </p>
        </aside>
      </div>
    </div>

    <!-- Pure SVG Stacked Cost Breakdown Chart + Category Inspector -->
    <div class="space-y-6 p-5 sm:p-7">
      <div class="flex flex-wrap items-baseline justify-between gap-2">
        <p class="editorial-eyebrow text-[var(--accent-pine)]">
          PROPORTIONAL COST BREAKDOWN · TAP ANY SEGMENT TO INSPECT
        </p>
        <p class="font-mono text-xs text-[var(--ink-secondary)]">
          ACTIVE: <span class="text-[var(--ink-primary)]">{{ activeCategory.label.toUpperCase() }} ({{ activeCategory.sharePct }}%)</span>
        </p>
      </div>

      <div>
        <svg
          :viewBox="`0 0 ${BUDGET_SVG_BAR_WIDTH + 40} 156`"
          class="h-auto w-full"
          role="img"
          aria-label="Stacked horizontal bar chart showing China trip budget breakdown across lodging, high-speed rail, dining, admissions, and local transit"
        >
          <!-- Outer Archival Frame -->
          <rect
            x="1"
            y="1"
            :width="BUDGET_SVG_BAR_WIDTH + 38"
            height="154"
            fill="#F6F3EC"
            stroke="#DDD7CA"
            stroke-width="1"
          />

          <!-- Reference 25% Gridlines -->
          <g stroke="#DDD7CA" stroke-width="0.8" stroke-dasharray="3 3">
            <line :x1="20 + BUDGET_SVG_BAR_WIDTH * 0.25" y1="22" :x2="20 + BUDGET_SVG_BAR_WIDTH * 0.25" y2="112" />
            <line :x1="20 + BUDGET_SVG_BAR_WIDTH * 0.5" y1="22" :x2="20 + BUDGET_SVG_BAR_WIDTH * 0.5" y2="112" />
            <line :x1="20 + BUDGET_SVG_BAR_WIDTH * 0.75" y1="22" :x2="20 + BUDGET_SVG_BAR_WIDTH * 0.75" y2="112" />
          </g>

          <!-- Percentage Axis Labels -->
          <g fill="#575B5A" font-family="IBM Plex Mono, Consolas, monospace" font-size="10">
            <text x="20" y="18">0%</text>
            <text :x="20 + BUDGET_SVG_BAR_WIDTH * 0.25" y="18" text-anchor="middle">25%</text>
            <text :x="20 + BUDGET_SVG_BAR_WIDTH * 0.5" y="18" text-anchor="middle">50%</text>
            <text :x="20 + BUDGET_SVG_BAR_WIDTH * 0.75" y="18" text-anchor="middle">75%</text>
            <text :x="20 + BUDGET_SVG_BAR_WIDTH" y="18" text-anchor="end">100%</text>
          </g>

          <!-- Stacked Proportional Segments -->
          <g transform="translate(20, 32)">
            <g
              v-for="cat in estimate.categories"
              :key="cat.id"
              class="cursor-pointer"
              @click="activeCategoryId = cat.id"
            >
              <rect
                :x="cat.barX"
                y="0"
                :width="Math.max(0, cat.barWidth - 1.5)"
                height="58"
                :fill="cat.color"
                :fill-opacity="activeCategoryId === cat.id ? 0.95 : 0.72"
                :stroke="activeCategoryId === cat.id ? '#181A1B' : '#FDFCF9'"
                :stroke-width="activeCategoryId === cat.id ? 1.8 : 1"
              />
              <text
                v-if="cat.barWidth >= 78"
                :x="cat.barX + cat.barWidth / 2"
                y="26"
                text-anchor="middle"
                fill="#FDFCF9"
                font-family="IBM Plex Mono, Consolas, monospace"
                font-size="10.5"
                font-weight="500"
              >
                {{ cat.shortLabel.toUpperCase() }}
              </text>
              <text
                v-if="cat.barWidth >= 60"
                :x="cat.barX + cat.barWidth / 2"
                y="44"
                text-anchor="middle"
                fill="#FDFCF9"
                font-family="IBM Plex Mono, Consolas, monospace"
                font-size="11"
              >
                {{ cat.sharePct }}%
              </text>
            </g>
          </g>

          <!-- Bottom Legend Strip -->
          <g transform="translate(20, 128)" font-family="IBM Plex Mono, Consolas, monospace" font-size="10">
            <g
              v-for="(cat, idx) in estimate.categories"
              :key="`legend-${cat.id}`"
              :transform="`translate(${idx * 152}, 0)`"
              class="cursor-pointer"
              @click="activeCategoryId = cat.id"
            >
              <rect x="0" y="-8" width="9" height="9" :fill="cat.color" />
              <text x="14" y="0" :fill="activeCategoryId === cat.id ? '#181A1B' : '#575B5A'">
                {{ cat.shortLabel }} {{ cat.sharePct }}%
              </text>
            </g>
          </g>
        </svg>
      </div>

      <!-- 5 Interactive Category Ledger Tiles -->
      <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <button
          v-for="cat in estimate.categories"
          :key="`tile-${cat.id}`"
          type="button"
          class="cursor-pointer border p-3.5 text-left transition-colors"
          :class="
            activeCategoryId === cat.id
              ? 'border-[var(--ink-primary)] bg-[var(--bg-canvas)]'
              : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
          "
          @click="activeCategoryId = cat.id"
        >
          <div class="flex items-center justify-between gap-2">
            <span class="inline-block h-2 w-2 rounded-full" :style="{ backgroundColor: cat.color }" aria-hidden="true" />
            <span class="font-mono text-[11px] text-[var(--ink-secondary)]">{{ cat.sharePct }}%</span>
          </div>
          <p class="mt-2 font-mono text-[10px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
            {{ cat.shortLabel }}
          </p>
          <p class="mt-1 font-serif text-xl font-normal text-[var(--ink-primary)]">
            {{ formatUsd(cat.usd) }}
          </p>
          <p class="font-mono text-[11px] text-[var(--ink-secondary)]">
            {{ formatCny(cat.cny) }}
          </p>
        </button>
      </div>

      <!-- Active Category Detail Callout + Live Snapshot Save Action -->
      <div class="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-4 text-sm">
        <p class="text-[var(--ink-primary)]">
          <strong class="font-semibold">{{ activeCategory.label }}:</strong>
          <span class="text-[var(--ink-secondary)]"> {{ activeCategory.detail }}</span>
        </p>
        <p class="font-mono text-xs text-[var(--accent-pine)]">
          PER PERSON: {{ formatUsd(activeCategory.perPersonUsd) }} ({{ formatCny(activeCategory.perPersonCny) }})
        </p>
      </div>

      <!-- Explicit Scope Transparency: Included vs Not Included -->
      <div class="grid gap-3 border-t border-[var(--border-hairline)] pt-4 text-xs sm:grid-cols-2">
        <div class="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            INCLUDED IN THIS ESTIMATE
          </p>
          <p class="mt-1.5 leading-relaxed text-[var(--ink-secondary)]">
            Hotels ({{ estimate.nights }} nights), intercity high-speed rail ({{ estimate.intercityLegs }} legs), daily
            meals, local metro/DiDi/airport rail, and major site admissions (synced to our 7-, 10-, and 14-day itineraries).
          </p>
        </div>
        <div class="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5">
          <p class="editorial-eyebrow text-[var(--accent-seal)]">
            BUDGET SEPARATELY (NOT INCLUDED)
          </p>
          <p class="mt-1.5 leading-relaxed text-[var(--ink-secondary)]">
            International flights, optional domestic flights (e.g., Xi’an→Zhangjiajie or Guilin→Shanghai), travel eSIM
            ($20–$55), visa fees (if required), travel insurance, and shopping.
          </p>
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-3.5">
        <div class="space-y-0.5 text-xs">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            SNAPSHOT READY TO SAVE &amp; SHARE
          </p>
          <p class="text-[var(--ink-secondary)]">
            {{ liveBudgetTripStackItem.region }} · {{ liveBudgetTripStackItem.summary }}
          </p>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <button
            type="button"
            class="cursor-pointer border px-3.5 py-2 font-mono text-[11px] tracking-[0.1em] uppercase transition-colors"
            :class="
              isCurrentSnapshotSaved
                ? 'border-[var(--accent-pine)] bg-[var(--accent-pine-soft)] text-[var(--accent-pine)]'
                : 'border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--bg-surface)] hover:border-[var(--accent-seal)] hover:bg-[var(--accent-seal)]'
            "
            @click="saveCurrentEstimate"
          >
            {{ savedFlash ? 'Estimate Saved ✓' : existingSavedBudget ? (isCurrentSnapshotSaved ? 'Saved in Trip ✓' : 'Update Saved Estimate') : '+ Save This Estimate' }}
          </button>
          <button
            v-if="existingSavedBudget"
            type="button"
            class="cursor-pointer border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 font-mono text-[11px] tracking-[0.1em] text-[var(--ink-secondary)] uppercase transition-colors hover:border-[var(--accent-seal)] hover:text-[var(--accent-seal)]"
            @click="openDrawer"
          >
            Open Saved Trip
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
