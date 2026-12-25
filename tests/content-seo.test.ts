import { describe, expect, it } from 'vitest'
import { AFFILIATE_PLACEMENTS } from '~/data/affiliates'
import { getAllGuides } from '~/utils/content/guides'
import { getAllItineraries } from '~/utils/content/itineraries'
import { getAllLandmarks } from '~/utils/content/landmarks'
import { getAllStays } from '~/utils/content/stays'
import { getDioramaAsset } from '~/utils/diorama/assets'
import { normalizeCanonicalPath } from '~/utils/seo'

const VALID_SITE_ROUTES = new Set<string>([
  '/',
  '/tools/240-hour-visa-free-checker/',
  '/itineraries/10-day-classic-china/',
  '/landmarks/forbidden-city/',
  '/landmarks/terracotta-army/',
  '/landmarks/zhangjiajie/',
  '/landmarks/li-river/',
  '/stays/beijing-where-to-stay/',
  '/stays/xian-where-to-stay/',
  '/guides/china-high-speed-rail/',
  '/guides/china-esim-comparison/',
  '/guides/alipay-wechat-pay-setup/',
  '/about/',
  '/contact/',
  '/privacy-policy/',
  '/terms/',
  '/affiliate-disclosure/',
])

describe('Phase 4 structured content & SEO invariants', () => {
  const landmarks = getAllLandmarks()
  const itineraries = getAllItineraries()
  const stays = getAllStays()
  const guides = getAllGuides()

  it('contains all expected MVP core entries (1 itinerary, 4 landmarks, 2 stays, 3 guides)', () => {
    expect(itineraries).toHaveLength(1)
    expect(landmarks).toHaveLength(4)
    expect(stays).toHaveLength(2)
    expect(guides).toHaveLength(3)
  })

  it('enforces unique titles, unique 120–160 char descriptions, trailing-slash routes, and >=4 FAQs across all content entries', () => {
    const entries = [
      ...itineraries.map(item => ({
        path: item.path,
        title: item.seo.title,
        description: item.seo.description,
        faqs: item.faqs,
        relatedLinks: item.relatedLinks,
      })),
      ...landmarks.map(item => ({
        path: item.path,
        title: item.seo.title,
        description: item.seo.description,
        faqs: item.faqs,
        relatedLinks: item.relatedLinks,
      })),
      ...stays.map(item => ({
        path: item.path,
        title: item.title,
        description: item.description,
        faqs: item.faqs,
        relatedLinks: item.relatedLinks,
      })),
      ...guides.map(item => ({
        path: item.path,
        title: item.title,
        description: item.description,
        faqs: item.faqs,
        relatedLinks: item.relatedLinks,
      })),
    ]

    const seenTitles = new Set<string>()
    const seenDescriptions = new Set<string>()
    const seenPaths = new Set<string>()

    for (const entry of entries) {
      expect(entry.path).toBe(normalizeCanonicalPath(entry.path))
      expect(VALID_SITE_ROUTES.has(entry.path)).toBe(true)
      expect(seenPaths.has(entry.path)).toBe(false)
      seenPaths.add(entry.path)

      expect(entry.title.trim().length).toBeGreaterThan(15)
      expect(seenTitles.has(entry.title)).toBe(false)
      seenTitles.add(entry.title)

      expect(entry.description.length).toBeGreaterThanOrEqual(120)
      expect(entry.description.length).toBeLessThanOrEqual(160)
      expect(seenDescriptions.has(entry.description)).toBe(false)
      seenDescriptions.add(entry.description)

      expect(entry.faqs.length).toBeGreaterThanOrEqual(4)
      for (const faq of entry.faqs) {
        expect(faq.question.trim().length).toBeGreaterThan(10)
        expect(faq.answer.trim().length).toBeGreaterThan(30)
      }

      expect(entry.relatedLinks.length).toBeGreaterThanOrEqual(3)
      for (const link of entry.relatedLinks) {
        expect(link.to).toBe(normalizeCanonicalPath(link.to))
        expect(VALID_SITE_ROUTES.has(link.to)).toBe(true)
      }
    }
  })

  it('wires every landmark and itinerary to a valid compressed 3D diorama asset and registered affiliate placements', () => {
    for (const landmark of landmarks) {
      const asset = getDioramaAsset(landmark.dioramaId)
      expect(asset.budgetPass).toBe(true)
      expect(asset.hotspots.length).toBeGreaterThanOrEqual(4)
      expect(landmark.tables.length).toBeGreaterThanOrEqual(2)
      expect(landmark.affiliatePlacements.length).toBeGreaterThanOrEqual(1)
      for (const placementId of landmark.affiliatePlacements) {
        expect(AFFILIATE_PLACEMENTS[placementId]).toBeDefined()
      }
    }

    const classic = itineraries[0]!
    const macroAsset = getDioramaAsset(classic.dioramaId)
    expect(macroAsset.id).toBe('china-macro')
    expect(classic.cameraKeyframes.length).toBeGreaterThanOrEqual(4)
    expect(classic.dailySchedule).toHaveLength(10)
    expect(classic.railCorridorLegs.length).toBeGreaterThanOrEqual(3)
    for (const chapter of classic.chapters) {
      expect(VALID_SITE_ROUTES.has(chapter.landmarkPath)).toBe(true)
      if (chapter.stayPath) {
        expect(VALID_SITE_ROUTES.has(chapter.stayPath)).toBe(true)
      }
    }
  })

  it('wires every stay and guide page to valid affiliate placements, aligned HTML tables, and visible disclaimers', () => {
    for (const stay of stays) {
      expect(AFFILIATE_PLACEMENTS[stay.affiliatePlacementId]).toBeDefined()
      expect(stay.neighborhoods.length).toBeGreaterThanOrEqual(4)
      expect(stay.transferTable.rows.length).toBeGreaterThanOrEqual(4)
    }

    for (const guide of guides) {
      expect(guide.affiliatePlacements.length).toBeGreaterThanOrEqual(1)
      for (const placementId of guide.affiliatePlacements) {
        expect(AFFILIATE_PLACEMENTS[placementId]).toBeDefined()
      }
      expect(guide.disclaimer.body.trim().length).toBeGreaterThan(40)
      for (const row of guide.primaryTable.rows) {
        expect(row.cells.length + 1).toBe(guide.primaryTable.headers.length)
      }
      for (const row of guide.secondaryTable.rows) {
        expect(row.cells.length + 1).toBe(guide.secondaryTable.headers.length)
      }
    }
  })
})
