export interface PreFlightChecklistItem {
  id: string
  phase: 'before-booking' | 'before-departure' | 'at-gate'
  title: string
  detail: string
  linkLabel?: string
  linkTo?: string
  badge?: string
}

export interface PreFlightChecklistPhase {
  id: PreFlightChecklistItem['phase']
  number: string
  title: string
  timing: string
  items: PreFlightChecklistItem[]
}

export const PREFLIGHT_STORAGE_KEY = 'chinawaybook_preflight_checklist_v1'

export const PREFLIGHT_CHECKLIST_ITEMS: readonly PreFlightChecklistItem[] = [
  {
    id: 'visa-pathway',
    phase: 'before-booking',
    title: 'Confirm 240-Hour Transit or 30-Day Unilateral Visa-Free Eligibility',
    detail: 'Verify your passport nationality, approved entry/exit ports, and whether round-trip flights qualify under the 50-country 30-day policy before booking non-refundable fares.',
    linkLabel: 'Open Entry & Visa Calculator →',
    linkTo: '/tools/240-hour-visa-free-checker/',
    badge: 'Critical',
  },
  {
    id: 'passport-validity',
    phase: 'before-booking',
    title: 'Verify Passport Validity (6+ Months Recommended)',
    detail: 'NIA requires at least 3 months remaining validity for 240-hour transit, while many international airlines enforce 6 months at check-in.',
  },
  {
    id: 'first-night-hotel',
    phase: 'before-booking',
    title: 'Book Refundable Foreign-Guest-Friendly Hotels Near Metro Hubs',
    detail: 'Save a PDF/screenshot of your first-night hotel booking (with Chinese street address) for immigration arrival cards and airport taxi transfers.',
    linkLabel: 'Compare City Neighborhoods →',
    linkTo: '/cities/',
  },
  {
    id: 'museum-clocks',
    phase: 'before-booking',
    title: 'Set Calendar Alerts for 7-Day Monument & 15-Day Rail Ticket Releases',
    detail: 'Forbidden City tickets open 7 days ahead at 20:00 Beijing time; China Railway 12306 bullet trains release exactly 15 days before departure.',
    linkLabel: 'High-Speed Rail Booking Guide →',
    linkTo: '/guides/china-high-speed-rail/',
  },
  {
    id: 'alipay-wechat-cards',
    phase: 'before-departure',
    title: 'Install & Passport-Verify Alipay + WeChat Pay with Two Foreign Cards',
    detail: 'Complete passport verification at home (requires SMS OTP) and link both a Visa and a Mastercard so a single bank fraud block never leaves you stranded.',
    linkLabel: 'Alipay & WeChat Setup Guide →',
    linkTo: '/guides/alipay-wechat-pay-setup/',
    badge: 'Essential',
  },
  {
    id: 'china-esim',
    phase: 'before-departure',
    title: 'Buy & Pre-Install an International-Routed China eSIM',
    detail: 'Install the eSIM profile on home Wi-Fi (leave it turned off until touchdown) so maps, Alipay, translation, and Gmail work instantly at arrivals.',
    linkLabel: 'Compare Airalo vs. Holafly eSIM →',
    linkTo: '/guides/china-esim-comparison/',
    badge: 'Essential',
  },
  {
    id: 'core-apps',
    phase: 'before-departure',
    title: 'Download AMap (English) / Apple Maps, Translate & Offline Language Packs',
    detail: 'Google Maps coordinates are offset in Mainland China; download English AMap or use Apple Maps, plus offline Simplified Chinese in Google Translate / Apple Translate.',
  },
  {
    id: 'offline-png-cards',
    phase: 'before-departure',
    title: 'Export Offline PNG Hotel Address & Dietary/Allergy Cards to Phone Photos',
    detail: 'Generate high-contrast Chinese driver cards for your hotels and any severe allergies or celiac requirements so they open in 1 tap with zero signal.',
    linkLabel: 'Create Offline PNG Chinese Cards →',
    linkTo: '/tools/chinese-phrase-cards/',
  },
  {
    id: 'powerbank-3c',
    phase: 'at-gate',
    title: 'Check Your Power Bank Label (≤ 100 Wh & Clear Capacity + 3C Mark)',
    detail: 'Chinese aviation security (CAAC) strictly inspects carry-on power banks: capacity markings must be legible (≤ 100 Wh / 27,000 mAh) and domestic China flights enforce valid CCC (3C) certification and zero recalled models—never pack power banks in checked bags.',
    badge: 'Airport Security',
  },
  {
    id: 'arrival-plan',
    phase: 'at-gate',
    title: 'Review Your Landing Airport Express Train & Late-Night Backup',
    detail: 'Confirm your exact arrival terminal (e.g., Beijing PEK vs. PKX, Chengdu TFU vs. CTU), last airport metro departure time, and Alipay Metro QR activation.',
    linkLabel: 'Open I’ve Just Landed Airport Hub →',
    linkTo: '/first-day/',
  },
] as const

export const PREFLIGHT_PHASES: readonly PreFlightChecklistPhase[] = [
  {
    id: 'before-booking',
    number: '01',
    title: 'Before Booking Flights & Hotels',
    timing: '2–4 Weeks Ahead',
    items: PREFLIGHT_CHECKLIST_ITEMS.filter(i => i.phase === 'before-booking'),
  },
  {
    id: 'before-departure',
    number: '02',
    title: 'Apps, Payments & Connectivity Setup',
    timing: '3–7 Days Before Flying',
    items: PREFLIGHT_CHECKLIST_ITEMS.filter(i => i.phase === 'before-departure'),
  },
  {
    id: 'at-gate',
    number: '03',
    title: 'At the Boarding Gate & Cabin Bag Check',
    timing: 'Departure Day',
    items: PREFLIGHT_CHECKLIST_ITEMS.filter(i => i.phase === 'at-gate'),
  },
] as const

const VALID_IDS = new Set<string>(PREFLIGHT_CHECKLIST_ITEMS.map(item => item.id))

export function parsePreFlightCheckedIds(raw: string | null | undefined): string[] {
  if (!raw) return []
  try {
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return Array.from(new Set(parsed.filter((id): id is string => typeof id === 'string' && VALID_IDS.has(id))))
  } catch {
    return []
  }
}

export function calculatePreFlightProgress(checkedIds: readonly string[]): {
  completed: number
  total: number
  percent: number
} {
  const validUnique = new Set(checkedIds.filter(id => VALID_IDS.has(id)))
  const total = PREFLIGHT_CHECKLIST_ITEMS.length
  const completed = validUnique.size
  return {
    completed,
    total,
    percent: total === 0 ? 0 : Math.round((completed / total) * 100),
  }
}
