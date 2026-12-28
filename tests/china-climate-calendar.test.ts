import { describe, expect, it } from 'vitest'
import {
  CHINA_CLIMATE_EXHIBIT_ESSAY,
  CHINA_CLIMATE_EXHIBIT_FAQS,
  CHINA_CLIMATE_MONTHS,
  CLIMATE_REGION_ORDER,
  clampMonthIndex,
  countClimateExhibitEssayWords,
  getClimateMonth,
  getRainBarHeight,
  getTempPolylinePoints,
} from '~/utils/exhibits/china-climate-calendar'

describe('China 12-Month Climate & Holiday Crowd exhibit engine', () => {
  it('defines all 12 months with complete 5-city climate readings and valid suitability scores', () => {
    expect(CHINA_CLIMATE_MONTHS).toHaveLength(12)
    for (let i = 0; i < 12; i += 1) {
      const m = CHINA_CLIMATE_MONTHS[i]!
      expect(m.monthIndex).toBe(i)
      expect(m.suitabilityScore).toBeGreaterThanOrEqual(0)
      expect(m.suitabilityScore).toBeLessThanOrEqual(100)
      for (const region of CLIMATE_REGION_ORDER) {
        const reading = m.cities[region]
        expect(reading).toBeDefined()
        expect(reading.highC).toBeGreaterThan(reading.lowC)
        expect(reading.rainMm).toBeGreaterThanOrEqual(0)
      }
    }
  })

  it('clamps month indices safely and emits 12 valid SVG temperature coordinates per region', () => {
    expect(clampMonthIndex(-4)).toBe(0)
    expect(clampMonthIndex(99)).toBe(11)
    expect(clampMonthIndex(Number.NaN)).toBe(9)
    expect(getClimateMonth(9).shortLabel).toBe('OCT')
    expect(getRainBarHeight(0)).toBe(0)
    expect(getRainBarHeight(380)).toBe(180)

    for (const region of CLIMATE_REGION_ORDER) {
      const pairs = getTempPolylinePoints(region).split(' ')
      expect(pairs).toHaveLength(12)
      for (const pair of pairs) {
        expect(pair).toMatch(/^\d+(?:\.\d+)?,\d+(?:\.\d+)?$/)
      }
    }
  })

  it('enforces >=450 words static prose, >=4 FAQs, and zero banned AI clichés', () => {
    expect(countClimateExhibitEssayWords()).toBeGreaterThanOrEqual(450)
    expect(CHINA_CLIMATE_EXHIBIT_FAQS.length).toBeGreaterThanOrEqual(4)

    const fullText = CHINA_CLIMATE_EXHIBIT_ESSAY
      .flatMap(section => [section.heading, ...section.paragraphs])
      .join(' ')
      .toLowerCase()
    for (const banned of ['tapestry', 'delve', 'breathtaking', 'hidden gem', 'unforgettable journey', 'vibrant blend']) {
      expect(fullText.includes(banned)).toBe(false)
    }
  })
})
