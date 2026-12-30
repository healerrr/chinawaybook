import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { AFFILIATE_PLACEMENTS } from '~/data/affiliates'
import { getAllGuides } from '~/utils/content/guides'
import { getAllItineraries } from '~/utils/content/itineraries'
import { getAllLandmarks } from '~/utils/content/landmarks'
import { getAllEditorialPlates, getEditorialPlate, PLATE_BUDGETS } from '~/utils/content/plates'
import { getAllStays } from '~/utils/content/stays'
import { normalizeCanonicalPath } from '~/utils/seo'

const VALID_SITE_ROUTES = new Set<string>([
  '/',
  '/itineraries/',
  '/cities/',
  '/cities/underrated-china-cities/',
  '/culture/',
  '/culture/shaolin-wudang-kung-fu-guide/',
  '/exhibits/',
  '/exhibits/forbidden-city-axis/',
  '/exhibits/china-rail-corridor/',
  '/exhibits/terracotta-vaults/',
  '/exhibits/china-climate-calendar/',
  '/exhibits/china-trip-budget-estimator/',
  '/exhibits/chinese-courtyard-anatomy/',
  '/guides/',
  '/tools/240-hour-visa-free-checker/',
  '/itineraries/10-day-classic-china/',
  '/itineraries/7-day-beijing-xian-shanghai/',
  '/itineraries/14-day-grand-china/',
  '/landmarks/forbidden-city/',
  '/landmarks/terracotta-army/',
  '/landmarks/zhangjiajie/',
  '/landmarks/li-river/',
  '/landmarks/chengdu-panda-base/',
  '/landmarks/suzhou-classical-gardens/',
  '/landmarks/great-wall-mutianyu/',
  '/stays/beijing-where-to-stay/',
  '/stays/xian-where-to-stay/',
  '/stays/zhangjiajie-where-to-stay/',
  '/stays/guilin-yangshuo-where-to-stay/',
  '/stays/shanghai-where-to-stay/',
  '/stays/chengdu-where-to-stay/',
  '/guides/china-high-speed-rail/',
  '/guides/china-esim-comparison/',
  '/guides/alipay-wechat-pay-setup/',
  '/guides/best-time-to-visit-china/',
  '/guides/china-travel-apps-checklist/',
  '/guides/china-food-dietary-qr-ordering/',
  '/about/',
  '/contact/',
  '/privacy-policy/',
  '/terms/',
  '/editorial-policy/',
  '/affiliate-disclosure/',
])

describe('Structured editorial content, plates & SEO invariants', () => {
  const landmarks = getAllLandmarks()
  const itineraries = getAllItineraries()
  const stays = getAllStays()
  const guides = getAllGuides()
  const plates = getAllEditorialPlates()

  it('contains all expected core entries (3 itineraries, 7 landmarks, 6 stays, 6 guides, 8 plates)', () => {
    expect(itineraries).toHaveLength(3)
    expect(landmarks).toHaveLength(7)
    expect(stays).toHaveLength(6)
    expect(guides).toHaveLength(6)
    expect(plates).toHaveLength(8)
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

  it('wires every landmark and itinerary to a valid static editorial plate under the LCP byte budget and registered affiliates', () => {
    const publicDir = path.resolve(process.cwd(), 'public')

    for (const plate of plates) {
      const absPath = path.join(publicDir, plate.src.replace(/^\/+/, ''))
      expect(fs.existsSync(absPath)).toBe(true)
      const stat = fs.statSync(absPath)
      expect(stat.size).toBeGreaterThan(0)
      expect(stat.size).toBeLessThanOrEqual(PLATE_BUDGETS.maxPlateBytes)
      expect(plate.width).toBeGreaterThanOrEqual(960)
      expect(plate.height).toBeGreaterThanOrEqual(540)
      expect(plate.width / plate.height).toBeCloseTo(16 / 9, 2)
      expect(plate.notes.length).toBeGreaterThanOrEqual(4)
      if (plate.diagramSrc) {
        const diagramAbs = path.join(publicDir, plate.diagramSrc.replace(/^\/+/, ''))
        expect(fs.existsSync(diagramAbs)).toBe(true)
        expect(fs.statSync(diagramAbs).size).toBeLessThanOrEqual(PLATE_BUDGETS.maxPlateBytes)
      }
    }

    for (const landmark of landmarks) {
      const plate = getEditorialPlate(landmark.plateId)
      expect(plate.notes.length).toBeGreaterThanOrEqual(4)
      expect(landmark.tables.length).toBeGreaterThanOrEqual(2)
      expect(landmark.affiliatePlacements.length).toBeGreaterThanOrEqual(1)
      for (const placementId of landmark.affiliatePlacements) {
        expect(AFFILIATE_PLACEMENTS[placementId]).toBeDefined()
      }
    }

    for (const itinerary of itineraries) {
      const routePlate = getEditorialPlate(itinerary.plateId)
      expect(routePlate.notes.length).toBeGreaterThanOrEqual(4)
      expect(itinerary.chapters.length).toBeGreaterThanOrEqual(3)
      expect(itinerary.dailySchedule.length).toBeGreaterThanOrEqual(7)
      expect(itinerary.railCorridorLegs.length).toBeGreaterThanOrEqual(3)
      for (const chapter of itinerary.chapters) {
        expect(VALID_SITE_ROUTES.has(chapter.landmarkPath)).toBe(true)
        if (chapter.stayPath) {
          expect(VALID_SITE_ROUTES.has(chapter.stayPath)).toBe(true)
        }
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
