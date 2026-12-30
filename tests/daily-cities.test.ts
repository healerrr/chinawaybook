import { describe, expect, it } from 'vitest'
import { buildAffiliateUrl, resolveCityHotelAffiliate } from '~/data/affiliates'
import {
  getAllCityDossiers,
  getCityDossierBySlug,
  getCityGuidePath,
  getRelatedCityDossiers,
} from '~/utils/content/city-dossiers'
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

  it('indexes all 20 individual city landing pages in editorial search and Trip Stack catalog', () => {
    for (const term of ['jingdezhen', 'quanzhou', 'dunhuang', 'chaozhou', 'datong']) {
      const results = searchEditorialIndex(term)
      expect(results.length).toBeGreaterThan(0)
      expect(results[0]?.path).toBe(getCityGuidePath(term))
      expect(results.some(item => item.path === UNDERRATED_CITIES_PATH)).toBe(true)
    }

    const catalogPaths = new Set(getCatalogTripStackItems().map(item => item.path))
    expect(catalogPaths.has(UNDERRATED_CITIES_PATH)).toBe(true)
    for (const city of cities) {
      expect(catalogPaths.has(getCityGuidePath(city.id))).toBe(true)
    }
  })

  it('provides 20 complete, SEO-compliant standalone city dossiers with zero banned clichés and city-matched hotel links', () => {
    const dossiers = getAllCityDossiers()
    expect(dossiers).toHaveLength(20)

    const seenTitles = new Set<string>()
    const seenDescriptions = new Set<string>()

    for (const dossier of dossiers) {
      expect(getCityDossierBySlug(dossier.id)?.id).toBe(dossier.id)
      expect(dossier.path).toBe(`/cities/${dossier.id}/`)
      expect(dossier.seoTitle.length).toBeGreaterThanOrEqual(35)
      expect(dossier.seoTitle.length).toBeLessThanOrEqual(62)
      expect(seenTitles.has(dossier.seoTitle)).toBe(false)
      seenTitles.add(dossier.seoTitle)

      expect(dossier.seoDescription.length).toBeGreaterThanOrEqual(120)
      expect(dossier.seoDescription.length).toBeLessThanOrEqual(160)
      expect(seenDescriptions.has(dossier.seoDescription)).toBe(false)
      seenDescriptions.add(dossier.seoDescription)

      expect(dossier.whyGo.length).toBeGreaterThanOrEqual(2)
      expect(dossier.sights).toHaveLength(4)
      expect(dossier.whereToStay.length).toBeGreaterThanOrEqual(2)
      expect(dossier.twoDayPlan).toHaveLength(2)
      expect(dossier.dishes).toHaveLength(3)
      expect(dossier.driverCards).toHaveLength(2)
      expect(dossier.faqs).toHaveLength(4)

      const related = getRelatedCityDossiers(dossier.id)
      expect(related.length).toBeGreaterThanOrEqual(2)
      expect(related.every(item => item.id !== dossier.id)).toBe(true)

      const hotelTarget = resolveCityHotelAffiliate(dossier.id)
      const hotelUrl = buildAffiliateUrl('visa-step3-trip-hotels', {
        pathOverride: hotelTarget.hotelPath,
        queryOverride: hotelTarget.hotelQuery,
      })
      expect(hotelUrl).not.toContain('city=beijing')
      expect(hotelUrl).toContain(`city=${dossier.id}`)

      const fullText = [
        dossier.seoTitle,
        dossier.seoDescription,
        ...dossier.whyGo,
        dossier.gettingAround,
        ...dossier.sights.map(s => `${s.name} ${s.insiderNote}`),
        ...dossier.whereToStay.map(w => `${w.name} ${w.bestFor} ${w.bookingNote}`),
        ...dossier.twoDayPlan.map(d => `${d.title} ${d.morning} ${d.afternoon} ${d.evening}`),
        ...dossier.dishes.map(d => `${d.name} ${d.note}`),
        ...dossier.faqs.map(f => `${f.question} ${f.answer}`),
      ].join(' ')
      expect(BANNED_COPY_RE.test(fullText)).toBe(false)
    }
  })
})
