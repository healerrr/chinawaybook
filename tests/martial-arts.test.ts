import { describe, expect, it } from 'vitest'
import {
  getMartialArtsSites,
  MARTIAL_ARTS_BILINGUAL_CARDS,
  MARTIAL_ARTS_FAQS,
  MARTIAL_ARTS_PATH,
  SHAOLIN_VS_WUDANG_COMPARISON,
} from '~/utils/content/martial-arts'
import { getCatalogTripStackItems, searchEditorialIndex } from '~/utils/content/search-index'
import { normalizeCanonicalPath } from '~/utils/seo'

const BANNED_COPY_RE =
  /\b(hidden gem|hidden gems|tapestry|delve|breathtaking|unforgettable journey|vibrant blend|unleash your inner warrior)\b/i

describe('Martial arts heritage guide (Shaolin, Wudang, Emei, Foshan)', () => {
  const sites = getMartialArtsSites()

  it('contains all 4 vetted martial arts sites with valid trailing-slash routes and 240h status', () => {
    expect(sites).toHaveLength(4)
    expect(sites.map(s => s.id)).toEqual([
      'shaolin-temple',
      'wudang-mountain',
      'mount-emei',
      'foshan-ancestral-temple',
    ])

    for (const site of sites) {
      expect(site.pairedRoutePath).toBe(normalizeCanonicalPath(site.pairedRoutePath))
      expect(site.visa240h.toLowerCase()).toContain('permitted')
      expect(site.stationZh.length).toBeGreaterThanOrEqual(4)
      const prose = `${site.summary} ${site.fieldTip} ${site.architecturalFocus} ${site.lineage}`
      expect(BANNED_COPY_RE.test(prose)).toBe(false)
    }
  })

  it('provides head-to-head comparison rows, 4 full-screen Chinese cards, and >= 4 clean FAQs', () => {
    expect(SHAOLIN_VS_WUDANG_COMPARISON.length).toBeGreaterThanOrEqual(5)
    expect(MARTIAL_ARTS_BILINGUAL_CARDS).toHaveLength(4)

    for (const card of MARTIAL_ARTS_BILINGUAL_CARDS) {
      expect(card.chineseMain.length).toBeGreaterThanOrEqual(4)
      expect(card.pinyin.length).toBeGreaterThanOrEqual(4)
      expect(card.chinesePhrase.length).toBeGreaterThanOrEqual(10)
    }

    expect(MARTIAL_ARTS_FAQS.length).toBeGreaterThanOrEqual(4)
    for (const faq of MARTIAL_ARTS_FAQS) {
      expect(BANNED_COPY_RE.test(`${faq.question} ${faq.answer}`)).toBe(false)
    }
  })

  it('indexes martial arts keywords at #1 in editorial search and registers Trip Stack item', () => {
    for (const query of ['kung fu', 'shaolin', 'wudang', 'tai chi', 'wing chun', 'martial arts']) {
      const results = searchEditorialIndex(query)
      expect(results.length).toBeGreaterThan(0)
      expect(results[0]?.path).toBe(MARTIAL_ARTS_PATH)
    }

    const catalogPaths = new Set(getCatalogTripStackItems().map(item => item.path))
    expect(catalogPaths.has(MARTIAL_ARTS_PATH)).toBe(true)
  })
})
