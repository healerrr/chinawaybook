import rawLandmarks from '~/data/landmarks.json'
import type { AffiliatePlacementId } from '~/data/affiliates'
import type { EditorialPlateId } from '~/utils/content/plates'
import type { FaqSchemaItem } from '~/utils/seo'
import type { TripStackItem } from '~/utils/trip-stack'

export type LandmarkSlug =
  | 'forbidden-city'
  | 'terracotta-army'
  | 'zhangjiajie'
  | 'li-river'
  | 'chengdu-panda-base'
  | 'suzhou-classical-gardens'
  | 'great-wall-mutianyu'

export interface LandmarkQuickFact {
  label: string
  value: string
  note: string
}

export interface LandmarkTableSection {
  id: string
  eyebrow: string
  heading: string
  intro: string
  headers: string[]
  rows: string[][]
  footnote?: string
}

export interface LandmarkLogisticsItem {
  badge: string
  title: string
  detail: string
  note?: string
}

export interface LandmarkLogisticsSection {
  eyebrow: string
  heading: string
  intro: string
  items: LandmarkLogisticsItem[]
}

export interface LandmarkRelatedLink {
  title: string
  category: string
  description: string
  to: string
  meta?: string
}

export interface LandmarkDisclaimer {
  title: string
  body: string
  officialReference: string
}

export interface LandmarkEntry {
  slug: LandmarkSlug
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
  schema: {
    addressLocality: string
    addressRegion: string
    latitude: number
    longitude: number
    openingHours: string
    touristType: string[]
  }
  quickFacts: LandmarkQuickFact[]
  tables: LandmarkTableSection[]
  logisticsTips: LandmarkLogisticsSection
  affiliateSection: {
    eyebrow: string
    heading: string
    intro: string
  }
  affiliatePlacements: AffiliatePlacementId[]
  disclaimer: LandmarkDisclaimer
  faqs: FaqSchemaItem[]
  tripStack: TripStackItem
  relatedLinks: LandmarkRelatedLink[]
}

interface LandmarksDataset {
  version: string
  landmarks: LandmarkEntry[]
}

const dataset = rawLandmarks as LandmarksDataset

export function getAllLandmarks(): LandmarkEntry[] {
  return dataset.landmarks
}

export function getLandmarkBySlug(slug: LandmarkSlug): LandmarkEntry {
  const entry = dataset.landmarks.find(item => item.slug === slug)
  if (!entry) {
    throw new Error(`Unknown landmark slug: "${slug}"`)
  }
  return entry
}
