import guidesData from '~/data/guides.json'
import type { AffiliatePlacementId } from '~/data/affiliates'
import type { FaqSchemaItem } from '~/utils/seo'
import type { TripStackItem } from '~/utils/trip-stack'

export type GuideSlug =
  | 'china-high-speed-rail'
  | 'china-esim-comparison'
  | 'alipay-wechat-pay-setup'
  | 'best-time-to-visit-china'
  | 'china-travel-apps-checklist'
  | 'china-food-dietary-qr-ordering'

export interface GuideHighlightMetric {
  label: string
  value: string
  note: string
}

export interface GuideDataTableRow {
  label: string
  badge?: string
  cells: string[]
}

export interface GuideDataTable {
  id: string
  eyebrow: string
  heading: string
  intro: string
  headers: string[]
  rows: GuideDataTableRow[]
  footnote?: string
}

export interface GuideWalkthroughStep {
  stepNumber: string
  title: string
  timingTag: string
  description: string
  checkpoint: string
}

export interface GuideFieldTip {
  title: string
  detail: string
}

export interface GuideOfficialDisclaimer {
  title: string
  authorityLabel: string
  body: string
  lastReviewed: string
}

export interface GuideRelatedLink {
  title: string
  category: string
  description: string
  to: string
  meta?: string
}

export interface GuidePageContent {
  slug: GuideSlug
  path: string
  region: string
  articleSection: string
  datePublished: string
  dateModified: string
  readTimeLabel: string
  breadcrumbLabel: string
  eyebrow: string
  title: string
  description: string
  heroTitle: string
  heroSummary: string
  tripStackSummary: string
  metrics: GuideHighlightMetric[]
  primaryTable: GuideDataTable
  secondaryTable: GuideDataTable
  walkthroughEyebrow: string
  walkthroughHeading: string
  walkthroughIntro: string
  walkthroughSteps: GuideWalkthroughStep[]
  fieldTipsEyebrow: string
  fieldTipsHeading: string
  fieldTips: GuideFieldTip[]
  disclaimer: GuideOfficialDisclaimer
  affiliateSectionEyebrow: string
  affiliateSectionHeading: string
  affiliateSectionIntro: string
  affiliatePlacements: AffiliatePlacementId[]
  faqEyebrow: string
  faqHeading: string
  faqs: FaqSchemaItem[]
  relatedEyebrow: string
  relatedHeading: string
  relatedLinks: GuideRelatedLink[]
}

export const GUIDES: readonly GuidePageContent[] = guidesData as GuidePageContent[]

export function getAllGuides(): GuidePageContent[] {
  return [...GUIDES]
}

export function getGuideBySlug(slug: GuideSlug): GuidePageContent {
  const matched = GUIDES.find(guide => guide.slug === slug)
  if (!matched) {
    throw new Error(`Unknown guide slug: ${slug}`)
  }
  return matched
}

export function toGuideTripStackItem(guide: GuidePageContent): TripStackItem {
  return {
    path: guide.path,
    title: guide.breadcrumbLabel,
    category: 'guide',
    region: guide.region,
    summary: guide.tripStackSummary,
  }
}
