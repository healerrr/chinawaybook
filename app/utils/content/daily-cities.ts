import rawDailyCities from '~/data/daily-cities.json'
import type { FaqSchemaItem } from '~/utils/seo'
import type { BilingualCardItem } from '~/utils/content/taxi-cards'
import type { TripStackItem } from '~/utils/trip-stack'

export type DailyCityRegion = 'North' | 'East' | 'Central' | 'Southwest' | 'Coast & Silk Road'

export type DailyCityVisaStatus = 'permitted' | 'visa-required'

export interface DailyCityPhoto {
  src: string
  width: number
  height: number
  alt: string
  caption: string
  credit: string
  license: string
  sourceUrl: string
}

export interface DailyCityEntry {
  id: string
  index: string
  name: string
  chineseName: string
  province: string
  region: DailyCityRegion
  coordinates: string
  tagline: string
  summary: string
  photo: DailyCityPhoto
  nearestHub: string
  hsrTime: string
  hsrStationEn: string
  hsrStationZh: string
  hsrStationPinyin: string
  driverPhraseZh: string
  driverPhraseEn: string
  stationCaution: string
  visa240h: DailyCityVisaStatus
  visaNote: string
  idealNights: string
  bestMonths: string
  signatureSite: string
  localDish: string
  pairedRoutePath: string
  pairedRouteLabel: string
}

export const DAILY_CITY_REGIONS: readonly DailyCityRegion[] = [
  'North',
  'East',
  'Central',
  'Southwest',
  'Coast & Silk Road',
] as const

const DAILY_CITIES: readonly DailyCityEntry[] = rawDailyCities as DailyCityEntry[]

export const UNDERRATED_CITIES_PATH = '/cities/underrated-china-cities/'

export const UNDERRATED_CITIES_TRIP_STACK: TripStackItem = {
  path: UNDERRATED_CITIES_PATH,
  title: '20 Underrated Chinese Cities by Rail',
  category: 'stay',
  region: '5 Regions · 18 Cities 240h-Eligible',
  summary: 'Curated Tier-2 China city atlas beyond the classic hubs—with bullet-train times, Chinese station cards, and 240h transit notes.',
}

export const DAILY_CITIES_FAQS: FaqSchemaItem[] = [
  {
    question: 'Can I visit smaller Chinese cities like Jingdezhen, Datong, or Quanzhou on the 240-hour visa-free transit?',
    answer:
      'Yes—provided the city lies inside China’s permitted 240-hour transit boundaries. Whole provinces such as Fujian (Quanzhou, Xiamen), Zhejiang (Hangzhou, Shaoxing), Hunan (Fenghuang), Guizhou (Kaili, Zhenyuan), Henan (Luoyang), Anhui (Huangshan), Shandong (Qingdao), Guangdong (Chaozhou), Jiangsu (Nanjing), and Chongqing allow travel province-wide. Other provinces designate specific cities only: Datong (Shanxi), Jingdezhen (Jiangxi), Harbin (Heilongjiang), Leshan (Sichuan), and Dali/Lijiang (Yunnan) are permitted, whereas Pingyao (Jinzhong, Shanxi) and Dunhuang (Gansu) require a 30-day visa-free passport or L tourist visa. Always verify your exact routing against official National Immigration Administration (NIA) notices.',
  },
  {
    question: 'Why are some high-speed rail stations located outside the old town—like Chaoshan or Pingyao Ancient Town?',
    answer:
      'China’s 300–350 km/h passenger trunk lines run on straight viaduct corridors built outside historic walled cores to protect heritage blocks and keep line speeds high. That is why Chaoshan Station serves Chaozhou from 18 km out, Pingyao Gucheng Station sits 7 km from the Ming wall, and Dali Station sits in Xiaguan south of the old town. Tap “Show Station in Chinese” on any city card here to confirm the exact station name with DiDi or taxi drivers.',
  },
  {
    question: 'Do hotels and restaurants in Tier-2 and Tier-3 Chinese cities accept foreign passports and Alipay?',
    answer:
      'Yes. Since national directives reaffirmed foreign-guest reception in 2024, nearly all mainstream 3-star-and-above hotels and Trip.com-listed guesthouses register foreign passports smoothly—though small village homestays are safest to message ahead. Alipay and WeChat Pay with foreign Visa/Mastercard bindings work seamlessly even at street-side noodle stalls in Datong, Quanzhou, and Dali.',
  },
  {
    question: 'How do I fit one or two of these cities into a 10-day or 14-day first-time China itinerary?',
    answer:
      'Use linear rail pairings rather than backtracking across the country. Pair Datong (2h HSR) with Beijing, Luoyang (1h 25m HSR) with Xi’an, Fenghuang (55m HSR) with Zhangjiajie, Leshan (50m HSR) or Chongqing (1h 15m HSR) with Chengdu, and Hangzhou (45m HSR), Shaoxing (1h 30m), Nanjing (1h 10m), or Jingdezhen (3h 15m) with Shanghai.',
  },
  {
    question: 'How does ChinaWaybook’s Daily City Dispatch pick today’s featured city?',
    answer:
      'Our Daily City Dispatch rotates deterministically through all 20 vetted cities once per calendar day in China Standard Time (UTC+8) so readers returning on different days discover a new regional destination—while Prev, Next, and Shuffle buttons let you browse the complete 20-city roster immediately.',
  },
]

export function getAllDailyCities(): readonly DailyCityEntry[] {
  return DAILY_CITIES
}

export function getDailyCityById(id: string): DailyCityEntry | undefined {
  return DAILY_CITIES.find(city => city.id === id)
}

/**
 * Compute 1-based day-of-year (1..366) in China Standard Time (UTC+8)
 * so the Daily City Dispatch flips cleanly at midnight Beijing time.
 */
export function getDayOfYearUtc8(date: Date = new Date()): number {
  const utc8Ms = date.getTime() + 8 * 60 * 60 * 1000
  const utc8Date = new Date(utc8Ms)
  const year = utc8Date.getUTCFullYear()
  const startOfYearMs = Date.UTC(year, 0, 1)
  const currentDayMs = Date.UTC(year, utc8Date.getUTCMonth(), utc8Date.getUTCDate())
  return Math.floor((currentDayMs - startOfYearMs) / (24 * 60 * 60 * 1000)) + 1
}

export function getDailyDispatchDateLabel(date: Date = new Date()): string {
  const utc8Ms = date.getTime() + 8 * 60 * 60 * 1000
  const utc8Date = new Date(utc8Ms)
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']
  const month = months[utc8Date.getUTCMonth()] || 'JAN'
  const day = String(utc8Date.getUTCDate()).padStart(2, '0')
  return `${month} ${day}`
}

export function getDailyFeaturedCityIndex(date: Date = new Date(), count: number = DAILY_CITIES.length): number {
  if (count <= 0) {
    return 0
  }
  const dayOfYear = getDayOfYearUtc8(date)
  return (dayOfYear - 1) % count
}

export function getDailyFeaturedCity(date: Date = new Date()): DailyCityEntry {
  const idx = getDailyFeaturedCityIndex(date, DAILY_CITIES.length)
  return DAILY_CITIES[idx] || DAILY_CITIES[0]!
}

export function filterDailyCities(options: {
  region?: DailyCityRegion | 'All'
  only240h?: boolean
} = {}): readonly DailyCityEntry[] {
  const { region = 'All', only240h = false } = options
  return DAILY_CITIES.filter((city) => {
    if (region !== 'All' && city.region !== region) {
      return false
    }
    if (only240h && city.visa240h !== 'permitted') {
      return false
    }
    return true
  })
}

export function getCityGuidePath(id: string): string {
  return `/cities/${id}/`
}

export function toCityTripStackItem(city: DailyCityEntry): TripStackItem {
  return {
    path: getCityGuidePath(city.id),
    title: `${city.name} (${city.chineseName}) Rail & Field Guide`,
    category: 'stay',
    region: `${city.province} · ${city.hsrTime}`,
    summary: city.tagline,
  }
}

export function toDailyCityBilingualCard(city: DailyCityEntry): BilingualCardItem {
  return {
    id: `city-station-${city.id}`,
    badge: `${city.name} Rail Station`,
    englishTitle: `${city.name} — ${city.hsrStationEn}`,
    chineseMain: city.hsrStationZh,
    pinyin: city.hsrStationPinyin,
    chinesePhrase: city.driverPhraseZh,
    englishPhrase: city.driverPhraseEn,
    caution: city.stationCaution,
  }
}
