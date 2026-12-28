import { describe, expect, it } from 'vitest'
import {
  CHINA_RAIL_CORRIDOR_STATIONS,
  CHINA_RAIL_EXHIBIT_ESSAY,
  CHINA_RAIL_EXHIBIT_FAQS,
  RAIL_SVG_MAX_X,
  RAIL_SVG_MIN_X,
  RAIL_TOTAL_DISTANCE_KM,
  clampRailProgress,
  countRailExhibitEssayWords,
  getRailTerrainLinePoints,
  getRailTerrainPolygonPoints,
  interpolateRailCorridor,
} from '~/utils/exhibits/china-rail-corridor'

describe('China 2,120 km High-Speed Rail Corridor exhibit engine', () => {
  it('defines 5 strictly ascending hubs from Beijing West (0 km) to Hong Kong West Kowloon (2,120 km)', () => {
    expect(CHINA_RAIL_CORRIDOR_STATIONS).toHaveLength(5)
    expect(CHINA_RAIL_CORRIDOR_STATIONS[0]?.distanceKm).toBe(0)
    expect(CHINA_RAIL_CORRIDOR_STATIONS[4]?.distanceKm).toBe(RAIL_TOTAL_DISTANCE_KM)

    for (let i = 1; i < CHINA_RAIL_CORRIDOR_STATIONS.length; i += 1) {
      const prev = CHINA_RAIL_CORRIDOR_STATIONS[i - 1]!
      const curr = CHINA_RAIL_CORRIDOR_STATIONS[i]!
      expect(curr.distanceKm).toBeGreaterThan(prev.distanceKm)
      expect(curr.progressPct).toBeGreaterThan(prev.progressPct)
      expect(curr.svgX).toBeGreaterThan(prev.svgX)
    }
  })

  it('clamps progress inputs and interpolates terrain peak across the Qinling barrier cleanly', () => {
    expect(clampRailProgress(-10)).toBe(0)
    expect(clampRailProgress(150)).toBe(100)
    expect(clampRailProgress(Number.NaN)).toBe(0)

    const start = interpolateRailCorridor(0)
    expect(start.markerX).toBe(RAIL_SVG_MIN_X)
    expect(start.nearestStation.id).toBe('beijing-west')

    const qinling = interpolateRailCorridor(44)
    expect(qinling.elevationMeters).toBe(1350)

    const end = interpolateRailCorridor(100)
    expect(end.distanceKm).toBe(RAIL_TOTAL_DISTANCE_KM)
    expect(end.markerX).toBe(RAIL_SVG_MAX_X)
    expect(end.nearestStation.id).toBe('hong-kong-west-kowloon')
  })

  it('emits valid SVG polyline and closed polygon points for the topographic profile', () => {
    const linePoints = getRailTerrainLinePoints().split(' ')
    const polygonPoints = getRailTerrainPolygonPoints().split(' ')
    expect(linePoints.length).toBeGreaterThanOrEqual(10)
    expect(polygonPoints.length).toBe(linePoints.length + 2)
  })

  it('enforces >=450 words static prose, >=4 FAQs, and zero banned AI clichés', () => {
    expect(countRailExhibitEssayWords()).toBeGreaterThanOrEqual(450)
    expect(CHINA_RAIL_EXHIBIT_FAQS.length).toBeGreaterThanOrEqual(4)

    const fullText = CHINA_RAIL_EXHIBIT_ESSAY
      .flatMap(section => [section.heading, ...section.paragraphs])
      .join(' ')
      .toLowerCase()
    for (const banned of ['tapestry', 'delve', 'breathtaking', 'hidden gem', 'unforgettable journey', 'vibrant blend']) {
      expect(fullText.includes(banned)).toBe(false)
    }
  })
})
