import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { buildAffiliateUrl, resolveCityHotelAffiliate } from '~/data/affiliates'
import {
  AIRPORT_SUMMARIES,
  AIRPORTS_INDEX_PATH,
  getAllAirportSummaries,
} from '~/utils/content/airport-summaries'
import {
  AIRPORTS_INDEX_FAQS,
  getAllAirportGuides,
  getAirportGuideBySlug,
  getRelatedAirportGuides,
} from '~/utils/content/airports'
import { getCatalogTripStackItems, searchEditorialIndex } from '~/utils/content/search-index'

describe('China arrival airports SEO cluster (11 airports + index)', () => {
  it('maintains complete parity between lightweight summaries and full airport guides', () => {
    const summaries = getAllAirportSummaries()
    const guides = getAllAirportGuides()

    expect(summaries).toHaveLength(11)
    expect(guides).toHaveLength(11)
    expect(summaries.map(s => s.slug)).toEqual(guides.map(g => g.slug))

    const codes = new Set(guides.map(g => g.code))
    expect(codes.size).toBe(11)
    expect(codes).toEqual(new Set(['PEK', 'PKX', 'PVG', 'SHA', 'HGH', 'CAN', 'SZX', 'TFU', 'CKG', 'XIY', 'KMG']))
  })

  it('enforces SEO metadata budgets, official HTTPS sources, daytime/night transfers, single-destination cards, and disk photos', () => {
    const publicDir = path.resolve(process.cwd(), 'public')

    for (const airport of getAllAirportGuides()) {
      expect(airport.seoTitle.length).toBeLessThanOrEqual(63)
      expect(airport.seoDescription.length).toBeGreaterThanOrEqual(120)
      expect(airport.seoDescription.length).toBeLessThanOrEqual(160)
      expect(airport.officialSourceUrl.startsWith('https://')).toBe(true)
      expect(airport.stayGuidePath.startsWith('/')).toBe(true)
      expect(airport.stayGuidePath.endsWith('/')).toBe(true)

      expect(airport.daytimeOptions.length).toBeGreaterThanOrEqual(3)
      expect(airport.lateNightOptions.length).toBeGreaterThanOrEqual(3)
      expect(airport.driverCards.length).toBeGreaterThanOrEqual(2)
      expect(airport.faqs.length).toBeGreaterThanOrEqual(4)

      for (const card of airport.driverCards) {
        expect(card.chineseMain.trim().length).toBeGreaterThan(2)
        expect(card.pinyin.trim().length).toBeGreaterThan(2)
        expect(card.chinesePhrase.trim().length).toBeGreaterThan(6)
      }

      const imgPath = path.join(publicDir, airport.photo.src.replace(/^\/+/, ''))
      expect(fs.existsSync(imgPath)).toBe(true)
    }

    expect(AIRPORTS_INDEX_FAQS.length).toBeGreaterThanOrEqual(4)
  })

  it('resolves city-matched hotel affiliate targets for all 11 airports without Beijing fallback leaks', () => {
    for (const airport of getAllAirportGuides()) {
      const target = resolveCityHotelAffiliate(airport.code)
      const url = buildAffiliateUrl('visa-step3-trip-hotels', {
        pathOverride: target.hotelPath,
        queryOverride: target.hotelQuery,
      })
      expect(target.cityLabel).toBeTruthy()
      if (airport.citySlug !== 'beijing') {
        expect(url).not.toContain('beijing-hotels-list-1')
        expect(url).not.toContain('city=beijing')
      }
    }

    const kmg = resolveCityHotelAffiliate('KMG')
    expect(kmg.cityLabel).toBe('Kunming')
    expect(kmg.hotelQuery).toEqual({ city: 'kunming' })
  })

  it('prioritizes twin/sibling airports in related recommendations and indexes all 11 pages in search + Saved Trip', () => {
    expect(getRelatedAirportGuides('beijing-capital')[0]?.slug).toBe('beijing-daxing')
    expect(getRelatedAirportGuides('shanghai-pudong')[0]?.slug).toBe('shanghai-hongqiao')
    expect(getAirportGuideBySlug('kunming-changshui')?.code).toBe('KMG')

    expect(searchEditorialIndex('PKX')[0]?.path).toBe('/airports/beijing-daxing/')
    expect(searchEditorialIndex('Shenzhen airport')[0]?.path).toBe('/airports/shenzhen-baoan/')
    expect(searchEditorialIndex('Chongqing airport')[0]?.path).toBe('/airports/chongqing-jiangbei/')
    expect(searchEditorialIndex('Hangzhou airport')[0]?.path).toBe('/airports/hangzhou-xiaoshan/')
    expect(searchEditorialIndex('Kunming airport')[0]?.path).toBe('/airports/kunming-changshui/')
    expect(searchEditorialIndex('PVG')[0]?.path).toBe('/airports/shanghai-pudong/')

    const catalogPaths = new Set(getCatalogTripStackItems().map(i => i.path))
    expect(catalogPaths.has(AIRPORTS_INDEX_PATH)).toBe(true)
    for (const s of AIRPORT_SUMMARIES) {
      expect(catalogPaths.has(s.path)).toBe(true)
    }
  })
})
