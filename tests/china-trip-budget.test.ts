import { describe, expect, it } from 'vitest'
import {
  BUDGET_CITIES,
  BUDGET_EXHIBIT_ESSAY,
  BUDGET_EXHIBIT_FAQS,
  BUDGET_SVG_BAR_WIDTH,
  BUDGET_TIERS,
  RAIL_CLASSES,
  calculateChinaTripBudget,
  clampBudgetDays,
  clampBudgetTravelers,
  countBudgetEssayWords,
} from '~/utils/exhibits/china-trip-budget'

describe('China Trip Budget & Rail Fare Estimator engine', () => {
  it('defines 3 travel tiers, 3 rail classes, and 6 weighted rail hubs', () => {
    expect(BUDGET_TIERS).toHaveLength(3)
    expect(RAIL_CLASSES).toHaveLength(3)
    expect(BUDGET_CITIES).toHaveLength(6)
  })

  it('clamps trip days and traveler counts cleanly', () => {
    expect(clampBudgetDays(2)).toBe(5)
    expect(clampBudgetDays(45)).toBe(21)
    expect(clampBudgetDays(Number.NaN)).toBe(10)
    expect(clampBudgetTravelers(0)).toBe(1)
    expect(clampBudgetTravelers(9)).toBe(4)
    expect(clampBudgetTravelers(Number.NaN)).toBe(2)
  })

  it('calculates solo room occupancy premium accurately versus twin sharing', () => {
    const solo = calculateChinaTripBudget({
      tier: 'mid-range',
      days: 10,
      travelers: 1,
      cities: ['beijing', 'xian', 'zhangjiajie', 'guilin'],
      railClass: 'second',
    })
    const couple = calculateChinaTripBudget({
      tier: 'mid-range',
      days: 10,
      travelers: 2,
      cities: ['beijing', 'xian', 'zhangjiajie', 'guilin'],
      railClass: 'second',
    })

    expect(solo.roomsRequired).toBe(1)
    expect(couple.roomsRequired).toBe(1)
    expect(solo.singleRoomPremiumPct).toBe(100)
    expect(couple.singleRoomPremiumPct).toBe(0)
    expect(solo.perPersonPerDayUsd).toBeGreaterThan(couple.perPersonPerDayUsd)
  })

  it('scales intercity rail cost strictly across 2nd, 1st, and Business Class and aligns SVG widths', () => {
    const second = calculateChinaTripBudget({
      tier: 'boutique',
      days: 12,
      travelers: 2,
      cities: ['beijing', 'xian', 'chengdu', 'shanghai'],
      railClass: 'second',
    })
    const first = calculateChinaTripBudget({
      tier: 'boutique',
      days: 12,
      travelers: 2,
      cities: ['beijing', 'xian', 'chengdu', 'shanghai'],
      railClass: 'first',
    })
    const business = calculateChinaTripBudget({
      tier: 'boutique',
      days: 12,
      travelers: 2,
      cities: ['beijing', 'xian', 'chengdu', 'shanghai'],
      railClass: 'business',
    })

    const secondRail = second.categories.find(c => c.id === 'rail')!.cny
    const firstRail = first.categories.find(c => c.id === 'rail')!.cny
    const businessRail = business.categories.find(c => c.id === 'rail')!.cny

    expect(second.intercityLegs).toBe(3)
    expect(firstRail).toBeGreaterThan(secondRail)
    expect(businessRail).toBeGreaterThan(firstRail)

    const totalSvgWidth = business.categories.reduce((sum, cat) => sum + cat.barWidth, 0)
    expect(Math.round(totalSvgWidth)).toBe(BUDGET_SVG_BAR_WIDTH)
  })

  it('falls back to default 4-city corridor when given an empty cities array', () => {
    const result = calculateChinaTripBudget({
      tier: 'mid-range',
      days: 10,
      travelers: 2,
      cities: [],
      railClass: 'second',
    })
    expect(result.selectedCities).toHaveLength(4)
    expect(result.intercityLegs).toBe(3)
  })

  it('satisfies the 450+ word static editorial context invariant and >=4 FAQs with zero banned AI clichés', () => {
    expect(countBudgetEssayWords()).toBeGreaterThanOrEqual(450)
    expect(BUDGET_EXHIBIT_FAQS.length).toBeGreaterThanOrEqual(4)

    const fullText = BUDGET_EXHIBIT_ESSAY
      .flatMap(section => [section.heading, ...section.paragraphs])
      .join(' ')
      .toLowerCase()

    for (const banned of ['tapestry', 'delve', 'breathtaking', 'hidden gem', 'unforgettable journey', 'vibrant blend']) {
      expect(fullText.includes(banned)).toBe(false)
    }
  })
})
