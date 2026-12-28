import staysData from '~/data/stays.json'
import type { AffiliatePlacementId } from '~/data/affiliates'
import type { FaqSchemaItem } from '~/utils/seo'
import type { TripStackItem } from '~/utils/trip-stack'

export type StaySlug =
  | 'beijing-where-to-stay'
  | 'xian-where-to-stay'
  | 'zhangjiajie-where-to-stay'
  | 'guilin-yangshuo-where-to-stay'
  | 'shanghai-where-to-stay'
  | 'chengdu-where-to-stay'

export interface StayQuickVerdict {
  label: string
  district: string
  detail: string
}

export interface StayNeighborhood {
  id: string
  name: string
  chineseName: string
  tagline: string
  bestFor: string
  metroLines: string
  midRangeUsd: string
  strengths: string
  watchOut: string
  vibeSummary: string
  topWalkingAccess: string[]
  idealStayLength: string
}

export interface StayTransferRow {
  district: string
  airportTime: string
  hsrTime: string
  landmarkTime: string
  transitTip: string
}

export interface StayTransferTable {
  eyebrow: string
  heading: string
  intro: string
  airportColumnLabel: string
  hsrColumnLabel: string
  landmarkColumnLabel: string
  rows: StayTransferRow[]
}

export interface StayBookingNote {
  title: string
  badge: string
  summary: string
  actionTip: string
}

export interface StayRelatedLink {
  title: string
  category: string
  description: string
  to: string
  meta?: string
}

export interface StayPageContent {
  slug: StaySlug
  path: string
  city: string
  region: string
  breadcrumbLabel: string
  eyebrow: string
  title: string
  description: string
  heroTitle: string
  heroSummary: string
  tripStackSummary: string
  quickVerdicts: StayQuickVerdict[]
  comparisonIntro: string
  neighborhoods: StayNeighborhood[]
  transferTable: StayTransferTable
  bookingNotesIntro: string
  bookingNotes: StayBookingNote[]
  affiliatePlacementId: AffiliatePlacementId
  affiliateSectionEyebrow: string
  affiliateSectionHeading: string
  affiliateSectionIntro: string
  faqEyebrow: string
  faqHeading: string
  faqs: FaqSchemaItem[]
  relatedEyebrow: string
  relatedHeading: string
  relatedLinks: StayRelatedLink[]
}

export const STAYS: readonly StayPageContent[] = staysData as StayPageContent[]

export function getAllStays(): StayPageContent[] {
  return [...STAYS]
}

export function getStayBySlug(slug: StaySlug): StayPageContent {
  const matched = STAYS.find(stay => stay.slug === slug)
  if (!matched) {
    throw new Error(`Unknown stay slug: ${slug}`)
  }
  return matched
}

export function toStayTripStackItem(stay: StayPageContent): TripStackItem {
  return {
    path: stay.path,
    title: stay.breadcrumbLabel,
    category: 'stay',
    region: stay.region,
    summary: stay.tripStackSummary,
  }
}
