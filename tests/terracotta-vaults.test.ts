import { describe, expect, it } from 'vitest'
import {
  ANTI_CROWD_SEQUENCE_ORDER,
  TERRACOTTA_EXHIBIT_ESSAY,
  TERRACOTTA_EXHIBIT_FAQS,
  TERRACOTTA_VAULT_UNITS,
  countTerracottaEssayWords,
  getTotalRecommendedVisitMinutes,
  getVaultUnitById,
} from '~/utils/exhibits/terracotta-vaults'

describe('Terracotta Army Vaults interactive cutaway exhibit engine', () => {
  it('defines 5 sequenced archaeological stages matching the optimal 1 → 3 → 2 → Lishan anti-crowd loop', () => {
    expect(TERRACOTTA_VAULT_UNITS).toHaveLength(5)
    expect(TERRACOTTA_VAULT_UNITS.map(u => u.id)).toEqual([...ANTI_CROWD_SEQUENCE_ORDER])
    expect(getTotalRecommendedVisitMinutes()).toBeGreaterThanOrEqual(150)
  })

  it('resolves valid vault units by ID and falls back cleanly on unknown IDs', () => {
    expect(getVaultUnitById('pit-3-command').visitSequence).toBe(3)
    expect(getVaultUnitById('lishan-bronze-chariots').visitSequence).toBe(5)
    expect(getVaultUnitById('non-existent').id).toBe('pit-1-vanguard')
  })

  it('enforces >=450 words static prose, >=4 FAQs, and zero banned AI clichés', () => {
    expect(countTerracottaEssayWords()).toBeGreaterThanOrEqual(450)
    expect(TERRACOTTA_EXHIBIT_FAQS.length).toBeGreaterThanOrEqual(4)

    const fullText = TERRACOTTA_EXHIBIT_ESSAY
      .flatMap(section => [section.heading, ...section.paragraphs])
      .join(' ')
      .toLowerCase()
    for (const banned of ['tapestry', 'delve', 'breathtaking', 'hidden gem', 'unforgettable journey', 'vibrant blend']) {
      expect(fullText.includes(banned)).toBe(false)
    }
  })
})
