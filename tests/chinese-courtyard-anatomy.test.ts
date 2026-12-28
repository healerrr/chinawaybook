import { describe, expect, it } from 'vitest'
import {
  ARCHITECTURAL_GLOSSARY_ROWS,
  COURTYARD_EXHIBIT_ESSAY,
  COURTYARD_EXHIBIT_FAQS,
  DOUGONG_ELEMENTS,
  SIHEYUAN_ZONES,
  countCourtyardEssayWords,
  getAnatomyNodeByIndex,
  getAnatomyNodesForView,
} from '~/utils/exhibits/chinese-courtyard-anatomy'

describe('Chinese Siheyuan Courtyard & Dou-Gong Timber Exhibit engine', () => {
  it('defines 6 Siheyuan courtyard zones and 5 Dou-Gong load-path elements with unique IDs', () => {
    expect(SIHEYUAN_ZONES).toHaveLength(6)
    expect(DOUGONG_ELEMENTS).toHaveLength(5)
    expect(ARCHITECTURAL_GLOSSARY_ROWS.length).toBeGreaterThanOrEqual(5)

    const allIds = [...SIHEYUAN_ZONES, ...DOUGONG_ELEMENTS].map(node => node.id)
    expect(new Set(allIds).size).toBe(allIds.length)
  })

  it('returns the right dataset and clamps out-of-range node indices cleanly', () => {
    expect(getAnatomyNodesForView('siheyuan')).toHaveLength(6)
    expect(getAnatomyNodesForView('dougong')).toHaveLength(5)

    expect(getAnatomyNodeByIndex('siheyuan', -3).id).toBe('southeast-gate')
    expect(getAnatomyNodeByIndex('siheyuan', 99).id).toBe('xiangfang-houzhaofang')
    expect(getAnatomyNodeByIndex('dougong', -1).id).toBe('column-e-fang')
    expect(getAnatomyNodeByIndex('dougong', 40).id).toBe('purlin-eave')
  })

  it('satisfies the 450+ word static editorial essay invariant and >=4 FAQs with zero banned clichés', () => {
    expect(countCourtyardEssayWords()).toBeGreaterThanOrEqual(450)
    expect(COURTYARD_EXHIBIT_FAQS.length).toBeGreaterThanOrEqual(4)

    const fullText = COURTYARD_EXHIBIT_ESSAY
      .flatMap(section => [section.heading, ...section.paragraphs])
      .join(' ')
      .toLowerCase()

    for (const banned of ['tapestry', 'delve', 'breathtaking', 'hidden gem', 'unforgettable journey', 'vibrant blend']) {
      expect(fullText.includes(banned)).toBe(false)
    }
  })
})
