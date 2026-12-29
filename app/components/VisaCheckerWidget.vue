<script setup lang="ts">
import { computed, reactive } from 'vue'
import {
  VISA_RULES,
  calculateVisaTransitEligibility,
  getEligibleCountriesByRegion,
  getPortsGroupedByProvince,
  type CountryRegion,
} from '~/utils/visa-calculator'

const form = reactive({
  passportCode: 'US',
  originRegionCode: 'US',
  entryPortId: 'pek',
  onwardRegionCode: 'JP',
  arrivalDate: '2026-05-15',
  arrivalTime: '14:30',
  hasConfirmedOnwardTicket: true,
  hasValidPassport: true,
})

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

const result = computed(() =>
  calculateVisaTransitEligibility({
    passportCode: form.passportCode,
    entryPortId: form.entryPortId,
    originRegionCode: form.originRegionCode,
    onwardRegionCode: form.onwardRegionCode,
    arrivalDate: form.arrivalDate,
    arrivalTime: form.arrivalTime,
    hasConfirmedOnwardTicket: form.hasConfirmedOnwardTicket,
    hasValidPassport: form.hasValidPassport,
  }),
)

interface ScenarioPreset {
  id: string
  label: string
  note: string
  apply: () => void
}

const presets: ScenarioPreset[] = [
  {
    id: 'us-pek-jp',
    label: 'US → Beijing → Japan',
    note: 'Classic 10-day eligible transit',
    apply: () => {
      form.passportCode = 'US'
      form.originRegionCode = 'US'
      form.entryPortId = 'pek'
      form.onwardRegionCode = 'JP'
      form.arrivalDate = '2026-05-15'
      form.arrivalTime = '14:30'
      form.hasConfirmedOnwardTicket = true
      form.hasValidPassport = true
    },
  },
  {
    id: 'uk-pvg-hk',
    label: 'UK → Shanghai → Hong Kong',
    note: 'Valid third-region exit',
    apply: () => {
      form.passportCode = 'GB'
      form.originRegionCode = 'GB'
      form.entryPortId = 'pvg'
      form.onwardRegionCode = 'HK'
      form.arrivalDate = '2026-10-12'
      form.arrivalTime = '06:20'
      form.hasConfirmedOnwardTicket = true
      form.hasValidPassport = true
    },
  },
  {
    id: 'au-wkl-sg',
    label: 'HK → West Kowloon Rail → Singapore',
    note: 'GBA high-speed rail port',
    apply: () => {
      form.passportCode = 'AU'
      form.originRegionCode = 'HK'
      form.entryPortId = 'wkln-rail'
      form.onwardRegionCode = 'SG'
      form.arrivalDate = '2026-12-28'
      form.arrivalTime = '19:40'
      form.hasConfirmedOnwardTicket = true
      form.hasValidPassport = true
    },
  },
  {
    id: 'round-trip-fail',
    label: 'US → Beijing → US (Invalid)',
    note: 'See round-trip rejection',
    apply: () => {
      form.passportCode = 'US'
      form.originRegionCode = 'US'
      form.entryPortId = 'pek'
      form.onwardRegionCode = 'US'
      form.arrivalDate = '2026-05-15'
      form.arrivalTime = '14:30'
      form.hasConfirmedOnwardTicket = true
      form.hasValidPassport = true
    },
  },
]

function swapEndpoints(): void {
  const previousOrigin = form.originRegionCode
  form.originRegionCode = form.onwardRegionCode
  form.onwardRegionCode = previousOrigin
}
</script>

<template>
  <div class="space-y-8">
    <section
      aria-labelledby="calculator-heading"
      class="exhibition-card overflow-hidden"
    >
      <div class="border-b border-[var(--border-hairline)] bg-[var(--bg-muted)] px-5 py-4 sm:px-6">
        <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div class="space-y-0.5">
            <p class="editorial-eyebrow text-[var(--accent-pine)]">
              INTERACTIVE TRANSIT ELIGIBILITY &amp; DEADLINE CALCULATOR
            </p>
            <h2 id="calculator-heading" class="font-serif text-xl font-normal text-[var(--ink-primary)] sm:text-2xl">
              Check Your 240-Hour Transit Window
            </h2>
          </div>

          <div class="flex flex-wrap gap-2" role="group" aria-label="Example transit scenarios">
            <button
              v-for="preset in presets"
              :key="preset.id"
              type="button"
              class="border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-pine)] hover:text-[var(--accent-pine)]"
              :title="preset.note"
              @click="preset.apply()"
            >
              {{ preset.label }}
            </button>
          </div>
        </div>
      </div>

      <div class="grid gap-8 p-5 sm:p-6 md:grid-cols-12">
        <!-- Input Form (Compact 2-Column Pairings so Form & Result Fit Side-by-Side from 768px+) -->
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
              >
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
              >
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
              >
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
                  class="text-xs font-semibold text-teal underline decoration-border-strong underline-offset-2 hover:text-teal-hover"
                  @click="swapEndpoints"
                >
                  Swap A ↔ B
                </button>
              </div>
              <select
                id="visa-onward"
                v-model="form.onwardRegionCode"
                class="w-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2.5 text-sm text-[var(--ink-primary)] focus:border-[var(--accent-pine)] focus:outline-none"
              >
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
              >
            </div>
          </div>

          <fieldset class="space-y-2.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
            <legend class="px-1 text-xs font-bold tracking-wider text-muted uppercase">
              Mandatory Border Inspection Conditions
            </legend>
            <label class="flex items-start gap-2.5 text-sm text-ink">
              <input
                v-model="form.hasConfirmedOnwardTicket"
                type="checkbox"
                class="mt-0.5 h-4 w-4 border-border-strong accent-teal"
              >
              <span>
                I hold (or will book before boarding) a confirmed air, rail, or ferry ticket with a fixed date &amp; seat to
                <strong>{{ result.routeSummary.onwardName }}</strong>.
              </span>
            </label>
            <label class="flex items-start gap-2.5 text-sm text-ink">
              <input
                v-model="form.hasValidPassport"
                type="checkbox"
                class="mt-0.5 h-4 w-4 border-border-strong accent-teal"
              >
              <span>
                My passport has at least <strong>3 months</strong> remaining validity (6+ months recommended for airline check-in).
              </span>
            </label>
          </fieldset>
        </form>

        <!-- Result Panel -->
        <div
          class="flex flex-col justify-between gap-5 border p-5 sm:p-6 md:col-span-6"
          :class="
            result.eligible
              ? 'border-[var(--accent-pine)]/40 bg-[var(--accent-pine-soft)]/50'
              : 'border-[var(--accent-seal)]/40 bg-[var(--accent-seal-soft)]/60'
          "
          aria-live="polite"
        >
          <div class="space-y-5">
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
                {{ result.eligible ? 'Eligible · 240-Hour Transit' : 'Does Not Qualify' }}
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

            <!-- Exact Deadline Calculation -->
            <div
              v-if="result.timeline"
              class="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4"
            >
              <p class="text-xs font-bold tracking-wider uppercase" :class="result.eligible ? 'text-teal' : 'text-muted'">
                {{ result.eligible ? 'Official Latest Departure Deadline (CST · UTC+8)' : 'Reference 240-Hour Window (If Route & Passport Qualified)' }}
              </p>
              <p class="mt-1 font-serif text-2xl font-normal tracking-tight text-ink sm:text-3xl">
                {{ result.timeline.deadlineLastMinuteDisplay }}
              </p>
              <p class="mt-1 text-xs text-muted">
                You must clear Mainland China exit immigration <strong>before {{ result.timeline.deadlineExactCutoffDisplay }}</strong>.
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
                    Total Possible Stay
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
                Issues Blocking 240-Hour Eligibility ({{ result.reasons.length }})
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

            <!-- Stay Area & Policy Warnings -->
            <div class="space-y-2">
              <div class="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 text-xs leading-relaxed text-[var(--ink-secondary)]">
                <strong class="text-ink">Permitted Travel Zone:</strong>
                Cross-provincial travel is permitted across all {{ result.allowedProvincesCount }} approved provincial-level regions.
                Entry region scope ({{ result.routeSummary.entryProvinceName }}):
                <span class="font-semibold text-ink">{{ result.routeSummary.entryProvinceAllowedAreas }}</span>.
              </div>

              <div
                v-for="(warning, idx) in result.warnings"
                :key="idx"
                class="border border-[var(--accent-pine)]/35 bg-[var(--bg-surface)] p-3 text-xs leading-relaxed text-[var(--ink-primary)]"
              >
                <span class="font-bold text-teal">Note:</span> {{ warning }}
              </div>
            </div>
          </div>

          <p class="border-t border-border pt-3 text-xs text-muted">
            Dataset verified {{ VISA_RULES.policy.lastVerifiedDate }} · {{ VISA_RULES.policy.summaryCounts.eligibleCountries }} countries ·
            {{ VISA_RULES.policy.summaryCounts.approvedPorts }} ports · {{ VISA_RULES.policy.summaryCounts.permittedProvinces }} provinces.
          </p>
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
        This calculator is an independent planning aid based on published National Immigration Administration (NIA) 240-hour
        visa-free transit policies and does <strong>not</strong> constitute legal or immigration advice. Final boarding
        clearance and entry approval remain strictly at the discretion of your operating airline (Timatic check) and Chinese
        border inspection officers. Always confirm your exact route, passport eligibility, and port status directly with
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
          Once your transit window is confirmed, prepare these three essentials before boarding so immigration proof of lodging,
          cross-province high-speed rail tickets, and Alipay/WeChat Pay data work smoothly from minute one.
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
