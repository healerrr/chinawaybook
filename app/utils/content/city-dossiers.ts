import group1Data from '~/data/city-dossiers/group-1.json'
import group2Data from '~/data/city-dossiers/group-2.json'
import group3Data from '~/data/city-dossiers/group-3.json'
import group4Data from '~/data/city-dossiers/group-4.json'
import {
  getAllDailyCities,
  getCityGuidePath,
  toCityTripStackItem,
  toDailyCityBilingualCard,
  type DailyCityEntry,
} from '~/utils/content/daily-cities'
import type { BilingualCardItem } from '~/utils/content/taxi-cards'
import type { FaqSchemaItem } from '~/utils/seo'
import type { TripStackItem } from '~/utils/trip-stack'

export { getCityGuidePath, toCityTripStackItem }

export interface CitySightItem {
  name: string
  chineseName: string
  timingWindow: string
  entryFee: string
  insiderNote: string
}

export interface CityStayArea {
  name: string
  chineseName: string
  stationTransfer: string
  bestFor: string
  bookingNote: string
}

export interface CityDayPlan {
  day: string
  title: string
  morning: string
  afternoon: string
  evening: string
}

export interface CityDishItem {
  name: string
  chineseName: string
  note: string
}

export interface CityDossierContent {
  id: string
  seoTitle: string
  seoDescription: string
  whyGo: string[]
  sights: CitySightItem[]
  whereToStay: CityStayArea[]
  twoDayPlan: CityDayPlan[]
  gettingAround: string
  dishes: CityDishItem[]
  siteCard: {
    englishTitle: string
    chineseMain: string
    pinyin: string
    chinesePhrase: string
    englishPhrase: string
    caution?: string
  }
  nearbyCityIds: string[]
  faqs: FaqSchemaItem[]
}

export interface FullCityDossier extends DailyCityEntry, CityDossierContent {
  path: string
  tripStack: TripStackItem
  driverCards: BilingualCardItem[]
}

const RAW_DOSSIERS: readonly CityDossierContent[] = [
  ...(group1Data as CityDossierContent[]),
  ...(group2Data as CityDossierContent[]),
  ...(group3Data as CityDossierContent[]),
  ...(group4Data as CityDossierContent[]),
]

const dossierById = new Map<string, CityDossierContent>(
  RAW_DOSSIERS.map(item => [item.id, item]),
)

const FULL_CITY_DOSSIERS: readonly FullCityDossier[] = getAllDailyCities().map((city) => {
  const dossier = dossierById.get(city.id)
  if (!dossier) {
    throw new Error(`Missing city dossier content for "${city.id}"`)
  }
  const stationCard = toDailyCityBilingualCard(city)
  const siteCard: BilingualCardItem = {
    id: `city-site-${city.id}`,
    badge: `${city.name} Drop-Off`,
    ...dossier.siteCard,
  }
  return {
    ...city,
    ...dossier,
    path: getCityGuidePath(city.id),
    tripStack: toCityTripStackItem(city),
    driverCards: [stationCard, siteCard],
  }
})

export function getAllCityDossiers(): readonly FullCityDossier[] {
  return FULL_CITY_DOSSIERS
}

export function getCityDossierBySlug(slug: string): FullCityDossier | undefined {
  const normalized = slug.trim().toLowerCase()
  return FULL_CITY_DOSSIERS.find(city => city.id === normalized)
}

export function getRelatedCityDossiers(slug: string): FullCityDossier[] {
  const current = getCityDossierBySlug(slug)
  if (!current) {
    return []
  }
  return current.nearbyCityIds
    .map(id => getCityDossierBySlug(id))
    .filter((entry): entry is FullCityDossier => Boolean(entry))
}
