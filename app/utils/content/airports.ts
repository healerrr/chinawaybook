import rawAirports from '~/data/airports.json'
import type { AirportRegionGroup, AirportSlug } from '~/utils/content/airport-summaries'
import type { AirportTransferOption } from '~/utils/content/first-day-arrival'
import type { BilingualCardItem } from '~/utils/content/taxi-cards'
import type { FaqSchemaItem } from '~/utils/seo'

export interface AirportPhoto {
  src: string
  width: number
  height: number
  alt: string
  caption: string
  credit: string
  license: string
  sourceUrl: string
}

export interface AirportGuideEntry {
  slug: AirportSlug
  code: string
  city: string
  citySlug: string
  name: string
  shortName: string
  chineseName: string
  regionGroup: AirportRegionGroup
  province: string
  coordinates: string
  seoTitle: string
  seoDescription: string
  tagline: string
  intro: string
  photo: AirportPhoto
  terminalsSummary: string
  distanceFromCenter: string
  railCutoff: string
  visa240hArea: string
  immigrationNote: string
  metroQrNote: string
  wifiAndMoneyNote: string
  luggageNote: string
  officialSourceLabel: string
  officialSourceUrl: string
  verifiedDate: string
  stayGuidePath: string
  stayGuideLabel: string
  siblingAirportSlug?: AirportSlug
  siblingComparisonNote?: string
  daytimeOptions: readonly AirportTransferOption[]
  lateNightOptions: readonly AirportTransferOption[]
  driverCards: readonly BilingualCardItem[]
  faqs: readonly FaqSchemaItem[]
}

const AIRPORTS_DATA: readonly AirportGuideEntry[] = rawAirports as AirportGuideEntry[]

export function getAllAirportGuides(): readonly AirportGuideEntry[] {
  return AIRPORTS_DATA
}

export function getAirportGuideBySlug(slug: string): AirportGuideEntry | undefined {
  return AIRPORTS_DATA.find(item => item.slug === slug)
}

export function getRelatedAirportGuides(slug: AirportSlug): AirportGuideEntry[] {
  const current = getAirportGuideBySlug(slug)
  if (!current) return []

  const results: AirportGuideEntry[] = []
  if (current.siblingAirportSlug) {
    const sibling = getAirportGuideBySlug(current.siblingAirportSlug)
    if (sibling) results.push(sibling)
  }

  for (const item of AIRPORTS_DATA) {
    if (item.slug === slug || results.some(r => r.slug === item.slug)) continue
    if (item.regionGroup === current.regionGroup) {
      results.push(item)
    }
    if (results.length >= 3) break
  }

  for (const item of AIRPORTS_DATA) {
    if (item.slug === slug || results.some(r => r.slug === item.slug)) continue
    results.push(item)
    if (results.length >= 3) break
  }

  return results
}

export const AIRPORTS_INDEX_FAQS: readonly FaqSchemaItem[] = [
  {
    question: 'Are all 11 major Chinese airports listed here approved for China’s 240-hour visa-free transit?',
    answer:
      'Yes. Beijing (PEK & PKX), Shanghai (PVG & SHA), Hangzhou (HGH), Guangzhou (CAN), Shenzhen (SZX), Chengdu (TFU), Chongqing (CKG), Xi’an (XIY), and Kunming (KMG)—as well as Hong Kong West Kowloon High-Speed Rail Port—are officially approved National Immigration Administration (NIA) 240-hour visa-free transit entry and exit ports. Always confirm passport eligibility and third-country/region routing before flying.',
  },
  {
    question: 'What is the biggest mistake foreign travelers make at Chinese airports?',
    answer:
      'Mixing up twin airports in the same city—such as Beijing Capital (PEK) vs. Beijing Daxing (PKX), Shanghai Pudong (PVG) vs. Shanghai Hongqiao (SHA), or Chengdu Tianfu (TFU) vs. Chengdu Shuangliu (CTU)—and assuming airport metro trains run past midnight. Most Chinese airport express trains close between 22:20 and 23:30 China Standard Time (UTC+8).',
  },
  {
    question: 'Can I ride Chinese airport metros and express trains using Alipay with a foreign credit card?',
    answer:
      'Yes. Across all 11 cities covered here, you can activate the local Metro QR code inside Alipay → Transport (linked to a foreign Visa or Mastercard) and tap straight through airport express or metro turnstiles with zero cash or ticket-machine queues.',
  },
  {
    question: 'How should I get into the city if my flight lands in China after midnight?',
    answer:
      'Never follow unsolicited drivers inside arrivals halls. Every major airport maintains official late-night airport shuttle buses (such as Shanghai Pudong’s 守航夜宵线 and Chengdu Tianfu’s 24-hour Bus Line 1), clearly signed 24/7 metered taxi queues, and indoor DiDi E-Hailing pickup garages accessible right inside Alipay.',
  },
] as const
