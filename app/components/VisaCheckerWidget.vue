<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { resolveCityHotelAffiliate } from '~/data/affiliates'
import { trackEditorialEvent } from '~/utils/analytics'
import {
  VISA_RULES,
  calculateVisaTransitEligibility,
  check30DayUnilateralVisaFree,
  getEligibleCountriesByRegion,
  getPortsGroupedByProvince,
  getUnilateral30DayCountriesByRegion,
  type CountryRegion,
} from '~/utils/visa-calculator'

type EntryMode = 'transit-240h' | 'unilateral-30d'

const activeMode = ref<EntryMode>('transit-240h')

const form = reactive({
  passportCode: '',
  originRegionCode: '',
  entryPortId: '',
  onwardRegionCode: '',
  arrivalDate: '',
  arrivalTime: '14:30',
  exitPortId: '',
  departureDate: '',
  departureTime: '16:00',
  hasConfirmedOnwardTicket: false,
  hasValidPassport: false,
})

const unilateralForm = reactive({
  passportCode: '',
  arrivalDate: '',
})

const activeExampleLabel = ref<string>('')

const regionOrder: CountryRegion[] = ['Americas', 'Europe', 'Oceania', 'Asia']
const eligibleByRegion = getEligibleCountriesByRegion()
const unilateralByRegion = getUnilateral30DayCountriesByRegion()
const portGroups = getPortsGroupedByProvince()

const transitRegionGroups = computed(() => {
  const groups = new Map<string, typeof VISA_RULES.transitRegions>()
  for (const region of VISA_RULES.transitRegions) {
    const bucket = groups.get(region.group)
    if (bucket) {
      bucket.push(region)
    } else {
      groups.set(region.group, [region])
    }
  }
  return Array.from(groups.entries()).map(([label, items]) => ({ label, items }))
})

const hasAnyInput = computed(() =>
  Boolean(
    form.passportCode
    || form.originRegionCode
    || form.entryPortId
    || form.onwardRegionCode
    || form.arrivalDate
    || form.exitPortId
    || form.departureDate
    || form.hasConfirmedOnwardTicket
    || form.hasValidPassport,
  ),
)

const isFormReady = computed(() =>
  Boolean(
    form.passportCode
    && form.originRegionCode
    && form.entryPortId
    && form.onwardRegionCode
    && form.arrivalDate,
  ),
)

const result = computed(() => {
  if (!isFormReady.value) {
    return null
  }
  return calculateVisaTransitEligibility({
    passportCode: form.passportCode,
    entryPortId: form.entryPortId,
    originRegionCode: form.originRegionCode,
    onwardRegionCode: form.onwardRegionCode,
    arrivalDate: form.arrivalDate,
    arrivalTime: form.arrivalTime || '14:30',
    exitPortId: form.exitPortId || undefined,
    departureDate: form.departureDate || undefined,
    departureTime: form.departureDate ? (form.departureTime || '16:00') : undefined,
    hasConfirmedOnwardTicket: form.hasConfirmedOnwardTicket,
    hasValidPassport: form.hasValidPassport,
  })
})

const unilateralResult = computed(() => {
  if (!unilateralForm.passportCode) {
    return null
  }
  return check30DayUnilateralVisaFree(unilateralForm.passportCode, unilateralForm.arrivalDate || undefined)
})

const selectedEntryPort = computed(() =>
  form.entryPortId ? VISA_RULES.ports.find(port => port.id === form.entryPortId) || null : null,
)

const arrivalHotelAffiliate = computed(() =>
  resolveCityHotelAffiliate(
    activeMode.value === 'transit-240h' ? (selectedEntryPort.value?.city || null) : null,
    { stepPrefix: 'Step 3:' },
  ),
)

const onwardRegionLabel = computed(() => {
  if (result.value?.routeSummary.onwardName) {
    return result.value.routeSummary.onwardName
  }
  const found = VISA_RULES.transitRegions.find(r => r.code === form.onwardRegionCode)
  return found ? found.name : 'your onward third country or region'
})

interface ScenarioPreset {
  id: string
  label: string
  note: string
  apply: () => void
}

const presets: ScenarioPreset[] = [
  {
    id: 'us-pek-jp',
    label: 'Example: US → Beijing → Japan',
    note: 'Load sample 10-day eligible transit',
    apply: () => {
      activeMode.value = 'transit-240h'
      form.passportCode = 'US'
      form.originRegionCode = 'US'
      form.entryPortId = 'pek'
      form.onwardRegionCode = 'JP'
      form.arrivalDate = '2026-05-15'
      form.arrivalTime = '14:30'
      form.exitPortId = 'pvg'
      form.departureDate = '2026-05-24'
      form.departureTime = '16:00'
      form.hasConfirmedOnwardTicket = true
      form.hasValidPassport = true
      activeExampleLabel.value = 'Example: US → Beijing (PEK) → Shanghai (PVG) → Japan'
    },
  },
  {
    id: 'uk-pvg-hk',
    label: 'Example: UK → Shanghai → HK',
    note: 'Load sample Hong Kong third-region exit (also 30-day visa-free)',
    apply: () => {
      activeMode.value = 'transit-240h'
      form.passportCode = 'GB'
      form.originRegionCode = 'GB'
      form.entryPortId = 'pvg'
      form.onwardRegionCode = 'HK'
      form.arrivalDate = '2026-10-12'
      form.arrivalTime = '06:20'
      form.exitPortId = 'pvg'
      form.departureDate = '2026-10-21'
      form.departureTime = '18:00'
      form.hasConfirmedOnwardTicket = true
      form.hasValidPassport = true
      activeExampleLabel.value = 'Example: UK → Shanghai (PVG) → Hong Kong'
    },
  },
  {
    id: 'au-wkl-sg',
    label: 'Example: HK → West Kowloon → SG',
    note: 'Load sample high-speed rail port entry',
    apply: () => {
      activeMode.value = 'transit-240h'
      form.passportCode = 'AU'
      form.originRegionCode = 'HK'
      form.entryPortId = 'wkln-rail'
      form.onwardRegionCode = 'SG'
      form.arrivalDate = '2026-12-28'
      form.arrivalTime = '19:40'
      form.exitPortId = 'can'
      form.departureDate = '2027-01-06'
      form.departureTime = '14:00'
      form.hasConfirmedOnwardTicket = true
      form.hasValidPassport = true
      activeExampleLabel.value = 'Example: Hong Kong → West Kowloon Rail → Guangzhou (CAN) → Singapore'
    },
  },
  {
    id: 'round-trip-fail',
    label: 'Example: US → Beijing → US (Invalid)',
    note: 'See why round-trip routes fail 240h TWOV',
    apply: () => {
      activeMode.value = 'transit-240h'
      form.passportCode = 'US'
      form.originRegionCode = 'US'
      form.entryPortId = 'pek'
      form.onwardRegionCode = 'US'
      form.arrivalDate = '2026-05-15'
      form.arrivalTime = '14:30'
      form.exitPortId = ''
      form.departureDate = ''
      form.departureTime = '16:00'
      form.hasConfirmedOnwardTicket = true
      form.hasValidPassport = true
      activeExampleLabel.value = 'Example: US → Beijing → US (Round-Trip Invalid)'
    },
  },
]

const lastTrackedKey = ref<string>('')

watch(
  result,
  (res) => {
    if (!res || typeof window === 'undefined') {
      return
    }
    const isDemo = Boolean(activeExampleLabel.value)
    const key = [
      form.passportCode,
      form.entryPortId,
      form.exitPortId,
      form.originRegionCode,
      form.onwardRegionCode,
      form.arrivalDate,
      form.departureDate,
      res.status,
      isDemo ? 'demo' : 'user',
    ].join('|')
    if (key === lastTrackedKey.value) {
      return
    }
    lastTrackedKey.value = key
    trackEditorialEvent('visa_check_completed', {
      eligible: res.eligible,
      status: res.status,
      is_demo: isDemo,
      passport_code: form.passportCode,
      entry_port: form.entryPortId,
      onward_region: form.onwardRegionCode,
    })
  },
)

function clearExampleBadge(): void {
  if (activeExampleLabel.value) {
    activeExampleLabel.value = ''
  }
}

function resetForm(): void {
  form.passportCode = ''
  form.originRegionCode = ''
  form.entryPortId = ''
  form.onwardRegionCode = ''
  form.arrivalDate = ''
  form.arrivalTime = '14:30'
  form.exitPortId = ''
  form.departureDate = ''
  form.departureTime = '16:00'
  form.hasConfirmedOnwardTicket = false
  form.hasValidPassport = false
  activeExampleLabel.value = ''
}

function swapEndpoints(): void {
  const previousOrigin = form.originRegionCode
  form.originRegionCode = form.onwardRegionCode
  form.onwardRegionCode = previousOrigin
  clearExampleBadge()
}

function scrollToResult(): void {
  if (typeof document === 'undefined') return
  const el = document.getElementById('visa-result-panel')
  el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function switchTo30DayWithPassport(passportCode?: string): void {
  if (passportCode) {
    unilateralForm.passportCode = passportCode
  }
  if (form.arrivalDate && !unilateralForm.arrivalDate) {
    unilateralForm.arrivalDate = form.arrivalDate
  }
  activeMode.value = 'unilateral-30d'
}
</script>

<template>
  <div class="space-y-8">
    <section
      aria-labelledby="calculator-heading"
      class="exhibition-card overflow-hidden"
    >
      <!-- Policy Mode Triage Tabs (240h Transit vs. 30-Day Unilateral Visa-Free) -->
      <div class="grid border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] sm:grid-cols-2" role="tablist" aria-label="China visa-free entry pathway selector">
        <button
          id="tab-transit-240h"
          type="button"
          role="tab"
          :aria-selected="activeMode === 'transit-240h'"
          aria-controls="panel-transit-240h"
          class="cursor-pointer border-b-2 px-5 py-3.5 text-left transition-colors sm:border-r sm:border-r-[var(--border-hairline)]"
          :class="
            activeMode === 'transit-240h'
              ? 'border-b-[var(--accent-seal)] bg-[var(--bg-surface)] text-[var(--ink-primary)]'
              : 'border-b-transparent text-[var(--ink-secondary)] hover:bg-[var(--bg-muted)] hover:text-[var(--ink-primary)]'
          "
          @click="activeMode = 'transit-240h'"
        >
          <span class="editorial-eyebrow block" :class="activeMode === 'transit-240h' ? 'text-[var(--accent-seal)]' : 'text-[var(--ink-secondary)]'">
            PATHWAY 01 · THIRD-COUNTRY TRANSIT (A → CHINA → B)
          </span>
          <span class="mt-0.5 block font-serif text-base font-normal sm:text-lg">
            240-Hour Visa-Free Transit (57 Countries · 65 Ports)
          </span>
        </button>

        <button
          id="tab-unilateral-30d"
          type="button"
          role="tab"
          :aria-selected="activeMode === 'unilateral-30d'"
          aria-controls="panel-unilateral-30d"
          class="cursor-pointer border-b-2 px-5 py-3.5 text-left transition-colors"
          :class="
            activeMode === 'unilateral-30d'
              ? 'border-b-[var(--accent-pine)] bg-[var(--bg-surface)] text-[var(--ink-primary)]'
              : 'border-b-transparent text-[var(--ink-secondary)] hover:bg-[var(--bg-muted)] hover:text-[var(--ink-primary)]'
          "
          @click="activeMode = 'unilateral-30d'"
        >
          <span class="editorial-eyebrow block" :class="activeMode === 'unilateral-30d' ? 'text-[var(--accent-pine)]' : 'text-[var(--ink-secondary)]'">
            PATHWAY 02 · ROUND-TRIP &amp; NATIONWIDE ENTRY
          </span>
          <span class="mt-0.5 block font-serif text-base font-normal sm:text-lg">
            30-Day Unilateral Visa-Free Check (50 Countries)
          </span>
        </button>
      </div>

      <!-- TAB 1: 240-Hour Visa-Free Transit Calculator -->
      <div
        v-if="activeMode === 'transit-240h'"
        id="panel-transit-240h"
        role="tabpanel"
        aria-labelledby="tab-transit-240h"
      >
        <div class="border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] px-5 py-4 sm:px-6">
          <div class="flex flex-col gap-3">
            <div class="flex flex-wrap items-baseline justify-between gap-2">
              <div class="space-y-0.5">
                <p class="editorial-eyebrow text-[var(--accent-pine)]">
                  240-HOUR TRANSIT PRE-CHECK · SOURCE: NIA · VERIFIED {{ VISA_RULES.policy.lastVerifiedDate }}
                </p>
                <h2 id="calculator-heading" class="font-serif text-xl font-normal text-[var(--ink-primary)] sm:text-2xl">
                  Check Your 240-Hour Transit Pre-Check &amp; Estimated Stay Limit
                </h2>
              </div>

              <button
                v-if="hasAnyInput"
                type="button"
                class="cursor-pointer border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[11px] tracking-[0.08em] text-[var(--accent-seal)] uppercase transition-colors hover:border-[var(--accent-seal)]"
                @click="resetForm"
              >
                Clear Form
              </button>
            </div>

            <div class="flex flex-wrap items-center gap-2" role="group" aria-label="Demo example transit scenarios">
              <span class="font-mono text-[10px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
                Load Demo:
              </span>
              <button
                v-for="preset in presets"
                :key="preset.id"
                type="button"
                class="cursor-pointer border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-pine)] hover:text-[var(--accent-pine)]"
                :title="preset.note"
                @click="preset.apply()"
              >
                {{ preset.label }}
              </button>
            </div>
          </div>
        </div>

        <div class="grid gap-8 p-5 sm:p-6 md:grid-cols-12">
          <!-- Input Form (Starts Empty by Default; No False Positive Before User Input) -->
          <form class="space-y-4 md:col-span-6" @submit.prevent>
            <div class="grid gap-4 sm:grid-cols-2">
              <div class="space-y-1.5">
                <label for="visa-passport" class="block text-xs font-semibold tracking-wide text-ink uppercase">
                  1. Passport Nationality
                </label>
                <select
                  id="visa-passport"
                  v-model="form.passportCode"
                  class="w-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--ink-primary)] focus:border-[var(--accent-pine)] focus:outline-none"
                  @change="clearExampleBadge"
                >
                  <option value="">
                    Select your passport...
                  </option>
                  <optgroup
                    v-for="region in regionOrder"
                    :key="region"
                    :label="`Eligible · ${region} (${eligibleByRegion[region].length})`"
                  >
                    <option
                      v-for="country in eligibleByRegion[region]"
                      :key="country.code"
                      :value="country.code"
                    >
                      {{ country.name }}{{ country.note ? ` (${country.note})` : '' }}
                    </option>
                  </optgroup>
                  <optgroup label="Not on the 57-Country 240-Hour List">
                    <option
                      v-for="option in VISA_RULES.nonEligiblePassportOptions"
                      :key="option.code"
                      :value="option.code"
                    >
                      {{ option.name }}
                    </option>
                  </optgroup>
                </select>
              </div>

              <div class="space-y-1.5">
                <label for="visa-port" class="block text-xs font-semibold tracking-wide text-ink uppercase">
                  2. China Entry Port (65 Ports)
                </label>
                <select
                  id="visa-port"
                  v-model="form.entryPortId"
                  class="w-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--ink-primary)] focus:border-[var(--accent-pine)] focus:outline-none"
                  @change="clearExampleBadge"
                >
                  <option value="">
                    Select entry airport / rail / sea port...
                  </option>
                  <optgroup
                    v-for="group in portGroups"
                    :key="group.province.id"
                    :label="`${group.province.name} (${group.ports.length})`"
                  >
                    <option
                      v-for="port in group.ports"
                      :key="port.id"
                      :value="port.id"
                    >
                      {{ port.code }} · {{ port.name }}
                    </option>
                  </optgroup>
                </select>
              </div>
            </div>

            <div class="grid gap-4 sm:grid-cols-2">
              <div class="space-y-1.5">
                <label for="visa-origin" class="block text-sm font-semibold text-ink">
                  3. Arriving Directly From (Region A)
                </label>
                <select
                  id="visa-origin"
                  v-model="form.originRegionCode"
                  class="w-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2.5 text-sm text-[var(--ink-primary)] focus:border-[var(--accent-pine)] focus:outline-none"
                  @change="clearExampleBadge"
                >
                  <option value="">
                    Select ISO country/region...
                  </option>
                  <optgroup
                    v-for="group in transitRegionGroups"
                    :key="`origin-${group.label}`"
                    :label="group.label"
                  >
                    <option
                      v-for="region in group.items"
                      :key="`origin-${region.code}`"
                      :value="region.code"
                    >
                      {{ region.name }} ({{ region.code }})
                    </option>
                  </optgroup>
                </select>
              </div>

              <div class="space-y-1.5">
                <div class="flex items-center justify-between gap-2">
                  <label for="visa-onward" class="block text-sm font-semibold text-ink">
                    4. Onward Third Region (Region B)
                  </label>
                  <button
                    type="button"
                    class="cursor-pointer text-xs font-semibold text-teal underline decoration-border-strong underline-offset-2 hover:text-teal-hover"
                    @click="swapEndpoints"
                  >
                    Swap A ↔ B
                  </button>
                </div>
                <select
                  id="visa-onward"
                  v-model="form.onwardRegionCode"
                  class="w-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2.5 text-sm text-[var(--ink-primary)] focus:border-[var(--accent-pine)] focus:outline-none"
                  @change="clearExampleBadge"
                >
                  <option value="">
                    Select ISO country/region...
                  </option>
                  <optgroup
                    v-for="group in transitRegionGroups"
                    :key="`onward-${group.label}`"
                    :label="group.label"
                  >
                    <option
                      v-for="region in group.items"
                      :key="`onward-${region.code}`"
                      :value="region.code"
                    >
                      {{ region.name }} ({{ region.code }})
                    </option>
                  </optgroup>
                </select>
              </div>
            </div>

            <div class="grid gap-4 sm:grid-cols-2">
              <div class="space-y-1.5">
                <label for="visa-arrival-date" class="block text-sm font-semibold text-ink">
                  5. Local Arrival Date (China Time · UTC+8)
                </label>
                <input
                  id="visa-arrival-date"
                  v-model="form.arrivalDate"
                  type="date"
                  min="2025-01-01"
                  max="2035-12-31"
                  class="w-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2.5 text-sm text-[var(--ink-primary)] focus:border-[var(--accent-pine)] focus:outline-none"
                  @input="clearExampleBadge"
                >
              </div>

              <div class="space-y-1.5">
                <label for="visa-arrival-time" class="block text-sm font-semibold text-ink">
                  6. Local Arrival Time (UTC+8)
                </label>
                <input
                  id="visa-arrival-time"
                  v-model="form.arrivalTime"
                  type="time"
                  class="w-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2.5 text-sm text-[var(--ink-primary)] focus:border-[var(--accent-pine)] focus:outline-none"
                  @input="clearExampleBadge"
                >
              </div>
            </div>

            <!-- Optional Exit Port & Planned Departure Check -->
            <fieldset class="space-y-3 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
              <legend class="px-1 font-mono text-[10px] font-medium tracking-[0.12em] text-[var(--accent-pine)] uppercase">
                Optional Exit Verification (Recommended If Booked)
              </legend>

              <div class="space-y-1.5">
                <label for="visa-exit-port" class="block text-xs font-semibold text-ink">
                  7. Planned China Exit Port (Optional · 65 Approved Ports)
                </label>
                <select
                  id="visa-exit-port"
                  v-model="form.exitPortId"
                  class="w-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--ink-primary)] focus:border-[var(--accent-pine)] focus:outline-none"
                  @change="clearExampleBadge"
                >
                  <option value="">
                    Not entered yet (confirm manually before booking)
                  </option>
                  <optgroup
                    v-for="group in portGroups"
                    :key="`exit-${group.province.id}`"
                    :label="`${group.province.name} (${group.ports.length})`"
                  >
                    <option
                      v-for="port in group.ports"
                      :key="`exit-${port.id}`"
                      :value="port.id"
                    >
                      {{ port.code }} · {{ port.name }}
                    </option>
                  </optgroup>
                </select>
              </div>

              <div class="grid gap-3 sm:grid-cols-2">
                <div class="space-y-1">
                  <label for="visa-departure-date" class="block text-xs font-semibold text-ink">
                    8. Planned Exit Date (UTC+8 · Optional)
                  </label>
                  <input
                    id="visa-departure-date"
                    v-model="form.departureDate"
                    type="date"
                    min="2025-01-01"
                    max="2035-12-31"
                    class="w-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--ink-primary)] focus:border-[var(--accent-pine)] focus:outline-none"
                    @input="clearExampleBadge"
                  >
                </div>

                <div class="space-y-1">
                  <label for="visa-departure-time" class="block text-xs font-semibold text-ink">
                    Planned Exit Time (UTC+8)
                  </label>
                  <input
                    id="visa-departure-time"
                    v-model="form.departureTime"
                    type="time"
                    class="w-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--ink-primary)] focus:border-[var(--accent-pine)] focus:outline-none"
                    @input="clearExampleBadge"
                  >
                </div>
              </div>
            </fieldset>

            <fieldset class="space-y-2.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
              <legend class="px-1 text-xs font-bold tracking-wider text-muted uppercase">
                Mandatory Boarding &amp; Border Conditions (Confirm Manually)
              </legend>
              <label class="flex cursor-pointer items-start gap-2.5 text-sm text-ink">
                <input
                  v-model="form.hasConfirmedOnwardTicket"
                  type="checkbox"
                  class="mt-0.5 h-4 w-4 border-border-strong accent-teal"
                  @change="clearExampleBadge"
                >
                <span>
                  I hold (or will book before check-in) a confirmed air, rail, or ferry ticket with a fixed date &amp; seat to
                  <strong>{{ onwardRegionLabel }}</strong>.
                </span>
              </label>
              <label class="flex cursor-pointer items-start gap-2.5 text-sm text-ink">
                <input
                  v-model="form.hasValidPassport"
                  type="checkbox"
                  class="mt-0.5 h-4 w-4 border-border-strong accent-teal"
                  @change="clearExampleBadge"
                >
                <span>
                  My passport has at least <strong>3 months</strong> remaining validity (6+ months recommended for airline check-in).
                </span>
              </label>
            </fieldset>

            <!-- Mobile Quick-Jump Bar to Result Panel -->
            <div class="pt-1 md:hidden">
              <button
                type="button"
                class="w-full cursor-pointer border border-[var(--ink-primary)] bg-[var(--ink-primary)] px-4 py-2.5 font-mono text-xs tracking-[0.1em] text-[var(--bg-surface)] uppercase transition-colors hover:border-[var(--accent-seal)] hover:bg-[var(--accent-seal)]"
                @click="scrollToResult"
              >
                {{
                  result
                    ? (result.eligible
                      ? 'View Pre-Check Result & Stay Limit ↓'
                      : result.status === 'cannot_verify'
                        ? 'View Unverifiable Endpoint Notice ↓'
                        : 'View Blocking Reasons ↓')
                    : 'View Pre-Check Panel ↓'
                }}
              </button>
            </div>
          </form>

          <!-- Result Panel -->
          <div
            id="visa-result-panel"
            class="flex scroll-mt-6 flex-col justify-between gap-5 border p-5 sm:p-6 md:col-span-6"
            :class="
              !result
                ? 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]'
                : result.status === 'eligible'
                  ? 'border-[var(--accent-pine)]/40 bg-[var(--accent-pine-soft)]/50'
                  : result.status === 'cannot_verify'
                    ? 'border-[var(--border-strong)] bg-[var(--bg-muted)]'
                    : 'border-[var(--accent-seal)]/40 bg-[var(--accent-seal-soft)]/60'
            "
            aria-live="polite"
          >
            <!-- Empty Default State (Before User Input or Example Click) -->
            <div v-if="!result" class="space-y-5">
              <div class="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-4">
                <span class="inline-flex items-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-[11px] font-medium tracking-[0.12em] text-[var(--ink-primary)] uppercase">
                  Awaiting Your Trip Details
                </span>
                <span class="font-mono text-[11px] text-[var(--ink-secondary)]">
                  57 COUNTRIES · 65 PORTS
                </span>
              </div>

              <div class="space-y-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                <p class="font-serif text-xl font-normal text-[var(--ink-primary)]">
                  Complete steps 1–5 to estimate your 240-hour stay limit
                </p>
                <p>
                  To avoid giving a misleading default approval, this form starts blank. Select your passport, China entry
                  port, exact ISO origin and onward regions, and arrival date—or optionally enter your exit port and
                  departure timestamp in steps 7–8.
                </p>
                <p class="border-l-2 border-l-[var(--accent-pine)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs text-[var(--ink-primary)]">
                  <strong class="text-[var(--accent-pine)]">Flying round-trip from Europe, UK, Canada, Australia, NZ, Japan, Korea, or South America?</strong>
                  Check
                  <button
                    type="button"
                    class="cursor-pointer font-semibold text-[var(--accent-seal)] underline underline-offset-2"
                    @click="activeMode = 'unilateral-30d'"
                  >
                    Pathway 02 · 30-Day Unilateral Visa-Free (50 Countries)
                  </button>
                  first—no third-country transit is required.
                </p>
              </div>

              <div class="grid gap-3 sm:grid-cols-2">
                <div class="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 text-xs leading-relaxed">
                  <p class="editorial-eyebrow text-[var(--accent-pine)]">
                    CHECKED BY THIS TOOL
                  </p>
                  <ul class="mt-2 space-y-1 text-[var(--ink-secondary)]">
                    <li>· 57 eligible passport nationalities</li>
                    <li>· 65 approved NIA entry &amp; exit ports</li>
                    <li>· Exact ISO A → China → B verification</li>
                    <li>· Next-day 00:00 UTC+8 + 240h cutoff check</li>
                  </ul>
                </div>

                <div class="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 text-xs leading-relaxed">
                  <p class="editorial-eyebrow text-[var(--accent-seal)]">
                    CONFIRM SEPARATELY
                  </p>
                  <ul class="mt-2 space-y-1 text-[var(--ink-secondary)]">
                    <li>· Unlisted territories cannot be auto-verified</li>
                    <li>· Confirmed onward ticket before boarding</li>
                    <li>· Staying inside permitted provincial areas</li>
                    <li>· Airline Timatic &amp; border officer clearance</li>
                  </ul>
                </div>
              </div>

              <div class="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  class="cursor-pointer border border-[var(--ink-primary)] bg-[var(--ink-primary)] px-4 py-2 font-mono text-[11px] tracking-[0.1em] text-[var(--bg-surface)] uppercase transition-colors hover:border-[var(--accent-seal)] hover:bg-[var(--accent-seal)]"
                  @click="presets[0]?.apply()"
                >
                  Load Example Scenario →
                </button>
                <a
                  :href="VISA_RULES.policy.authorityUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="editorial-link text-xs font-semibold text-[var(--accent-pine)]"
                >
                  NIA 240h Policy Notice ↗
                </a>
              </div>
            </div>

            <!-- Active Calculation Output -->
            <div v-else class="space-y-5">
              <!-- Prominent Demo Indicator When Using a Preset -->
              <div
                v-if="activeExampleLabel"
                class="flex flex-wrap items-center justify-between gap-2 border border-[var(--accent-seal)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs"
              >
                <p class="font-medium text-[var(--accent-seal)]">
                  <strong class="font-mono uppercase">Demo Only ·</strong> {{ activeExampleLabel }} — replace with your own trip details.
                </p>
                <button
                  type="button"
                  class="cursor-pointer font-mono text-[10px] tracking-[0.1em] text-[var(--ink-primary)] uppercase underline"
                  @click="resetForm"
                >
                  Clear
                </button>
              </div>

              <!-- Status Header -->
              <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
                <span
                  class="inline-flex items-center gap-2 px-3 py-1 font-mono text-[11px] font-medium tracking-[0.12em] uppercase"
                  :class="
                    result.status === 'eligible'
                      ? 'bg-[var(--accent-pine)] text-[var(--bg-surface)]'
                      : result.status === 'cannot_verify'
                        ? 'bg-[var(--ink-primary)] text-[var(--bg-surface)]'
                        : 'bg-[var(--accent-seal)] text-[var(--bg-surface)]'
                  "
                >
                  <span class="inline-block h-2 w-2 rounded-full bg-white" aria-hidden="true" />
                  {{
                    result.status === 'eligible'
                      ? (result.exitCheck.exitPortChecked && result.exitCheck.exitTimeChecked
                        ? 'Pre-Check Passed · Confirm Ticket & Zone'
                        : 'Pre-Check Passed · Confirm Exit & Zone')
                      : result.status === 'cannot_verify'
                        ? 'Cannot Verify Automatically'
                        : 'Does Not Qualify (240h TWOV)'
                  }}
                </span>
                <span class="text-xs font-semibold text-muted">
                  Passport: {{ result.routeSummary.passportName }}
                </span>
              </div>

              <!-- Automatic 30-Day Unilateral Visa-Free Triage Banner -->
              <div
                v-if="result.unilateral30Day.policyStatus === 'eligible'"
                class="border border-[var(--accent-pine)] bg-[var(--bg-surface)] p-3.5 text-xs leading-relaxed"
              >
                <p class="editorial-eyebrow text-[var(--accent-pine)]">
                  {{
                    result.unilateral30Day.hasNoSpecifiedExpiry
                      ? '30-DAY UNILATERAL VISA-FREE ALSO AVAILABLE (NO SPECIFIED END DATE)'
                      : '30-DAY UNILATERAL VISA-FREE ALSO AVAILABLE (VALID THROUGH DEC 31, 2028)'
                  }}
                </p>
                <p class="mt-1 text-[var(--ink-primary)]">
                  {{ result.unilateral30Day.summary }}
                </p>
                <p class="mt-1.5 text-[11px] text-[var(--ink-secondary)]">
                  <strong class="text-[var(--ink-primary)]">Eligible purposes:</strong> {{ result.unilateral30Day.purposes }}
                </p>
                <div class="mt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    class="cursor-pointer font-mono text-[11px] tracking-[0.08em] text-[var(--accent-pine)] uppercase underline underline-offset-2"
                    @click="switchTo30DayWithPassport(form.passportCode)"
                  >
                    Switch to 30-Day Calculator →
                  </button>
                  <a
                    :href="result.unilateral30Day.authorityUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="font-mono text-[11px] tracking-[0.08em] text-[var(--ink-secondary)] uppercase underline underline-offset-2 hover:text-[var(--ink-primary)]"
                  >
                    Official NIA Dec 3 Notice ↗
                  </a>
                </div>
              </div>

              <div
                v-else-if="result.unilateral30Day.policyStatus === 'future_policy_unconfirmed'"
                class="border border-[var(--accent-seal)]/60 bg-[var(--bg-surface)] p-3.5 text-xs leading-relaxed"
              >
                <p class="editorial-eyebrow text-[var(--accent-seal)]">
                  30-DAY UNILATERAL POLICY UNCONFIRMED AFTER DEC 31, 2028
                </p>
                <p class="mt-1 text-[var(--ink-primary)]">
                  {{ result.unilateral30Day.summary }}
                </p>
                <div class="mt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    class="cursor-pointer font-mono text-[11px] tracking-[0.08em] text-[var(--accent-seal)] uppercase underline underline-offset-2"
                    @click="switchTo30DayWithPassport(form.passportCode)"
                  >
                    Inspect 30-Day Expiry Notice →
                  </button>
                  <a
                    :href="result.unilateral30Day.authorityUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="font-mono text-[11px] tracking-[0.08em] text-[var(--ink-secondary)] uppercase underline underline-offset-2 hover:text-[var(--ink-primary)]"
                  >
                    Official NIA Dec 3 Notice ↗
                  </a>
                </div>
              </div>

              <!-- Route Corridor Strip -->
              <div class="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5">
                <p class="text-[11px] font-bold tracking-wider text-muted uppercase">
                  Transit Corridor (A → Mainland China → B)
                </p>
                <div class="mt-2 flex flex-wrap items-center gap-2 text-sm font-semibold text-ink">
                  <span class="border border-[var(--border-hairline)] bg-canvas px-2.5 py-1">{{ result.routeSummary.originName }}</span>
                  <span class="text-teal" aria-hidden="true">→</span>
                  <span class="border border-[var(--border-hairline)] bg-teal-soft px-2.5 py-1 text-teal">
                    IN: {{ result.routeSummary.entryPortCode }} · {{ result.routeSummary.entryProvinceName }}
                  </span>
                  <template v-if="result.exitCheck.exitPortChecked">
                    <span class="text-teal" aria-hidden="true">→</span>
                    <span class="border border-[var(--border-hairline)] bg-teal-soft px-2.5 py-1 text-teal">
                      OUT: {{ result.exitCheck.exitPortCode }} · {{ result.exitCheck.exitProvinceName }}
                    </span>
                  </template>
                  <span class="text-teal" aria-hidden="true">→</span>
                  <span
                    class="border border-[var(--border-hairline)] px-2.5 py-1"
                    :class="
                      result.routeSummary.originCode === result.routeSummary.onwardCode || result.status === 'cannot_verify'
                        ? 'bg-cinnabar-soft text-cinnabar'
                        : 'bg-canvas text-ink'
                    "
                  >
                    {{ result.routeSummary.onwardName }}
                  </span>
                </div>
              </div>

              <!-- Estimated Stay Limit (Explicitly Not Official Border Clearance) -->
              <div
                v-if="result.timeline"
                class="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4"
              >
                <p class="text-xs font-bold tracking-wider uppercase" :class="result.eligible ? 'text-teal' : 'text-muted'">
                  {{ result.eligible ? 'Estimated Stay Limit (240h Rule · China Standard Time, UTC+8)' : 'Reference 240-Hour Stay Limit (If Route & Passport Qualified)' }}
                </p>
                <p class="mt-1 font-serif text-2xl font-normal tracking-tight text-ink sm:text-3xl">
                  {{ result.timeline.deadlineLastMinuteDisplay }}
                </p>
                <p class="mt-1 text-xs text-muted">
                  Under the next-day 00:00 China Standard Time (UTC+8) counting rule, you must clear Mainland China exit inspection
                  <strong>before {{ result.timeline.deadlineExactCutoffDisplay }}</strong>.
                </p>

                <div
                  v-if="result.exitCheck.exitTimeChecked && result.exitCheck.plannedDepartureDisplay"
                  class="mt-3 border px-3 py-2 text-xs"
                  :class="
                    result.exitCheck.within240hWindow
                      ? 'border-[var(--accent-pine)]/40 bg-[var(--accent-pine-soft)]/60 text-[var(--accent-pine)]'
                      : 'border-[var(--accent-seal)]/40 bg-[var(--accent-seal-soft)]/70 text-[var(--accent-seal)]'
                  "
                >
                  <strong>Planned Exit Check:</strong> {{ result.exitCheck.plannedDepartureDisplay }} —
                  {{ result.exitCheck.within240hWindow ? 'Falls within the estimated 240-hour stay window.' : 'Does NOT clear the 240-hour cutoff.' }}
                </div>

                <dl class="mt-4 grid gap-3 border-t border-border pt-3 text-xs sm:grid-cols-2">
                  <div>
                    <dt class="font-semibold text-muted uppercase">
                      Arrival Timestamp
                    </dt>
                    <dd class="mt-0.5 font-semibold text-ink">
                      {{ result.timeline.arrivalDisplay }}
                    </dd>
                  </div>
                  <div>
                    <dt class="font-semibold text-muted uppercase">
                      240h Clock Starts (Next Day 00:00)
                    </dt>
                    <dd class="mt-0.5 font-semibold text-ink">
                      {{ result.timeline.clockStartDisplay }}
                    </dd>
                  </div>
                  <div>
                    <dt class="font-semibold text-muted uppercase">
                      Arrival-Day Bonus Time
                    </dt>
                    <dd class="mt-0.5 font-semibold text-teal">
                      +{{ result.timeline.arrivalDayBonusFormatted }} (Not deducted from 240h)
                    </dd>
                  </div>
                  <div>
                    <dt class="font-semibold text-muted uppercase">
                      Max Policy Stay Window
                    </dt>
                    <dd class="mt-0.5 font-semibold text-ink">
                      {{ result.timeline.totalMaxStayFormatted }} (Arrival day + 10 full days)
                    </dd>
                  </div>
                </dl>
              </div>

              <!-- Failure / Unverifiable Reasons -->
              <div v-if="result.reasons.length > 0" class="space-y-2.5">
                <p class="text-xs font-bold tracking-wider uppercase" :class="result.status === 'cannot_verify' ? 'text-[var(--ink-primary)]' : 'text-cinnabar'">
                  {{ result.status === 'cannot_verify' ? 'Why This Route Cannot Be Verified Automatically' : `Issues Blocking 240-Hour Pre-Check (${result.reasons.length})` }}
                </p>
                <ul class="space-y-2">
                  <li
                    v-for="reason in result.reasons"
                    :key="reason.code"
                    class="border bg-[var(--bg-surface)] p-3 text-sm"
                    :class="result.status === 'cannot_verify' ? 'border-[var(--border-strong)]' : 'border-[var(--accent-seal)]/35'"
                  >
                    <p class="font-bold" :class="result.status === 'cannot_verify' ? 'text-[var(--ink-primary)]' : 'text-cinnabar'">
                      {{ reason.title }}
                    </p>
                    <p class="mt-1 text-xs leading-relaxed text-muted">
                      {{ reason.detail }}
                    </p>
                  </li>
                </ul>
              </div>

              <!-- Explicit Separation: Checked vs. Pending Traveler Confirmation -->
              <div class="space-y-2.5">
                <div class="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  <p class="editorial-eyebrow text-[var(--accent-seal)]">
                    STILL TO CONFIRM BEFORE BOARDING
                  </p>
                  <ul class="mt-1.5 space-y-1 text-[var(--ink-primary)]">
                    <li v-if="!result.exitCheck.exitPortChecked">
                      · <strong>Exit Port (Not Entered):</strong> Confirm you will depart via one of the 65 NIA-approved open exit ports.
                    </li>
                    <li v-if="!result.exitCheck.exitTimeChecked">
                      · <strong>Exit Departure Time (Not Entered):</strong> Confirm your ticket clears border inspection before {{ result.timeline?.deadlineExactCutoffDisplay || 'the 240h cutoff' }}.
                    </li>
                    <li>· <strong>Confirmed Interline Ticket:</strong> Carry printed/digital fixed-date seat proof to {{ result.routeSummary.onwardName }}.</li>
                    <li>· <strong>Permitted Stay Zone ({{ result.routeSummary.entryProvinceName }}):</strong> {{ result.routeSummary.entryProvinceAllowedAreas }} (plus cross-province travel across all {{ result.allowedProvincesCount }} approved regions).</li>
                    <li>· <strong>Airline Timatic &amp; Border Officer:</strong> Final boarding and entry approval rest solely with your airline and NIA border inspection.</li>
                  </ul>
                </div>

                <div
                  v-for="(warning, idx) in result.warnings"
                  :key="idx"
                  class="border border-[var(--accent-pine)]/35 bg-[var(--bg-surface)] p-3 text-xs leading-relaxed text-[var(--ink-primary)]"
                >
                  <span class="font-bold text-teal">Policy note:</span> {{ warning }}
                </div>
              </div>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-xs text-muted">
              <span>
                NIA Policy Verified {{ VISA_RULES.policy.lastVerifiedDate }} · {{ VISA_RULES.policy.summaryCounts.eligibleCountries }} countries ·
                {{ VISA_RULES.policy.summaryCounts.approvedPorts }} ports
              </span>
              <a
                :href="VISA_RULES.policy.authorityUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="font-semibold text-teal underline underline-offset-2 hover:text-teal-hover"
              >
                NIA 240h Policy Notice ↗
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- TAB 2: 30-Day Unilateral Visa-Free Policy Lookup (50 Countries · NIA Dec 3, 2026) -->
      <div
        v-else
        id="panel-unilateral-30d"
        role="tabpanel"
        aria-labelledby="tab-unilateral-30d"
      >
        <div class="border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] px-5 py-4 sm:px-6">
          <p class="editorial-eyebrow text-[var(--accent-pine)]">
            30-DAY UNILATERAL VISA-FREE TRIAGE · SOURCE: NIA DEC 3, 2026 Q&amp;A
          </p>
          <h2 id="calculator-heading" class="mt-0.5 font-serif text-xl font-normal text-[var(--ink-primary)] sm:text-2xl">
            Check If Your Passport Qualifies for 30-Day Visa-Free Entry (No Transit Required)
          </h2>
        </div>

        <div class="grid gap-8 p-5 sm:p-6 md:grid-cols-12">
          <form class="space-y-4 md:col-span-5" @submit.prevent>
            <div class="space-y-1.5">
              <label for="unilateral-passport" class="block text-xs font-semibold tracking-wide text-ink uppercase">
                1. Ordinary Passport Nationality
              </label>
              <select
                id="unilateral-passport"
                v-model="unilateralForm.passportCode"
                class="w-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2.5 text-sm text-[var(--ink-primary)] focus:border-[var(--accent-pine)] focus:outline-none"
              >
                <option value="">
                  Select your passport...
                </option>
                <optgroup
                  v-for="region in regionOrder"
                  :key="`u30-${region}`"
                  :label="`30-Day Unilateral Eligible · ${region} (${unilateralByRegion[region].length})`"
                >
                  <option
                    v-for="country in unilateralByRegion[region]"
                    :key="`u30-${country.code}`"
                    :value="country.code"
                  >
                    {{ country.name }}
                  </option>
                </optgroup>
                <optgroup label="Not on the 50-Country 30-Day Unilateral List">
                  <option value="US">United States (Check 240h Transit or L Visa)</option>
                  <option value="CZ">Czechia (Check 240h Transit or L Visa)</option>
                  <option value="LT">Lithuania (Check 240h Transit or L Visa)</option>
                  <option value="MX">Mexico (Check 240h Transit or L Visa)</option>
                  <option value="SG">Singapore (Separate Mutual 30-Day Agreement)</option>
                  <option value="TH">Thailand (Separate Mutual 30-Day Agreement)</option>
                  <option value="MY">Malaysia (Separate Mutual Visa-Free Agreement)</option>
                  <option value="AE">United Arab Emirates (Separate Mutual Agreement)</option>
                  <option value="QA">Qatar (Separate Mutual Agreement)</option>
                  <option value="IN">India</option>
                  <option value="PH">Philippines</option>
                  <option value="ZA">South Africa</option>
                  <option value="OTHER">Other / Unlisted Passport</option>
                </optgroup>
              </select>
            </div>

            <div class="space-y-1.5">
              <label for="unilateral-arrival-date" class="block text-xs font-semibold tracking-wide text-ink uppercase">
                2. Planned Arrival Date (Optional · China Time, UTC+8)
              </label>
              <input
                id="unilateral-arrival-date"
                v-model="unilateralForm.arrivalDate"
                type="date"
                min="2025-01-01"
                max="2035-12-31"
                class="w-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2.5 text-sm text-[var(--ink-primary)] focus:border-[var(--accent-pine)] focus:outline-none"
              >
            </div>

            <p class="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
              <strong class="text-[var(--ink-primary)]">Key difference vs. 240h Transit:</strong>
              {{ VISA_RULES.unilateral30DayPolicy.note }}
            </p>
          </form>

          <div
            class="flex flex-col justify-between gap-5 border p-5 sm:p-6 md:col-span-7"
            :class="
              !unilateralResult
                ? 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]'
                : unilateralResult.policyStatus === 'eligible'
                  ? 'border-[var(--accent-pine)]/40 bg-[var(--accent-pine-soft)]/50'
                  : unilateralResult.policyStatus === 'future_policy_unconfirmed'
                    ? 'border-[var(--border-strong)] bg-[var(--bg-muted)]'
                    : 'border-[var(--accent-seal)]/40 bg-[var(--accent-seal-soft)]/60'
            "
            aria-live="polite"
          >
            <div v-if="!unilateralResult" class="space-y-4">
              <span class="inline-flex items-center border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-[11px] tracking-[0.12em] text-[var(--ink-primary)] uppercase">
                Select Your Passport to Check 30-Day Eligibility
              </span>
              <p class="font-serif text-xl font-normal text-[var(--ink-primary)]">
                50 countries listed for 30-day unilateral visa-free entry
              </p>
              <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
                Covers United Kingdom, Canada, France, Germany, Italy, Spain, Australia, New Zealand, Japan, South Korea,
                Brazil, Argentina, Chile, Peru, Uruguay, Switzerland, Netherlands, Sweden, Norway, Russia, Saudi Arabia,
                Brunei, and 28 additional nations in NIA’s December 3, 2026 announcement.
              </p>
              <div class="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                <p class="editorial-eyebrow text-[var(--accent-pine)]">
                  VALIDITY WINDOW &amp; PERMITTED PURPOSES
                </p>
                <p class="mt-1.5 text-[var(--ink-primary)]">
                  <strong>Policy expiry:</strong> Valid through <strong>December 31, 2028</strong> (24:00 Beijing Time) for the 49 countries outside Brunei; Brunei has no specified end date.
                </p>
                <p class="mt-1 text-[var(--ink-secondary)]">
                  <strong class="text-[var(--ink-primary)]">Allowed purposes only:</strong> {{ VISA_RULES.unilateral30DayPolicy.purposes }}
                </p>
              </div>
            </div>

            <div v-else class="space-y-4">
              <div class="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3.5">
                <span
                  class="inline-flex items-center gap-2 px-3 py-1 font-mono text-[11px] font-medium tracking-[0.12em] uppercase"
                  :class="
                    unilateralResult.policyStatus === 'eligible'
                      ? 'bg-[var(--accent-pine)] text-[var(--bg-surface)]'
                      : unilateralResult.policyStatus === 'future_policy_unconfirmed'
                        ? 'bg-[var(--ink-primary)] text-[var(--bg-surface)]'
                        : 'bg-[var(--accent-seal)] text-[var(--bg-surface)]'
                  "
                >
                  {{
                    unilateralResult.policyStatus === 'eligible'
                      ? (unilateralResult.hasNoSpecifiedExpiry
                        ? 'Listed · 30-Day Visa-Free (No End Date)'
                        : 'Listed · 30-Day Visa-Free (Through Dec 31, 2028)')
                      : unilateralResult.policyStatus === 'future_policy_unconfirmed'
                        ? 'Future Policy Unconfirmed (After Dec 31, 2028)'
                        : 'Not on 50-Country 30-Day Unilateral List'
                  }}
                </span>
                <span class="text-xs font-semibold text-muted">
                  {{ unilateralResult.passportName }}
                </span>
              </div>

              <p class="text-sm leading-relaxed text-[var(--ink-primary)]">
                {{ unilateralResult.summary }}
              </p>

              <!-- Estimated 30-Day Countdown ONLY when entry date is within confirmed policy validity -->
              <div
                v-if="unilateralResult.policyStatus === 'eligible' && unilateralResult.deadlineLastMinuteDisplay"
                class="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4"
              >
                <p class="editorial-eyebrow text-[var(--accent-pine)]">
                  ESTIMATED 30-DAY STAY LIMIT (COUNTED FROM NEXT DAY 00:00 UTC+8)
                </p>
                <p class="mt-1 font-serif text-2xl font-normal text-[var(--ink-primary)]">
                  {{ unilateralResult.deadlineLastMinuteDisplay }}
                </p>
                <p class="mt-1 text-xs text-[var(--ink-secondary)]">
                  Exit Mainland China before <strong>{{ unilateralResult.deadlineExactCutoffDisplay }}</strong>
                  (arrival {{ unilateralResult.arrivalDisplay }}, 30-day clock starts {{ unilateralResult.clockStartDisplay }}).
                </p>
              </div>

              <!-- Explicit Future Policy Unconfirmed Notice (Never calculates 2029+ deadline) -->
              <div
                v-else-if="unilateralResult.policyStatus === 'future_policy_unconfirmed'"
                class="border border-[var(--accent-seal)]/50 bg-[var(--bg-surface)] p-4 text-xs leading-relaxed"
              >
                <p class="editorial-eyebrow text-[var(--accent-seal)]">
                  FUTURE POLICY UNCONFIRMED · NO 30-DAY STAY LIMIT CALCULATED
                </p>
                <p class="mt-1.5 text-[var(--ink-primary)]">
                  {{ unilateralResult.policyNotice }}
                </p>
                <p class="mt-1.5 text-[var(--ink-secondary)]">
                  Check the official NIA announcement closer to your trip for renewal updates, or confirm backup options
                  (240-hour visa-free transit or a Chinese tourist L visa) before purchasing non-refundable tickets.
                </p>
              </div>

              <!-- Permitted Travel Purposes & Validity Window Reminder -->
              <div
                v-if="unilateralResult.policyStatus !== 'not_listed'"
                class="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 text-xs leading-relaxed"
              >
                <p class="editorial-eyebrow text-[var(--accent-pine)]">
                  PERMITTED TRAVEL PURPOSES &amp; POLICY WINDOW
                </p>
                <ul class="mt-1.5 space-y-1 text-[var(--ink-secondary)]">
                  <li>
                    <strong class="text-[var(--ink-primary)]">Covered purposes:</strong> {{ unilateralResult.purposes }}
                  </li>
                  <li>
                    <strong class="text-[var(--ink-primary)]">Not covered:</strong> {{ unilateralResult.excludedPurposes }}
                  </li>
                  <li v-if="unilateralResult.policyNotice && unilateralResult.policyStatus === 'eligible'">
                    <strong class="text-[var(--ink-primary)]">Validity period:</strong> {{ unilateralResult.policyNotice }}
                  </li>
                </ul>
              </div>

              <div v-if="unilateralResult.policyStatus !== 'eligible'" class="pt-1">
                <button
                  type="button"
                  class="cursor-pointer border border-[var(--ink-primary)] bg-[var(--ink-primary)] px-4 py-2 font-mono text-[11px] tracking-[0.1em] text-[var(--bg-surface)] uppercase transition-colors hover:border-[var(--accent-seal)] hover:bg-[var(--accent-seal)]"
                  @click="activeMode = 'transit-240h'"
                >
                  Check 240-Hour Visa-Free Transit Instead →
                </button>
              </div>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-xs text-muted">
              <span>Source: NIA Q&amp;A on Unilateral Visa-Free Policy ({{ VISA_RULES.unilateral30DayPolicy.lastVerifiedDate }})</span>
              <a
                :href="VISA_RULES.unilateral30DayPolicy.authorityUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="font-semibold text-teal underline underline-offset-2 hover:text-teal-hover"
              >
                Read Official NIA Dec 3 Notice ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Official Verification Disclaimer (Mandatory Compliance Invariant) -->
    <aside
      aria-label="Official immigration verification disclaimer"
      class="border border-[var(--border-hairline)] border-l-2 border-l-[var(--accent-seal)] bg-[var(--bg-surface)] p-5"
    >
      <p class="text-xs font-bold tracking-widest text-cinnabar uppercase">
        Official Verification Disclaimer
      </p>
      <p class="mt-2 text-sm leading-relaxed text-ink">
        This pre-check estimator is an independent planning aid based on published National Immigration Administration (NIA)
        notices and does <strong>not</strong> constitute official border clearance or legal advice.
        Final boarding clearance and entry approval remain strictly at the discretion of your operating airline (Timatic check)
        and Chinese border inspection officers. Always verify your exact route, passport eligibility, and exit port directly via
        <a
          :href="VISA_RULES.policy.authorityUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="font-semibold text-teal underline underline-offset-2 hover:text-teal-hover"
        >
          NIA 240-Hour Transit Policy (57 Countries · 65 Ports) ↗
        </a>
        and
        <a
          :href="VISA_RULES.unilateral30DayPolicy.authorityUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="font-semibold text-teal underline underline-offset-2 hover:text-teal-hover"
        >
          NIA 30-Day Unilateral Visa-Free Q&amp;A (Dec 3, 2026) ↗
        </a>
        before booking non-refundable travel.
      </p>
    </aside>

    <!-- 3-Step Pre-Departure Affiliate Checklist -->
    <section aria-labelledby="transit-checklist-heading" class="space-y-4">
      <div class="space-y-1">
        <p class="editorial-eyebrow text-[var(--accent-pine)]">
          3-STEP PRE-DEPARTURE READINESS CHECKLIST
        </p>
        <h2 id="transit-checklist-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
          Lock In Connectivity, Intercity Rail &amp; Your Arrival Night
        </h2>
        <p class="max-w-3xl text-sm leading-relaxed text-muted">
          Once you verify your entry pathway against official NIA rules, prepare these three essentials before boarding so
          immigration proof of lodging, cross-province high-speed rail tickets, and Alipay/WeChat Pay data work smoothly from
          minute one.
        </p>
      </div>

      <div class="grid gap-5 md:grid-cols-3">
        <AffiliateCard
          placement-id="visa-step1-airalo-esim"
          page-slug="240-hour-visa-free-checker"
          :compact="true"
        />
        <AffiliateCard
          placement-id="visa-step2-trip-trains"
          page-slug="240-hour-visa-free-checker"
          :compact="true"
        />
        <AffiliateCard
          placement-id="visa-step3-trip-hotels"
          page-slug="240-hour-visa-free-checker"
          :compact="true"
          :path-override="arrivalHotelAffiliate.hotelPath"
          :query-override="arrivalHotelAffiliate.hotelQuery"
          :title-override="arrivalHotelAffiliate.title"
          :description-override="arrivalHotelAffiliate.description"
          :cta-label-override="arrivalHotelAffiliate.ctaLabel"
          :badge-override="arrivalHotelAffiliate.badge"
        />
      </div>
    </section>
  </div>
</template>
