import rawItineraries from '~/data/itineraries.json'
import type { EditorialPlateId } from '~/utils/content/plates'
import type { FaqSchemaItem } from '~/utils/seo'
import type { TripStackItem } from '~/utils/trip-stack'

export type ItinerarySlug =
  | '10-day-classic-china'
  | '7-day-beijing-xian-shanghai'
  | '14-day-grand-china'

export interface ItineraryQuickFact {
  label: string
  value: string
  note: string
}

export interface ItineraryChapter {
  id: string
  dayRange: string
  region: string
  title: string
  nights: string
  summary: string
  landmarkPath: string
  landmarkLabel: string
  stayPath?: string
  stayLabel?: string
}

export interface ItineraryDayRow {
  day: string
  base: string
  morning: string
  afternoonEvening: string
  logisticsNote: string
}

export interface ItineraryRailLeg {
  leg: string
  stations: string
  serviceAndTime: string
  estFare: string
  transferTip: string
}

export interface ItineraryBudgetRow {
  category: string
  estimate: string
  leadTime: string
  note: string
}

export interface ItineraryRelatedLink {
  title: string
  category: string
  description: string
  to: string
  meta?: string
}

export interface ItineraryEntry {
  slug: ItinerarySlug
  plateId: EditorialPlateId
  path: string
  name: string
  shortTitle: string
  eyebrow: string
  region: string
  heroLead: string
  seo: {
    title: string
    description: string
  }
  quickFacts: ItineraryQuickFact[]
  chapters: ItineraryChapter[]
  dailySchedule: ItineraryDayRow[]
  railCorridorLegs: ItineraryRailLeg[]
  budgetItems: ItineraryBudgetRow[]
  disclaimer: {
    title: string
    body: string
    officialReference: string
  }
  faqs: FaqSchemaItem[]
  tripStack: TripStackItem
  relatedLinks: ItineraryRelatedLink[]
}

interface ItinerariesDataset {
  version: string
  itineraries: ItineraryEntry[]
}

const dataset = rawItineraries as ItinerariesDataset

export function getAllItineraries(): ItineraryEntry[] {
  return dataset.itineraries
}

export function getItineraryBySlug(slug: ItinerarySlug): ItineraryEntry {
  const entry = dataset.itineraries.find(item => item.slug === slug)
  if (!entry) {
    throw new Error(`Unknown itinerary slug: "${slug}"`)
  }
  return entry
}
