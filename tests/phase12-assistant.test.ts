import { describe, expect, it } from 'vitest'
import {
  CHINA_EMERGENCY_NUMBERS,
  FIRST_60_MINUTES_STEPS,
  FIRST_DAY_AIRPORT_HUBS,
  FIRST_DAY_FAQS,
} from '~/utils/content/first-day-arrival'
import {
  PREFLIGHT_CHECKLIST_ITEMS,
  PREFLIGHT_PHASES,
  calculatePreFlightProgress,
  parsePreFlightCheckedIds,
} from '~/utils/content/preflight-checklist'
import {
  CURATED_PHRASE_CARDS,
  PHRASE_CARDS_FAQS,
  SAMPLE_CUSTOM_HOTEL_INPUT,
  buildCustomHotelCard,
  selectMainChineseFontSize,
  wrapMeasuredText,
} from '~/utils/exhibits/phrase-card-canvas'

describe('Phase 12 one-stop China travel assistant modules', () => {
  it('covers all 6 major China international arrival hubs with valid transit notes and Chinese cards', () => {
    expect(FIRST_DAY_AIRPORT_HUBS).toHaveLength(6)
    expect(FIRST_DAY_AIRPORT_HUBS.map(h => h.id)).toEqual(['pek', 'pvg', 'can', 'tfu', 'xiy', 'wkl'])
    for (const hub of FIRST_DAY_AIRPORT_HUBS) {
      expect(hub.card.chineseMain.length).toBeGreaterThan(2)
      expect(hub.driverCards.length).toBeGreaterThanOrEqual(2)
      expect(hub.daytimeOptions.length).toBeGreaterThanOrEqual(1)
      expect(hub.lateNightOptions.length).toBeGreaterThanOrEqual(1)
      expect(hub.officialSourceUrl.startsWith('https://')).toBe(true)
      expect(hub.stayGuidePath.startsWith('/')).toBe(true)
      expect(hub.stayGuidePath.endsWith('/')).toBe(true)
    }
    // Shanghai Pudong must split hotel and Hongqiao Station into separate single-destination cards
    const pvg = FIRST_DAY_AIRPORT_HUBS.find(h => h.id === 'pvg')!
    expect(pvg.driverCards).toHaveLength(4)
    expect(pvg.driverCards[0]?.chineseMain).not.toContain('虹桥火车站')
    expect(pvg.driverCards[1]?.chineseMain).toContain('虹桥火车站')
    expect(pvg.lateNightOptions.some(o => o.mode.includes('守航夜宵线'))).toBe(true)
    expect(FIRST_60_MINUTES_STEPS).toHaveLength(4)
    expect(CHINA_EMERGENCY_NUMBERS.some(n => n.number === '12367')).toBe(true)
    expect(FIRST_DAY_FAQS.length).toBeGreaterThanOrEqual(5)
  })

  it('builds custom offline hotel driver cards and preserves verified allergy/celiac safety text', () => {
    const custom = buildCustomHotelCard({
      hotelEnglishName: 'Park Plaza Wangfujing',
      hotelChineseAddress: '北京市东城区金宝街97号 丽亭酒店',
      extraNote: '正门大堂下车',
    })
    expect(custom.englishTitle).toBe('Park Plaza Wangfujing')
    expect(custom.chineseMain).toBe('北京市东城区金宝街97号 丽亭酒店')
    expect(custom.chinesePhrase).toContain('金宝街97号')
    expect(custom.chinesePhrase).toContain('正门大堂下车')

    expect(CURATED_PHRASE_CARDS.length).toBeGreaterThanOrEqual(12)
    const celiac = CURATED_PHRASE_CARDS.find(c => c.id === 'food-celiac-gluten-free')
    expect(celiac).toBeDefined()
    expect(celiac?.chinesePhrase).not.toContain('最安全')
    expect(celiac?.chinesePhrase).toContain('单独清洁')
    expect(PHRASE_CARDS_FAQS.length).toBeGreaterThanOrEqual(4)
    expect(PHRASE_CARDS_FAQS[0]?.answer).toContain('iPhone Safari')
    expect(PHRASE_CARDS_FAQS[0]?.answer).toContain('Android Chrome')
    expect(SAMPLE_CUSTOM_HOTEL_INPUT.hotelChineseAddress.length).toBeGreaterThan(5)
  })

  it('wraps long mixed Chinese/English hotel addresses cleanly and auto-scales font size', () => {
    const longAddress = '上海市黄浦区南京东路街道外滩中山东一路18号和平饭店南楼大堂东门入口处 Room 1208'
    const lines = wrapMeasuredText(longAddress, 18, text => Array.from(text).length)
    expect(lines.length).toBeGreaterThanOrEqual(3)
    expect(lines.join('').replace(/\s+/g, '')).toBe(longAddress.replace(/\s+/g, ''))
    // Ensures ASCII word "Room" is kept intact rather than split mid-word
    expect(lines.some(line => line.includes('Room'))).toBe(true)

    expect(selectMainChineseFontSize('请送我去天安门').fontSize).toBe(62)
    expect(selectMainChineseFontSize('北京市东城区东四北大街128号丽亭酒店正门大堂').fontSize).toBe(50)
    expect(selectMainChineseFontSize(longAddress).fontSize).toBe(42)
    expect(selectMainChineseFontSize(longAddress.repeat(2)).fontSize).toBe(36)
  })

  it('tracks exact pre-flight checklist progress across 3 phases with zero count mismatch', () => {
    const phaseItemCount = PREFLIGHT_PHASES.reduce((sum, p) => sum + p.items.length, 0)
    expect(PREFLIGHT_CHECKLIST_ITEMS).toHaveLength(10)
    expect(phaseItemCount).toBe(PREFLIGHT_CHECKLIST_ITEMS.length)
    expect(PREFLIGHT_CHECKLIST_ITEMS.some(i => i.id === 'powerbank-3c')).toBe(true)

    const parsed = parsePreFlightCheckedIds(JSON.stringify(['visa-pathway', 'china-esim', 'visa-pathway', 'bogus-id']))
    expect(parsed).toEqual(['visa-pathway', 'china-esim'])

    const progress = calculatePreFlightProgress(parsed)
    expect(progress).toEqual({ completed: 2, total: 10, percent: 20 })
  })
})
