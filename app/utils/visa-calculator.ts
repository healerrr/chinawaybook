import visaRulesData from '~/data/visa-rules.json'

export type CountryRegion = 'Europe' | 'Americas' | 'Oceania' | 'Asia'
export type PortTransportMode = 'air' | 'sea' | 'rail' | 'land'
export type ProvinceStayScope = 'whole-province' | 'designated-cities'

export interface EligibleCountry {
  code: string
  name: string
  region: CountryRegion
  note?: string
}

export interface NonEligiblePassportOption {
  code: string
  name: string
}

export interface TransitRegionOption {
  code: string
  name: string
  group: string
  isSpecialThirdRegion: boolean
}

export interface PermittedProvince {
  id: string
  name: string
  stayScope: ProvinceStayScope
  allowedAreas: string
}

export interface ApprovedEntryPort {
  id: string
  code: string
  name: string
  city: string
  provinceId: string
  transportMode: PortTransportMode
  popular?: boolean
}

export interface VisaRulesDataset {
  policy: {
    name: string
    authority: string
    authorityUrl: string
    maxHours: number
    countedCalendarDays: number
    timezone: string
    utcOffset: string
    clockStartRule: string
    minPassportValidityMonths: number
    lastVerifiedDate: string
    summaryCounts: {
      eligibleCountries: number
      approvedPorts: number
      permittedProvinces: number
    }
  }
  eligibleCountries: EligibleCountry[]
  nonEligiblePassportOptions: NonEligiblePassportOption[]
  transitRegions: TransitRegionOption[]
  provinces: PermittedProvince[]
  ports: ApprovedEntryPort[]
}

export const VISA_RULES = visaRulesData as VisaRulesDataset

export interface VisaCalculatorInput {
  passportCode: string
  entryPortId: string
  originRegionCode: string
  onwardRegionCode: string
  /** Local China Standard Time (UTC+8) arrival date in YYYY-MM-DD format */
  arrivalDate: string
  /** Local China Standard Time (UTC+8) arrival time in HH:mm (24-hour) format */
  arrivalTime: string
  hasConfirmedOnwardTicket?: boolean
  hasValidPassport?: boolean
}

export type VisaFailureCode =
  | 'INVALID_DATE_TIME'
  | 'INELIGIBLE_NATIONALITY'
  | 'UNAPPROVED_PORT'
  | 'SAME_ORIGIN_AND_ONWARD'
  | 'MAINLAND_CHINA_TRANSIT_ENDPOINT'
  | 'MISSING_ONWARD_TICKET'
  | 'INSUFFICIENT_PASSPORT_VALIDITY'

export interface VisaFailureReason {
  code: VisaFailureCode
  title: string
  detail: string
}

export interface VisaTimeline {
  arrivalDate: string
  arrivalTime: string
  arrivalIsoCst: string
  arrivalDisplay: string
  clockStartDate: string
  clockStartIsoCst: string
  clockStartDisplay: string
  /** Last valid calendar date before the 240-hour window expires at 23:59 CST */
  deadlineLastMinuteDate: string
  deadlineLastMinuteDisplay: string
  /** Exact 240-hour expiry boundary (00:00 CST on clockStartDate + 10 days) */
  deadlineExactCutoffDate: string
  deadlineExactCutoffIsoCst: string
  deadlineExactCutoffDisplay: string
  arrivalDayBonusMinutes: number
  arrivalDayBonusFormatted: string
  totalMaxStayMinutes: number
  totalMaxStayFormatted: string
  countedCalendarDays: number
}

export interface VisaCalculationResult {
  eligible: boolean
  status: 'eligible' | 'ineligible' | 'invalid_input'
  reasons: VisaFailureReason[]
  warnings: string[]
  routeSummary: {
    passportName: string
    originCode: string
    originName: string
    entryPortName: string
    entryPortCode: string
    entryProvinceName: string
    entryProvinceScope: ProvinceStayScope | null
    entryProvinceAllowedAreas: string
    onwardCode: string
    onwardName: string
    usesSpecialThirdRegion: boolean
  }
  timeline: VisaTimeline | null
  allowedProvincesCount: number
}

const WEEKDAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const
const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const
const SPECIAL_THIRD_REGION_CODES = new Set(['HK', 'MO', 'TW'])
const MAINLAND_CHINA_CODES = new Set(['CN', 'CHN', 'MAINLAND_CN'])
const ONE_DAY_MS = 24 * 60 * 60 * 1000
const COUNTED_HOURS = 240
const COUNTED_DAYS = 10

const eligibleCountryMap = new Map<string, EligibleCountry>(
  VISA_RULES.eligibleCountries.map((country) => [country.code.toUpperCase(), country]),
)

const nonEligiblePassportMap = new Map<string, NonEligiblePassportOption>(
  VISA_RULES.nonEligiblePassportOptions.map((option) => [option.code.toUpperCase(), option]),
)

const transitRegionMap = new Map<string, TransitRegionOption>(
  VISA_RULES.transitRegions.map((region) => [region.code.toUpperCase(), region]),
)

const provinceMap = new Map<string, PermittedProvince>(
  VISA_RULES.provinces.map((province) => [province.id, province]),
)

const portMap = new Map<string, ApprovedEntryPort>(
  VISA_RULES.ports.map((port) => [port.id, port]),
)

function pad2(value: number): string {
  return String(value).padStart(2, '0')
}

function formatUtcDateIso(utcMs: number): string {
  const date = new Date(utcMs)
  return `${date.getUTCFullYear()}-${pad2(date.getUTCMonth() + 1)}-${pad2(date.getUTCDate())}`
}

function formatUtcDateHuman(utcMs: number): string {
  const date = new Date(utcMs)
  const weekday = WEEKDAY_NAMES[date.getUTCDay()] ?? ''
  const month = MONTH_NAMES[date.getUTCMonth()] ?? ''
  const day = date.getUTCDate()
  const year = date.getUTCFullYear()
  return `${weekday}, ${month} ${day}, ${year}`
}

function formatDurationMinutes(totalMinutes: number): string {
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60
  if (minutes === 0) {
    return `${hours}h`
  }
  return `${hours}h ${pad2(minutes)}m`
}

export interface ParsedCstDateTime {
  year: number
  month: number
  day: number
  hour: number
  minute: number
  midnightUtcMs: number
}

/**
 * Strictly validates a YYYY-MM-DD date and HH:mm 24-hour time without letting
 * JavaScript's Date constructor silently roll over invalid calendar dates
 * such as 2025-02-29 or 2026-04-31.
 */
export function parseCstDateTime(arrivalDate: string, arrivalTime: string): ParsedCstDateTime | null {
  const dateMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(arrivalDate.trim())
  const timeMatch = /^(\d{2}):(\d{2})$/.exec(arrivalTime.trim())
  if (!dateMatch || !timeMatch) {
    return null
  }

  const year = Number(dateMatch[1])
  const month = Number(dateMatch[2])
  const day = Number(dateMatch[3])
  const hour = Number(timeMatch[1])
  const minute = Number(timeMatch[2])

  if (year < 2020 || year > 2100 || month < 1 || month > 12 || day < 1 || day > 31) {
    return null
  }
  if (hour < 0 || hour > 23 || minute < 0 || minute > 59) {
    return null
  }

  const midnightUtcMs = Date.UTC(year, month - 1, day, 0, 0, 0, 0)
  const verify = new Date(midnightUtcMs)
  if (
    verify.getUTCFullYear() !== year
    || verify.getUTCMonth() + 1 !== month
    || verify.getUTCDate() !== day
  ) {
    return null
  }

  return { year, month, day, hour, minute, midnightUtcMs }
}

/**
 * Computes the official 240-hour visa-free transit deadline counted from 00:00
 * China Standard Time (UTC+8, no DST) on the calendar day following arrival.
 */
export function calculate240HourTimeline(arrivalDate: string, arrivalTime: string): VisaTimeline | null {
  const parsed = parseCstDateTime(arrivalDate, arrivalTime)
  if (!parsed) {
    return null
  }

  const normalizedDate = `${parsed.year}-${pad2(parsed.month)}-${pad2(parsed.day)}`
  const normalizedTime = `${pad2(parsed.hour)}:${pad2(parsed.minute)}`

  const clockStartUtcMs = parsed.midnightUtcMs + ONE_DAY_MS
  const deadlineExactCutoffUtcMs = clockStartUtcMs + COUNTED_DAYS * ONE_DAY_MS
  const deadlineLastDayUtcMs = deadlineExactCutoffUtcMs - ONE_DAY_MS

  const clockStartDate = formatUtcDateIso(clockStartUtcMs)
  const deadlineLastMinuteDate = formatUtcDateIso(deadlineLastDayUtcMs)
  const deadlineExactCutoffDate = formatUtcDateIso(deadlineExactCutoffUtcMs)

  const arrivalMinutesIntoDay = parsed.hour * 60 + parsed.minute
  const arrivalDayBonusMinutes = 24 * 60 - arrivalMinutesIntoDay
  const totalMaxStayMinutes = COUNTED_HOURS * 60 + arrivalDayBonusMinutes

  return {
    arrivalDate: normalizedDate,
    arrivalTime: normalizedTime,
    arrivalIsoCst: `${normalizedDate}T${normalizedTime}:00+08:00`,
    arrivalDisplay: `${formatUtcDateHuman(parsed.midnightUtcMs)} · ${normalizedTime} CST (UTC+8)`,
    clockStartDate,
    clockStartIsoCst: `${clockStartDate}T00:00:00+08:00`,
    clockStartDisplay: `${formatUtcDateHuman(clockStartUtcMs)} · 00:00 CST`,
    deadlineLastMinuteDate,
    deadlineLastMinuteDisplay: `${formatUtcDateHuman(deadlineLastDayUtcMs)} · 23:59 CST`,
    deadlineExactCutoffDate,
    deadlineExactCutoffIsoCst: `${deadlineExactCutoffDate}T00:00:00+08:00`,
    deadlineExactCutoffDisplay: `${formatUtcDateHuman(deadlineExactCutoffUtcMs)} · 00:00 CST`,
    arrivalDayBonusMinutes,
    arrivalDayBonusFormatted: formatDurationMinutes(arrivalDayBonusMinutes),
    totalMaxStayMinutes,
    totalMaxStayFormatted: formatDurationMinutes(totalMaxStayMinutes),
    countedCalendarDays: COUNTED_DAYS,
  }
}

function resolveRegionName(code: string): string {
  const normalized = code.trim().toUpperCase()
  if (MAINLAND_CHINA_CODES.has(normalized)) {
    return 'Mainland China'
  }
  const region = transitRegionMap.get(normalized)
  if (region) {
    return region.name
  }
  const eligibleCountry = eligibleCountryMap.get(normalized)
  if (eligibleCountry) {
    return eligibleCountry.name
  }
  const nonEligible = nonEligiblePassportMap.get(normalized)
  if (nonEligible) {
    return nonEligible.name
  }
  return normalized || 'Unspecified'
}

function resolvePassportName(code: string): string {
  const normalized = code.trim().toUpperCase()
  const eligible = eligibleCountryMap.get(normalized)
  if (eligible) {
    return eligible.name
  }
  const nonEligible = nonEligiblePassportMap.get(normalized)
  if (nonEligible) {
    return nonEligible.name
  }
  return normalized || 'Unspecified Passport'
}

export function calculateVisaTransitEligibility(input: VisaCalculatorInput): VisaCalculationResult {
  const passportCode = input.passportCode.trim().toUpperCase()
  const originCode = input.originRegionCode.trim().toUpperCase()
  const onwardCode = input.onwardRegionCode.trim().toUpperCase()
  const port = portMap.get(input.entryPortId.trim())
  const province = port ? provinceMap.get(port.provinceId) : undefined
  const eligibleCountry = eligibleCountryMap.get(passportCode)

  const timeline = calculate240HourTimeline(input.arrivalDate, input.arrivalTime)
  const reasons: VisaFailureReason[] = []
  const warnings: string[] = []

  if (!timeline) {
    reasons.push({
      code: 'INVALID_DATE_TIME',
      title: 'Invalid Arrival Date or Time',
      detail: 'Enter a valid local China Standard Time (UTC+8) calendar date (YYYY-MM-DD) and 24-hour time (HH:mm).',
    })
  }

  if (!eligibleCountry) {
    reasons.push({
      code: 'INELIGIBLE_NATIONALITY',
      title: 'Passport Not in the 57-Country 240-Hour Transit List',
      detail: `${resolvePassportName(passportCode)} is not listed among the ${VISA_RULES.policy.summaryCounts.eligibleCountries} nationalities eligible for China’s 240-hour visa-free transit scheme. Check whether you qualify for a separate bilateral/unilateral visa exemption or apply for a standard Chinese visa.`,
    })
  }

  if (!port || !province) {
    reasons.push({
      code: 'UNAPPROVED_PORT',
      title: 'Entry Port Not Designated for 240-Hour Transit',
      detail: `Selected port "${input.entryPortId || 'Unknown'}" is not one of the ${VISA_RULES.policy.summaryCounts.approvedPorts} NIA-approved 240-hour visa-free transit ports.`,
    })
  }

  if (MAINLAND_CHINA_CODES.has(originCode) || MAINLAND_CHINA_CODES.has(onwardCode)) {
    reasons.push({
      code: 'MAINLAND_CHINA_TRANSIT_ENDPOINT',
      title: 'Origin and Onward Endpoints Must Be Outside Mainland China',
      detail: 'Both the departure point immediately before entering Mainland China and the onward destination immediately after leaving must be countries or regions outside Mainland China (Hong Kong SAR, Macao SAR, and Taiwan qualify).',
    })
  } else if (!originCode || !onwardCode || originCode === onwardCode) {
    reasons.push({
      code: 'SAME_ORIGIN_AND_ONWARD',
      title: 'Round-Trip Routing Does Not Qualify as Transit to a Third Country/Region',
      detail: `Flying or traveling ${resolveRegionName(originCode)} → Mainland China → ${resolveRegionName(onwardCode)} returns to the same country or region. You must depart to a different third country or region (for example, adding Hong Kong SAR, Macao SAR, Taiwan, Japan, or South Korea as your next stop).`,
    })
  }

  if (input.hasValidPassport === false) {
    reasons.push({
      code: 'INSUFFICIENT_PASSPORT_VALIDITY',
      title: 'Passport Validity Below Minimum Requirement',
      detail: `NIA regulations require your international travel document to remain valid for at least ${VISA_RULES.policy.minPassportValidityMonths} months beyond entry (many airlines enforce 6 months—verify with your carrier).`,
    })
  }

  if (input.hasConfirmedOnwardTicket === false) {
    reasons.push({
      code: 'MISSING_ONWARD_TICKET',
      title: 'Confirmed Onward Interline Ticket Required',
      detail: 'You must present a confirmed onward air, rail, or ferry ticket with a fixed departure date and seat to a third country or region before the 240-hour deadline expires.',
    })
  }

  const usesSpecialThirdRegion =
    SPECIAL_THIRD_REGION_CODES.has(originCode) || SPECIAL_THIRD_REGION_CODES.has(onwardCode)

  if (usesSpecialThirdRegion && !reasons.some((r) => r.code === 'SAME_ORIGIN_AND_ONWARD')) {
    warnings.push(
      'Hong Kong SAR, Macao SAR, and Taiwan are treated as valid third regions under NIA transit rules as long as your immediate arrival region and onward destination region are different.',
    )
  }

  if (province?.stayScope === 'designated-cities') {
    warnings.push(
      `${province.name} restricts 240-hour transit stays to ${province.allowedAreas}. Cross-provincial travel into other approved 24-province stay zones is permitted, but stay strictly inside designated boundaries.`,
    )
  }

  if (port && port.transportMode === 'rail') {
    warnings.push(
      'For rail port entry, confirm that your cross-border train itinerary and confirmed onward exit ticket meet both border inspection and carrier boarding requirements.',
    )
  }

  const hasInvalidDateTime = reasons.some((reason) => reason.code === 'INVALID_DATE_TIME')
  const eligible = reasons.length === 0
  const status: VisaCalculationResult['status'] = hasInvalidDateTime
    ? 'invalid_input'
    : eligible
      ? 'eligible'
      : 'ineligible'

  return {
    eligible,
    status,
    reasons,
    warnings,
    routeSummary: {
      passportName: resolvePassportName(passportCode),
      originCode,
      originName: resolveRegionName(originCode),
      entryPortName: port?.name ?? 'Unapproved / Unknown Port',
      entryPortCode: port?.code ?? 'N/A',
      entryProvinceName: province?.name ?? 'Unapproved Region',
      entryProvinceScope: province?.stayScope ?? null,
      entryProvinceAllowedAreas: province?.allowedAreas ?? 'Not applicable',
      onwardCode,
      onwardName: resolveRegionName(onwardCode),
      usesSpecialThirdRegion,
    },
    timeline,
    allowedProvincesCount: VISA_RULES.policy.summaryCounts.permittedProvinces,
  }
}

export function getEligibleCountriesByRegion(): Record<CountryRegion, EligibleCountry[]> {
  const grouped: Record<CountryRegion, EligibleCountry[]> = {
    Europe: [],
    Americas: [],
    Oceania: [],
    Asia: [],
  }

  for (const country of VISA_RULES.eligibleCountries) {
    grouped[country.region].push(country)
  }

  return grouped
}

export interface ProvincePortsGroup {
  province: PermittedProvince
  ports: ApprovedEntryPort[]
}

export function getPortsGroupedByProvince(): ProvincePortsGroup[] {
  const portsByProvince = new Map<string, ApprovedEntryPort[]>()
  for (const port of VISA_RULES.ports) {
    const existing = portsByProvince.get(port.provinceId)
    if (existing) {
      existing.push(port)
    } else {
      portsByProvince.set(port.provinceId, [port])
    }
  }

  return VISA_RULES.provinces.map((province) => ({
    province,
    ports: portsByProvince.get(province.id) ?? [],
  }))
}
