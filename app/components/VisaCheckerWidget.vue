<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { trackEditorialEvent } from '~/utils/analytics'
import {
  VISA_RULES,
  calculateVisaTransitEligibility,
  getEligibleCountriesByRegion,
  getPortsGroupedByProvince,
  type CountryRegion,
} from '~/utils/visa-calculator'

const form = reactive({
  passportCode: '',
  originRegionCode: '',
  entryPortId: '',
  onwardRegionCode: '',
  arrivalDate: '',
  arrivalTime: '14:30',
  hasConfirmedOnwardTicket: false,
  hasValidPassport: false,
})

const activeExampleLabel = ref<string>('')

const regionOrder: CountryRegion[] = ['Americas', 'Europe', 'Oceania', 'Asia']
const eligibleByRegion = getEligibleCountriesByRegion()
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
    hasConfirmedOnwardTicket: form.hasConfirmedOnwardTicket,
    hasValidPassport: form.hasValidPassport,
  })
})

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
      form.passportCode = 'US'
      form.originRegionCode = 'US'
      form.entryPortId = 'pek'
      form.onwardRegionCode = 'JP'
      form.arrivalDate = '2026-05-15'
      form.arrivalTime = '14:30'
      form.hasConfirmedOnwardTicket = true
      form.hasValidPassport = true
      activeExampleLabel.value = 'Example: US → Beijing (PEK) → Japan'
    },
  },
  {
    id: 'uk-pvg-hk',
    label: 'Example: UK → Shanghai → HK',
    note: 'Load sample Hong Kong third-region exit',
    apply: () => {
      form.passportCode = 'GB'
      form.originRegionCode = 'GB'
      form.entryPortId = 'pvg'
      form.onwardRegionCode = 'HK'
      form.arrivalDate = '2026-10-12'
      form.arrivalTime = '06:20'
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
      form.passportCode = 'AU'
      form.originRegionCode = 'HK'
      form.entryPortId = 'wkln-rail'
      form.onwardRegionCode = 'SG'
      form.arrivalDate = '2026-12-28'
      form.arrivalTime = '19:40'
      form.hasConfirmedOnwardTicket = true
      form.hasValidPassport = true
      activeExampleLabel.value = 'Example: Hong Kong → West Kowloon Rail → Singapore'
    },
  },
  {
    id: 'round-trip-fail',
    label: 'Example: US → Beijing → US (Invalid)',
    note: 'See why round-trip routes fail 240h TWOV',
    apply: () => {
      form.passportCode = 'US'
      form.originRegionCode = 'US'
      form.entryPortId = 'pek'
      form.onwardRegionCode = 'US'
      form.arrivalDate = '2026-05-15'
      form.arrivalTime = '14:30'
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
      form.originRegionCode,
      form.onwardRegionCode,
      form.arrivalDate,
      res.eligible ? '1' : '0',
      isDemo ? 'demo' : 'user',
    ].join('|')
    if (key === lastTrackedKey.value) {
      return
    }
    lastTrackedKey.value = key
    trackEditorialEvent('visa_check_completed', {
      eligible: res.eligible,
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
</script>

<template>
  <div class="space-y-8">
    <section
      aria-labelledby="calculator-heading"
      class="exhibition-card overflow-hidden"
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
                    {{ option.name }} (Not Eligible for 240h TWOV)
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
                    {{ port.name }} [{{ port.code }} · {{ port.transportMode.toUpperCase() }}]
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
                  Select departure country/region...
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
                    {{ region.name }}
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
                  Select onward country/region...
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
                    {{ region.name }}
                  </option>
                </optgroup>
              </select>
            </div>
          </div>

          <div class="grid gap-4 sm:grid-cols-2">
            <div class="space-y-1.5">
              <label for="visa-arrival-date" class="block text-sm font-semibold text-ink">
                5. Local Arrival Date (China CST)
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
              {{ result ? (result.eligible ? 'View Pre-Check Result & Stay Limit ↓' : 'View Blocking Reasons ↓') : 'View Pre-Check Panel ↓' }}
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
              : result.eligible
                ? 'border-[var(--accent-pine)]/40 bg-[var(--accent-pine-soft)]/50'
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
                port, departure region, onward third region, and arrival date—or load one of the clearly marked
                <strong>Example</strong> scenarios above.
              </p>
            </div>

            <div class="grid gap-3 sm:grid-cols-2">
              <div class="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 text-xs leading-relaxed">
                <p class="editorial-eyebrow text-[var(--accent-pine)]">
                  CHECKED BY THIS TOOL
                </p>
                <ul class="mt-2 space-y-1 text-[var(--ink-secondary)]">
                  <li>· 57 eligible passport nationalities</li>
                  <li>· 65 approved NIA entry ports</li>
                  <li>· Third-region A → China → B rule</li>
                  <li>· Next-day 00:00 CST + 240h estimate</li>
                </ul>
              </div>

              <div class="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 text-xs leading-relaxed">
                <p class="editorial-eyebrow text-[var(--accent-seal)]">
                  CONFIRM SEPARATELY
                </p>
                <ul class="mt-2 space-y-1 text-[var(--ink-secondary)]">
                  <li>· Your specific exit port &amp; departure time</li>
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
                Official NIA Policy Notice ↗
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
                  result.eligible
                    ? 'bg-[var(--accent-pine)] text-[var(--bg-surface)]'
                    : 'bg-[var(--accent-seal)] text-[var(--bg-surface)]'
                "
              >
                <span class="inline-block h-2 w-2 rounded-full bg-white" aria-hidden="true" />
                {{ result.eligible ? 'Pre-Check Passed · Confirm Exit & Zone' : 'Does Not Qualify (240h TWOV)' }}
              </span>
              <span class="text-xs font-semibold text-muted">
                Passport: {{ result.routeSummary.passportName }}
              </span>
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
                  {{ result.routeSummary.entryPortCode }} · {{ result.routeSummary.entryProvinceName }}
                </span>
                <span class="text-teal" aria-hidden="true">→</span>
                <span
                  class="border border-[var(--border-hairline)] px-2.5 py-1"
                  :class="
                    result.routeSummary.originCode === result.routeSummary.onwardCode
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
                {{ result.eligible ? 'Estimated Stay Limit (240h Rule · CST / UTC+8)' : 'Reference 240-Hour Stay Limit (If Route & Passport Qualified)' }}
              </p>
              <p class="mt-1 font-serif text-2xl font-normal tracking-tight text-ink sm:text-3xl">
                {{ result.timeline.deadlineLastMinuteDisplay }}
              </p>
              <p class="mt-1 text-xs text-muted">
                Under the next-day 00:00 CST counting rule, you must clear Mainland China exit inspection
                <strong>before {{ result.timeline.deadlineExactCutoffDisplay }}</strong> (not verified against your departure ticket).
              </p>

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

            <!-- Failure Reasons -->
            <div v-if="result.reasons.length > 0" class="space-y-2.5">
              <p class="text-xs font-bold tracking-wider text-cinnabar uppercase">
                Issues Blocking 240-Hour Pre-Check ({{ result.reasons.length }})
              </p>
              <ul class="space-y-2">
                <li
                  v-for="reason in result.reasons"
                  :key="reason.code"
                  class="border border-[var(--accent-seal)]/35 bg-[var(--bg-surface)] p-3 text-sm"
                >
                  <p class="font-bold text-cinnabar">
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
                  STILL TO CONFIRM BEFORE BOARDING (NOT COLLECTED IN THIS FORM)
                </p>
                <ul class="mt-1.5 space-y-1 text-[var(--ink-primary)]">
                  <li>· <strong>Exit Port &amp; Time:</strong> Your departure must exit via an approved 240h port before the cutoff timestamp.</li>
                  <li>· <strong>Confirmed Interline Ticket:</strong> Carry printed/digital fixed-date seat proof to {{ result.routeSummary.onwardName }}.</li>
                  <li>· <strong>Permitted Stay Zone ({{ result.routeSummary.entryProvinceName }}):</strong> {{ result.routeSummary.entryProvinceAllowedAreas }} (plus cross-province travel across all {{ result.allowedProvincesCount }} approved regions).</li>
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
              Verified {{ VISA_RULES.policy.lastVerifiedDate }} · {{ VISA_RULES.policy.summaryCounts.eligibleCountries }} countries ·
              {{ VISA_RULES.policy.summaryCounts.approvedPorts }} ports
            </span>
            <a
              :href="VISA_RULES.policy.authorityUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="font-semibold text-teal underline underline-offset-2 hover:text-teal-hover"
            >
              Verify on Official NIA Portal ↗
            </a>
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
        240-hour visa-free transit rules and does <strong>not</strong> constitute official border clearance or legal advice.
        Final boarding clearance and entry approval remain strictly at the discretion of your operating airline (Timatic check)
        and Chinese border inspection officers. Always confirm your exact route, exit port, passport eligibility, and port
        status directly with
        <a
          :href="VISA_RULES.policy.authorityUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="font-semibold text-teal underline underline-offset-2 hover:text-teal-hover"
        >
          China’s National Immigration Administration (NIA)
        </a>
        or your nearest Chinese embassy/consulate before booking non-refundable travel.
      </p>
    </aside>

    <!-- 3-Step Pre-Departure Affiliate Checklist -->
    <section aria-labelledby="transit-checklist-heading" class="space-y-4">
      <div class="space-y-1">
        <p class="editorial-eyebrow text-[var(--accent-pine)]">
          3-STEP 240-HOUR TRANSIT READINESS CHECKLIST
        </p>
        <h2 id="transit-checklist-heading" class="font-serif text-2xl font-normal text-[var(--ink-primary)] sm:text-3xl">
          Lock In Connectivity, Intercity Rail &amp; Your Arrival Night
        </h2>
        <p class="max-w-3xl text-sm leading-relaxed text-muted">
          Once you verify your transit eligibility against official NIA rules, prepare these three essentials before boarding so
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
        />
      </div>
    </section>
  </div>
</template>
