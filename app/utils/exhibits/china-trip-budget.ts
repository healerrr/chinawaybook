import type { FaqSchemaItem } from '~/utils/seo'

export type BudgetTierId = 'mid-range' | 'boutique' | 'luxury'
export type RailClassId = 'second' | 'first' | 'business'
export type BudgetCityId = 'beijing' | 'xian' | 'zhangjiajie' | 'guilin' | 'shanghai' | 'chengdu'
export type BudgetCategoryId = 'lodging' | 'rail' | 'dining' | 'sightseeing' | 'local'

export interface BudgetTierSpec {
  id: BudgetTierId
  label: string
  shortLabel: string
  roomRateCny: number
  diningPerPersonDayCny: number
  localTransitPerPersonDayCny: number
  summary: string
}

export interface RailClassSpec {
  id: RailClassId
  label: string
  seatLayout: string
  multiplier: number
  baseLegCny: number
  summary: string
}

export interface BudgetCitySpec {
  id: BudgetCityId
  name: string
  region: string
  hotelMultiplier: number
  sightseeingAllowanceCny: number
  signatureCostNote: string
}

export interface BudgetCalculationInput {
  tier: BudgetTierId
  days: number
  travelers: number
  cities: BudgetCityId[]
  railClass: RailClassId
}

export interface BudgetCategoryBreakdown {
  id: BudgetCategoryId
  label: string
  shortLabel: string
  cny: number
  usd: number
  perPersonCny: number
  perPersonUsd: number
  sharePct: number
  color: string
  barX: number
  barWidth: number
  detail: string
}

export interface BudgetEstimateResult {
  days: number
  nights: number
  travelers: number
  roomsRequired: number
  intercityLegs: number
  selectedCities: BudgetCitySpec[]
  tier: BudgetTierSpec
  railClass: RailClassSpec
  totalCny: number
  totalUsd: number
  perPersonCny: number
  perPersonUsd: number
  perPersonPerDayCny: number
  perPersonPerDayUsd: number
  singleRoomPremiumPct: number
  categories: BudgetCategoryBreakdown[]
  alipayThresholdNote: string
}

export interface BudgetEssaySection {
  id: string
  eyebrow: string
  heading: string
  paragraphs: string[]
}

export interface BudgetBenchmarkRow {
  tier: string
  hotelPerNight: string
  dailyMeals: string
  railStrategy: string
  soloDailyUsd: string
  coupleDailyPerPersonUsd: string
}

export const BUDGET_FX_CNY_PER_USD = 7.2
export const BUDGET_MIN_DAYS = 5
export const BUDGET_MAX_DAYS = 21
export const BUDGET_MIN_TRAVELERS = 1
export const BUDGET_MAX_TRAVELERS = 4
export const BUDGET_SVG_BAR_WIDTH = 760
export const DEFAULT_BUDGET_CITIES: readonly BudgetCityId[] = ['beijing', 'xian', 'zhangjiajie', 'guilin']

export const BUDGET_TIERS: readonly BudgetTierSpec[] = [
  {
    id: 'mid-range',
    label: 'Mid-Range Independent',
    shortLabel: 'Mid-Range',
    roomRateCny: 580,
    diningPerPersonDayCny: 165,
    localTransitPerPersonDayCny: 55,
    summary: 'Verified 4-star metro-adjacent hotels, neighborhood noodle shops and regional sit-down dinners, plus metro and DiDi rides.',
  },
  {
    id: 'boutique',
    label: 'Boutique Design',
    shortLabel: 'Boutique',
    roomRateCny: 1180,
    diningPerPersonDayCny: 320,
    localTransitPerPersonDayCny: 105,
    summary: 'Courtyard or karst-view design hotels, reserved heritage restaurants, specialty coffee and tea houses, and frequent DiDi Premier rides.',
  },
  {
    id: 'luxury',
    label: 'Archival Luxury',
    shortLabel: 'Luxury',
    roomRateCny: 2600,
    diningPerPersonDayCny: 650,
    localTransitPerPersonDayCny: 210,
    summary: 'Landmark 5-star suites or private valley retreats, tasting-menu regional dining, and private car transfers between stations and trailheads.',
  },
] as const

export const RAIL_CLASSES: readonly RailClassSpec[] = [
  {
    id: 'second',
    label: '2nd Class (Standard)',
    seatLayout: '3 + 2 seating',
    multiplier: 1,
    baseLegCny: 460,
    summary: 'Clean, quiet 350 km/h carriages with overhead luggage racks and universal seat-back power outlets—used by most travelers.',
  },
  {
    id: 'first',
    label: '1st Class (Wide Seat)',
    seatLayout: '2 + 2 seating',
    multiplier: 1.62,
    baseLegCny: 745,
    summary: 'Noticeably wider pitch, quieter cabin acoustics, and deeper recline—ideal for 4- to 6-hour intercity crossings.',
  },
  {
    id: 'business',
    label: 'Business Class (Pod)',
    seatLayout: '1 + 1 / 1 + 2 lie-flat',
    multiplier: 3.15,
    baseLegCny: 1450,
    summary: 'Lie-flat leather shell seats, dedicated station VIP waiting lounges, priority boarding lanes, and complimentary hot meals.',
  },
] as const

export const BUDGET_CITIES: readonly BudgetCitySpec[] = [
  {
    id: 'beijing',
    name: 'Beijing',
    region: 'North China',
    hotelMultiplier: 1.12,
    sightseeingAllowanceCny: 175,
    signatureCostNote: 'Forbidden City 60 RMB + Temple of Heaven 34 RMB + Mutianyu Great Wall bus/cableway.',
  },
  {
    id: 'xian',
    name: 'Xi’an',
    region: 'Loess Plateau',
    hotelMultiplier: 0.85,
    sightseeingAllowanceCny: 185,
    signatureCostNote: 'Terracotta Army 120 RMB + City Wall bike loop 54 RMB + Shaanxi History Museum (free reservation).',
  },
  {
    id: 'zhangjiajie',
    name: 'Zhangjiajie',
    region: 'Hunan Karst',
    hotelMultiplier: 0.92,
    sightseeingAllowanceCny: 395,
    signatureCostNote: '4-day Wulingyuan park pass 227 RMB plus Bailong Elevator (65 RMB) and Tianzi Cableway (72 RMB).',
  },
  {
    id: 'guilin',
    name: 'Guilin & Yangshuo',
    region: 'Guangxi',
    hotelMultiplier: 0.95,
    sightseeingAllowanceCny: 365,
    signatureCostNote: '4-star Zhujiang Pier Li River upper-deck cruise (~360 RMB) plus Yulong Valley bicycle or bamboo raft.',
  },
  {
    id: 'shanghai',
    name: 'Shanghai',
    region: 'Yangtze Delta',
    hotelMultiplier: 1.24,
    sightseeingAllowanceCny: 120,
    signatureCostNote: 'Shanghai Museum East (free reservation), Yu Garden 40 RMB, and optional 25-min Suzhou rail spur.',
  },
  {
    id: 'chengdu',
    name: 'Chengdu',
    region: 'Sichuan Basin',
    hotelMultiplier: 0.88,
    sightseeingAllowanceCny: 145,
    signatureCostNote: 'Giant Panda Base 55 RMB + sightseeing shuttle 30 RMB + People’s Park teahouse and Wuhou Shrine.',
  },
] as const

export const BUDGET_BENCHMARK_ROWS: readonly BudgetBenchmarkRow[] = [
  {
    tier: 'Mid-Range Independent',
    hotelPerNight: '500–720 CNY ($70–$100)',
    dailyMeals: '140–190 CNY ($19–$26)',
    railStrategy: '2nd Class G-series (~$64/leg)',
    soloDailyUsd: '$135–$165',
    coupleDailyPerPersonUsd: '$95–$120',
  },
  {
    tier: 'Boutique Design',
    hotelPerNight: '1,000–1,450 CNY ($140–$200)',
    dailyMeals: '280–380 CNY ($39–$53)',
    railStrategy: '1st Class G-series (~$104/leg)',
    soloDailyUsd: '$250–$310',
    coupleDailyPerPersonUsd: '$175–$220',
  },
  {
    tier: 'Archival Luxury',
    hotelPerNight: '2,200–3,400 CNY ($305–$475)',
    dailyMeals: '550–800 CNY ($76–$111)',
    railStrategy: 'Business Class Pod (~$201/leg)',
    soloDailyUsd: '$510–$640',
    coupleDailyPerPersonUsd: '$340–$445',
  },
] as const

export const BUDGET_EXHIBIT_ESSAY: readonly BudgetEssaySection[] = [
  {
    id: 'zero-tipping-baseline',
    eyebrow: '01 · PRICING TRANSPARENCY',
    heading: 'Why China’s Zero-Tipping Norm Reshapes Daily Travel Math',
    paragraphs: [
      'First-time visitors arriving from North America or Western Europe consistently overestimate mainland China’s day-to-day dining and transport costs because they mentally add twenty percent in gratuities and layered local sales taxes. Across China, menu prices already include tax, and tipping is neither expected nor customary in restaurants, cafés, taxis, or standard hotels.',
      'That single structural difference keeps daily food budgets remarkably predictable. A hand-pulled bowl of Lanzhou beef noodles or Chengdu dan dan mian costs 18 to 32 CNY ($2.50 to $4.50), while a generous multi-dish regional dinner with tea for two in a respected neighborhood dining room routinely closes under 220 CNY ($31) total. Only international five-star hotel dining rooms and cocktail bars in Shanghai or Beijing append a printed 10 to 15 percent service charge.',
    ],
  },
  {
    id: 'alipay-200rmb-threshold',
    eyebrow: '02 · DIGITAL PAYMENTS',
    heading: 'Navigating the 200 RMB Foreign-Card Fee Threshold on Alipay and WeChat Pay',
    paragraphs: [
      'Both Alipay and WeChat Pay now allow foreign Visa, Mastercard, JCB, and Discover cards to link directly without a Chinese bank account. Crucially for budget control, both platforms waive their 3 percent international card processing surcharge on every single transaction at or below 200 CNY (roughly $28). Once an individual scan crosses 200.01 CNY, the 3 percent fee applies to the entire charge.',
      'In practice, nearly every metro fare, coffee, museum snack, DiDi taxi ride, and casual meal sits well below 200 CNY and therefore incurs zero platform surcharge beyond your own bank’s foreign-exchange spread. For larger bills—such as boutique hotel balances, multi-ticket scenic park packages, or high-speed rail reservations—paying directly on an international booking portal or asking your hotel front desk to charge a physical no-FX-fee Visa or Mastercard sidesteps the 3 percent mobile-wallet fee cleanly.',
    ],
  },
  {
    id: 'rail-class-economics',
    eyebrow: '03 · HIGH-SPEED RAIL TIERS',
    heading: 'Second Class vs. First Class vs. Business Class on 350 km/h Fuxing Trains',
    paragraphs: [
      'China Railway fixes high-speed rail pricing far closer to flat distance bands than airline dynamic pricing, though peak Friday afternoon and holiday trains now use modest demand-adjusted tiers. On a flagship 4.5-hour Beijing West to Xi’an North run, a Second Class ticket costs roughly 515 CNY ($72), First Class rises to around 825 CNY ($115), and a lie-flat Business Class pod runs near 1,620 CNY ($225).',
      'For journeys under three hours—such as Shanghai Hongqiao to Suzhou or Chengdu to Chongqing—Second Class offers clean seating, reliable power sockets, and ample overhead space at unbeatable value. On five-hour cross-basin legs like Xi’an to Chengdu or Beijing to Shanghai, upgrading to First Class adds a noticeably calmer two-by-two cabin and deeper legroom for roughly forty dollars more per person, often delivering the highest comfort-per-dollar upgrade on an entire itinerary.',
    ],
  },
  {
    id: 'national-parks-vs-museums',
    eyebrow: '04 · ADMISSION STRUCTURE',
    heading: 'Municipal Museums Are Near-Free; Vertical Mountain Parks Are Bundled',
    paragraphs: [
      'A common budget surprise happens when travelers move from urban heritage hubs into China’s dramatic karst and mountain national parks. Major state museums—including the National Museum of China, Shaanxi History Museum, and Shanghai Museum East—charge zero yuan for general admission (requiring only free passport-linked time-slot reservations), while marquee imperial sites like the Forbidden City (60 CNY) and Terracotta Army (120 CNY) remain modest by global standards.',
      'By contrast, multi-zone mountain reserves such as Zhangjiajie Wulingyuan and river cruises along the Li River combine entrance conservation fees with internal eco-shuttles, glass cliff elevators, ridge cableways, or four-star riverboats. Budgeting 360 to 420 CNY ($50 to $58) per person for each major natural park day keeps your itinerary insulated from surprise cable-car add-ons once you reach the canyon gate.',
    ],
  },
] as const

export const BUDGET_EXHIBIT_FAQS: readonly FaqSchemaItem[] = [
  {
    question: 'Does this China budget estimator include international flights?',
    answer:
      'No. All totals reflect on-the-ground mainland China expenses—hotels, intercity high-speed trains, daily dining, metro and DiDi rides, plus museum and national park admissions—because long-haul airfare varies sharply by departure continent and booking season.',
  },
  {
    question: 'Why does solo travel cost noticeably more per person than traveling as a couple?',
    answer:
      'Chinese hotels price rooms per night rather than per guest. Two travelers sharing one standard double or twin room split accommodation costs exactly in half, reducing daily per-person spend by 25 to 35 percent compared with a solo room.',
  },
  {
    question: 'Should I carry cash RMB in addition to Alipay and WeChat Pay?',
    answer:
      'Carry a small backup reserve of 300 to 500 CNY in small bills for rural trailhead stalls or dead-battery emergencies, but plan to pay 98 percent of daily transactions via Alipay, WeChat Pay, or physical Visa/Mastercard at international hotels.',
  },
  {
    question: 'When is the 3 percent international card fee triggered on Alipay and WeChat Pay?',
    answer:
      'Individual transactions of 200 CNY or less are exempt from the 3 percent surcharge on both apps. Any single scan above 200 CNY incurs a 3 percent processing fee, so pay major hotel bills or multi-city rail tickets directly with a zero-FX card where accepted.',
  },
  {
    question: 'How much more expensive are China hotels during Golden Week or Labor Day?',
    answer:
      'During May 1–5 (Labor Day) and October 1–7 (National Day Golden Week), hotel rates in Zhangjiajie, Yangshuo, Xi’an, and Chengdu frequently double or triple compared with shoulder months, and rail seats sell out minutes after the 15-day booking window opens.',
  },
] as const

export function clampBudgetDays(days: number): number {
  if (!Number.isFinite(days)) {
    return 10
  }
  return Math.max(BUDGET_MIN_DAYS, Math.min(BUDGET_MAX_DAYS, Math.round(days)))
}

export function clampBudgetTravelers(travelers: number): number {
  if (!Number.isFinite(travelers)) {
    return 2
  }
  return Math.max(BUDGET_MIN_TRAVELERS, Math.min(BUDGET_MAX_TRAVELERS, Math.round(travelers)))
}

export function getBudgetTier(id: BudgetTierId): BudgetTierSpec {
  return BUDGET_TIERS.find(item => item.id === id) || BUDGET_TIERS[0]!
}

export function getRailClass(id: RailClassId): RailClassSpec {
  return RAIL_CLASSES.find(item => item.id === id) || RAIL_CLASSES[0]!
}

export function calculateChinaTripBudget(input: BudgetCalculationInput): BudgetEstimateResult {
  const days = clampBudgetDays(input.days)
  const nights = Math.max(1, days - 1)
  const travelers = clampBudgetTravelers(input.travelers)
  const roomsRequired = Math.ceil(travelers / 2)

  const uniqueCityIds = Array.from(new Set(input.cities)).filter(cityId =>
    BUDGET_CITIES.some(city => city.id === cityId),
  )
  const effectiveCityIds: BudgetCityId[] =
    uniqueCityIds.length > 0 ? uniqueCityIds : [...DEFAULT_BUDGET_CITIES]
  const selectedCities = BUDGET_CITIES.filter(city => effectiveCityIds.includes(city.id))

  const tier = getBudgetTier(input.tier)
  const railClass = getRailClass(input.railClass)

  const avgHotelMultiplier =
    selectedCities.reduce((sum, city) => sum + city.hotelMultiplier, 0) / selectedCities.length

  const lodgingCny = Math.round(tier.roomRateCny * avgHotelMultiplier * nights * roomsRequired)
  const intercityLegs = Math.max(0, selectedCities.length - 1)
  const railCny = Math.round(intercityLegs * railClass.baseLegCny * travelers)
  const diningCny = Math.round(tier.diningPerPersonDayCny * days * travelers)
  const sightseeingCny = Math.round(
    selectedCities.reduce((sum, city) => sum + city.sightseeingAllowanceCny, 0) * travelers,
  )
  const localCny = Math.round(tier.localTransitPerPersonDayCny * days * travelers)

  const totalCny = lodgingCny + railCny + diningCny + sightseeingCny + localCny
  const totalUsd = Math.round(totalCny / BUDGET_FX_CNY_PER_USD)
  const perPersonCny = Math.round(totalCny / travelers)
  const perPersonUsd = Math.round(perPersonCny / BUDGET_FX_CNY_PER_USD)
  const perPersonPerDayCny = Math.round(perPersonCny / days)
  const perPersonPerDayUsd = Math.round(perPersonPerDayCny / BUDGET_FX_CNY_PER_USD)

  // Calculate solo premium percentage relative to sharing 1 room as 2 travelers
  const couplePerPersonLodging = Math.round((tier.roomRateCny * avgHotelMultiplier * nights) / 2)
  const currentPerPersonLodging = Math.round(lodgingCny / travelers)
  const singleRoomPremiumPct =
    couplePerPersonLodging > 0
      ? Math.max(0, Math.round(((currentPerPersonLodging - couplePerPersonLodging) / couplePerPersonLodging) * 100))
      : 0

  const rawCategories: Array<{
    id: BudgetCategoryId
    label: string
    shortLabel: string
    cny: number
    color: string
    detail: string
  }> = [
    {
      id: 'lodging',
      label: 'Hotels & Courtyards',
      shortLabel: 'Lodging',
      cny: lodgingCny,
      color: '#9E2F26',
      detail: `${nights} nights × ${roomsRequired} ${roomsRequired === 1 ? 'room' : 'rooms'} (${tier.shortLabel} city-weighted avg)`,
    },
    {
      id: 'rail',
      label: 'Intercity High-Speed Rail',
      shortLabel: 'Bullet Rail',
      cny: railCny,
      color: '#264540',
      detail:
        intercityLegs > 0
          ? `${intercityLegs} ${intercityLegs === 1 ? 'leg' : 'legs'} in ${railClass.label} × ${travelers} ${travelers === 1 ? 'traveler' : 'travelers'}`
          : 'Single-city base selected (0 intercity rail legs)',
    },
    {
      id: 'dining',
      label: 'Daily Dining & Tea',
      shortLabel: 'Dining',
      cny: diningCny,
      color: '#B3833A',
      detail: `${days} days × ${tier.diningPerPersonDayCny} CNY/person/day (zero-tipping baseline)`,
    },
    {
      id: 'sightseeing',
      label: 'Museums, Parks & Cruises',
      shortLabel: 'Admissions',
      cny: sightseeingCny,
      color: '#4B5862',
      detail: `Covers signature passes across ${selectedCities.map(c => c.name).join(', ')}`,
    },
    {
      id: 'local',
      label: 'Metro, DiDi & Airport Rail',
      shortLabel: 'Local Transit',
      cny: localCny,
      color: '#78736A',
      detail: `${days} days × ${tier.localTransitPerPersonDayCny} CNY/person/day urban mobility`,
    },
  ]

  let cursorX = 0
  const categories: BudgetCategoryBreakdown[] = rawCategories.map((cat, idx) => {
    const sharePct = totalCny > 0 ? Math.round((cat.cny / totalCny) * 1000) / 10 : 0
    const rawWidth = totalCny > 0 ? (cat.cny / totalCny) * BUDGET_SVG_BAR_WIDTH : 0
    const barWidth =
      idx === rawCategories.length - 1
        ? Math.max(0, Math.round((BUDGET_SVG_BAR_WIDTH - cursorX) * 10) / 10)
        : Math.round(rawWidth * 10) / 10
    const barX = Math.round(cursorX * 10) / 10
    cursorX += barWidth

    const perCatPersonCny = Math.round(cat.cny / travelers)
    return {
      id: cat.id,
      label: cat.label,
      shortLabel: cat.shortLabel,
      cny: cat.cny,
      usd: Math.round(cat.cny / BUDGET_FX_CNY_PER_USD),
      perPersonCny: perCatPersonCny,
      perPersonUsd: Math.round(perCatPersonCny / BUDGET_FX_CNY_PER_USD),
      sharePct,
      color: cat.color,
      barX,
      barWidth,
      detail: cat.detail,
    }
  })

  const alipayThresholdNote =
    tier.id === 'mid-range'
      ? 'Most daily meals, metro rides, and individual museum tickets stay under the 200 CNY Alipay/WeChat Pay threshold, avoiding the 3% international card surcharge.'
      : 'Pay hotels and multi-city rail bookings directly with a zero-FX Visa/Mastercard; individual meals or DiDi rides under 200 CNY remain surcharge-free on Alipay and WeChat Pay.'

  return {
    days,
    nights,
    travelers,
    roomsRequired,
    intercityLegs,
    selectedCities,
    tier,
    railClass,
    totalCny,
    totalUsd,
    perPersonCny,
    perPersonUsd,
    perPersonPerDayCny,
    perPersonPerDayUsd,
    singleRoomPremiumPct,
    categories,
    alipayThresholdNote,
  }
}

export function countBudgetEssayWords(): number {
  const text = BUDGET_EXHIBIT_ESSAY
    .flatMap(section => [section.heading, ...section.paragraphs])
    .join(' ')
    .trim()
  return text ? text.split(/\s+/).length : 0
}
