import { describe, expect, it } from 'vitest'
import {
  DAILY_CITIES_FAQS,
  DAILY_CITY_REGIONS,
  filterDailyCities,
  getAllDailyCities,
  getDailyDispatchDateLabel,
  getDailyFeaturedCity,
  getDailyFeaturedCityIndex,
  getDayOfYearUtc8,
  toDailyCityBilingualCard,
  UNDERRATED_CITIES_PATH,
} from '~/utils/content/daily-cities'
import { getCatalogTripStackItems, searchEditorialIndex } from '~/utils/content/search-index'
import { normalizeCanonicalPath } from '~/utils/seo'

const BANNED_COPY_RE = /\b(hidden gem|hidden gems|tapestry|delve|breathtaking|unforgettable journey|vibrant blend)\b/i

describe('Daily China city dispatch dataset & selector engine', () => {
  const cities = getAllDailyCities()

  it('contains exactly 20 unique curated cities balanced across 5 regions', () => {
    expect(cities).toHaveLength(20)
    const ids = new Set(cities.map(c => c.id))
    const names = new Set(cities.map(c => c.name))
    expect(ids.size).toBe(20)
    expect(names.size).toBe(20)

    for (const region of DAILY_CITY_REGIONS) {
      expect(cities.filter(c => c.region === region)).toHaveLength(4)
    }
  })

  it('keeps 240-hour transit accuracy: 18 permitted cities and 2 non-240h cities (Pingyao & Dunhuang)', () => {
    const permitted = filterDailyCities({ only240h: true })
    const nonPermitted = cities.filter(c => c.visa240h === 'visa-required')

    expect(permitted).toHaveLength(18)
    expect(nonPermitted.map(c => c.id).sort()).toEqual(['dunhuang', 'pingyao'])

    // Verify designated single-city 240h permits are included
    const permittedIds = new Set(permitted.map(c => c.id))
    for (const id of ['datong', 'jingdezhen', 'harbin', 'leshan', 'dali', 'lijiang', 'quanzhou', 'chongqing']) {
      expect(permittedIds.has(id)).toBe(true)
    }
  })

  it('filters cleanly by region and 240h transit combination', () => {
    const northAll = filterDailyCities({ region: 'North', only240h: false })
    const north240 = filterDailyCities({ region: 'North', only240h: true })
    expect(northAll).toHaveLength(4)
    expect(north240).toHaveLength(3)
    expect(north240.some(c => c.id === 'pingyao')).toBe(false)

    const coastSilk240 = filterDailyCities({ region: 'Coast & Silk Road', only240h: true })
    expect(coastSilk240).toHaveLength(3)
    expect(coastSilk240.some(c => c.id === 'dunhuang')).toBe(false)
  })

  it('rotates deterministically across UTC+8 calendar days without skipping or out-of-bounds indices', () => {
    const jan1 = new Date('2026-01-01T02:00:00Z') // 10:00 UTC+8 on Jan 1 -> day 1 -> idx 0
    const jan2 = new Date('2026-01-02T02:00:00Z') // day 2 -> idx 1
    const jan21 = new Date('2026-01-21T02:00:00Z') // day 21 -> idx 0 (wraps after 20)
    const lateUtcFlip = new Date('2026-01-01T16:30:00Z') // 00:30 UTC+8 on Jan 2 -> day 2 -> idx 1

    expect(getDayOfYearUtc8(jan1)).toBe(1)
    expect(getDailyFeaturedCityIndex(jan1)).toBe(0)
    expect(getDailyFeaturedCity(jan1).id).toBe('datong')
    expect(getDailyDispatchDateLabel(jan1)).toBe('JAN 01')

    expect(getDailyFeaturedCityIndex(jan2)).toBe(1)
    expect(getDailyFeaturedCityIndex(lateUtcFlip)).toBe(1)
    expect(getDailyDispatchDateLabel(lateUtcFlip)).toBe('JAN 02')
    expect(getDailyFeaturedCityIndex(jan21)).toBe(0)
  })

  it('converts any city into a valid full-screen bilingual station card and avoids banned AI clichés', () => {
    for (const city of cities) {
      expect(city.pairedRoutePath).toBe(normalizeCanonicalPath(city.pairedRoutePath))
      expect(city.hsrStationZh.length).toBeGreaterThanOrEqual(3)
      expect(city.driverPhraseZh.length).toBeGreaterThanOrEqual(10)

      const card = toDailyCityBilingualCard(city)
      expect(card.chineseMain).toBe(city.hsrStationZh)
      expect(card.pinyin).toBe(city.hsrStationPinyin)
      expect(card.chinesePhrase).toBe(city.driverPhraseZh)

      const combinedCopy = `${city.tagline} ${city.summary} ${city.visaNote} ${city.stationCaution}`
      expect(BANNED_COPY_RE.test(combinedCopy)).toBe(false)
    }

    expect(DAILY_CITIES_FAQS.length).toBeGreaterThanOrEqual(4)
    for (const faq of DAILY_CITIES_FAQS) {
      expect(BANNED_COPY_RE.test(`${faq.question} ${faq.answer}`)).toBe(false)
    }
  })

  it('indexes all 20 cities in editorial search and registers the guide in Trip Stack catalog', () => {
    for (const term of ['jingdezhen', 'quanzhou', 'dunhuang', 'chaozhou', 'datong']) {
      const results = searchEditorialIndex(term)
      expect(results.length).toBeGreaterThan(0)
      expect(results[0]?.path).toBe(UNDERRATED_CITIES_PATH)
    }

    const catalogPaths = new Set(getCatalogTripStackItems().map(item => item.path))
    expect(catalogPaths.has(UNDERRATED_CITIES_PATH)).toBe(true)
  })
})
