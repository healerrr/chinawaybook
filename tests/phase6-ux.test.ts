import { describe, expect, it } from 'vitest'
import { buildAffiliateUrl } from '~/data/affiliates'
import { getAllLandmarks } from '~/utils/content/landmarks'
import { getCatalogTripStackItems, getEditorialSearchIndex, searchEditorialIndex } from '~/utils/content/search-index'
import { getAllStays } from '~/utils/content/stays'
import { getBilingualCardsForSlug } from '~/utils/content/taxi-cards'
import {
  CHINA_CORRIDOR_HUBS,
  CHINA_CORRIDOR_LEGS,
  isHubActiveInFilter,
  isLegActiveInFilter,
} from '~/utils/exhibits/china-corridor-map'
import {
  decodeTripStackSharePaths,
  encodeTripStackSharePaths,
  formatTripStackMarkdown,
} from '~/utils/trip-stack'

describe('Phase 6 international traveler UX modules', () => {
  it('indexes all itineraries, exhibits, landmarks, stays, and guides for instant client search', () => {
    const index = getEditorialSearchIndex()
    expect(index.length).toBeGreaterThanOrEqual(29)

    const wallHits = searchEditorialIndex('great wall')
    expect(wallHits.some(item => item.path === '/landmarks/great-wall-mutianyu/')).toBe(true)

    const trainHits = searchEditorialIndex('train')
    expect(trainHits[0]?.path).toBe('/guides/china-high-speed-rail/')

    const vpnHits = searchEditorialIndex('vpn')
    expect(vpnHits.some(item => item.path === '/guides/china-esim-comparison/')).toBe(true)

    const tipHits = searchEditorialIndex('tipping')
    expect(tipHits.some(item => item.path === '/guides/china-food-dietary-qr-ordering/')).toBe(true)

    const foodHits = searchEditorialIndex('vegan qr')
    expect(foodHits.some(item => item.path === '/guides/china-food-dietary-qr-ordering/')).toBe(true)

    const budgetHits = searchEditorialIndex('budget')
    expect(budgetHits[0]?.path).toBe('/exhibits/china-trip-budget-estimator/')

    // Natural-language troubleshooting queries must route cleanly to the exact help hub
    expect(searchEditorialIndex('Alipay not working')[0]?.path).toBe('/guides/alipay-wechat-pay-setup/')
    expect(searchEditorialIndex('My card was declined')[0]?.path).toBe('/guides/alipay-wechat-pay-setup/')
    expect(searchEditorialIndex("Can't pay")[0]?.path).toBe('/guides/alipay-wechat-pay-setup/')
    expect(searchEditorialIndex('How to get cash')[0]?.path).toBe('/guides/alipay-wechat-pay-setup/')
    expect(searchEditorialIndex('No Chinese number')[0]?.path).toBe('/first-day/')
    expect(searchEditorialIndex('Lost passport')[0]?.path).toBe('/first-day/')
    expect(searchEditorialIndex('Arriving at 2am')[0]?.path).toBe('/first-day/')
    expect(searchEditorialIndex('Need a doctor')[0]?.path).toBe('/first-day/')
    expect(searchEditorialIndex('Internet not working')[0]?.path).toBe('/guides/china-esim-comparison/')

    expect(searchEditorialIndex('nonexistent-xyz-token-123')).toEqual([])
  })

  it('provides verified bilingual Chinese driver/dietary cards for all 7 landmarks, 6 stays, and food guide', () => {
    for (const landmark of getAllLandmarks()) {
      const cards = getBilingualCardsForSlug(landmark.slug)
      expect(cards.length).toBeGreaterThanOrEqual(2)
      for (const card of cards) {
        expect(card.chineseMain.trim().length).toBeGreaterThan(1)
        expect(card.pinyin.trim().length).toBeGreaterThan(1)
        expect(card.chinesePhrase.trim().length).toBeGreaterThan(5)
      }
    }

    for (const stay of getAllStays()) {
      expect(getBilingualCardsForSlug(stay.slug).length).toBeGreaterThanOrEqual(2)
    }

    const dietaryCards = getBilingualCardsForSlug('china-food-dietary-qr-ordering')
    expect(dietaryCards).toHaveLength(5)
    const peanutCard = dietaryCards.find(c => c.id === 'food-peanut-allergy')
    expect(peanutCard?.chineseMain).toContain('花生油')
    expect(peanutCard?.chinesePhrase).toContain('共用锅')
    expect(peanutCard?.chinesePhrase).toContain('如不能确认')
    expect(dietaryCards.some(c => c.id === 'food-celiac-gluten-free')).toBe(true)
    expect(dietaryCards.some(c => c.id === 'food-wheat-allergy')).toBe(true)
    const celiacCard = dietaryCards.find(c => c.id === 'food-celiac-gluten-free')
    expect(celiacCard?.chinesePhrase).not.toContain('最安全')
    expect(celiacCard?.chinesePhrase).toContain('单独清洁')
    expect(celiacCard?.chinesePhrase).toContain('不会食用')
  })

  it('encodes, decodes, and formats Trip Stack sharing URLs and Markdown checklists cleanly', () => {
    const catalog = getCatalogTripStackItems()
    const sample = catalog.slice(0, 3)

    const encoded = encodeTripStackSharePaths(sample)
    const decoded = decodeTripStackSharePaths(encoded)
    expect(decoded).toHaveLength(3)
    expect(decoded[0]).toBe(sample[0]!.path)

    const budgetSnapshot = {
      path: '/exhibits/china-trip-budget-estimator/',
      title: 'China Trip Budget Estimate',
      category: 'tool' as const,
      region: '7d · 2 travelers · Mid-Range',
      summary: 'Est. ¥5,372 ($746)/person · 3 cities · 1st Class rail',
      query: 'days=7&travelers=2&tier=mid-range&rail=first&cities=beijing,xian,shanghai',
    }
    const md = formatTripStackMarkdown([budgetSnapshot, ...sample], 'https://chinawaybook.com')
    expect(md).toContain('# ChinaWaybook — Saved Trip')
    expect(md).toContain('days=7&travelers=2&tier=mid-range&rail=first&cities=beijing,xian,shanghai')
    expect(md).toContain(`https://chinawaybook.com${sample[0]!.path}`)
  })

  it('models the 8-node China SVG corridor map across 7d, 10d, and 14d route filters', () => {
    expect(CHINA_CORRIDOR_HUBS).toHaveLength(8)
    expect(CHINA_CORRIDOR_LEGS).toHaveLength(9)

    const hubs14d = CHINA_CORRIDOR_HUBS.filter(h => isHubActiveInFilter(h, '14d'))
    expect(hubs14d.map(h => h.id)).toContain('chengdu')
    expect(hubs14d.map(h => h.id)).toContain('suzhou')

    const legs10d = CHINA_CORRIDOR_LEGS.filter(l => isLegActiveInFilter(l, '10d'))
    expect(legs10d.length).toBeGreaterThanOrEqual(4)
  })

  it('never leaks placeholder Allianceid into Trip.com affiliate URLs unless explicitly configured', () => {
    const defaultUrl = buildAffiliateUrl('stay-chengdu-trip')
    expect(defaultUrl).not.toContain('REPLACE_TRIP_ALLIANCE_ID')
    expect(defaultUrl).not.toContain('Allianceid=')

    const configuredUrl = buildAffiliateUrl('stay-chengdu-trip', { tripAllianceId: '1234567' })
    expect(configuredUrl).toContain('Allianceid=1234567')
  })
})
