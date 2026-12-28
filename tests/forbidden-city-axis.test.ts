import { describe, expect, it } from 'vitest'
import {
  AXIS_SVG_PLAN_MAX_X,
  AXIS_SVG_PLAN_MIN_X,
  AXIS_TOTAL_DISTANCE_METERS,
  FORBIDDEN_CITY_AXIS_WAYPOINTS,
  FORBIDDEN_CITY_EXHIBIT_ESSAY,
  FORBIDDEN_CITY_EXHIBIT_FAQS,
  clampProgress,
  countExhibitEssayWords,
  getAxisElevationPolylinePoints,
  interpolateAxisState,
} from '~/utils/exhibits/forbidden-city-axis'

describe('Forbidden City Central Axis interactive exhibit engine', () => {
  it('defines 6 strictly ascending axial waypoints from 0 m to 1,450 m', () => {
    expect(FORBIDDEN_CITY_AXIS_WAYPOINTS).toHaveLength(6)
    expect(FORBIDDEN_CITY_AXIS_WAYPOINTS[0]?.distanceMeters).toBe(0)
    expect(FORBIDDEN_CITY_AXIS_WAYPOINTS[0]?.progressPct).toBe(0)
    expect(FORBIDDEN_CITY_AXIS_WAYPOINTS[5]?.distanceMeters).toBe(AXIS_TOTAL_DISTANCE_METERS)
    expect(FORBIDDEN_CITY_AXIS_WAYPOINTS[5]?.progressPct).toBe(100)

    for (let i = 1; i < FORBIDDEN_CITY_AXIS_WAYPOINTS.length; i += 1) {
      const prev = FORBIDDEN_CITY_AXIS_WAYPOINTS[i - 1]!
      const curr = FORBIDDEN_CITY_AXIS_WAYPOINTS[i]!
      expect(curr.distanceMeters).toBeGreaterThan(prev.distanceMeters)
      expect(curr.progressPct).toBeGreaterThan(prev.progressPct)
      expect(curr.planX).toBeGreaterThan(prev.planX)
    }
  })

  it('clamps invalid or out-of-range progress inputs cleanly', () => {
    expect(clampProgress(-25)).toBe(0)
    expect(clampProgress(140)).toBe(100)
    expect(clampProgress(Number.NaN)).toBe(0)
    expect(clampProgress(34)).toBe(34)
  })

  it('interpolates distance, elevation, elapsed time, and SVG marker position accurately', () => {
    const start = interpolateAxisState(0)
    expect(start.distanceMeters).toBe(0)
    expect(start.planMarkerX).toBe(AXIS_SVG_PLAN_MIN_X)
    expect(start.nearestWaypoint.id).toBe('meridian-gate')
    expect(start.nextWaypoint?.id).toBe('golden-water-bridges')

    const midHalls = interpolateAxisState(34)
    expect(midHalls.distanceMeters).toBe(490)
    expect(midHalls.elevationMeters).toBe(35.1)
    expect(midHalls.nearestWaypoint.id).toBe('three-great-halls')

    const end = interpolateAxisState(100)
    expect(end.distanceMeters).toBe(AXIS_TOTAL_DISTANCE_METERS)
    expect(end.elevationMeters).toBe(45.7)
    expect(end.planMarkerX).toBe(AXIS_SVG_PLAN_MAX_X)
    expect(end.nearestWaypoint.id).toBe('jingshan-hilltop')
    expect(end.nextWaypoint).toBeNull()
  })

  it('emits valid SVG polyline coordinate pairs for the elevation profile', () => {
    const points = getAxisElevationPolylinePoints().split(' ')
    expect(points).toHaveLength(6)
    for (const pair of points) {
      expect(pair).toMatch(/^\d+(?:\.\d+)?,\d+(?:\.\d+)?$/)
    }
  })

  it('satisfies the 400+ word static editorial context invariant and >=4 FAQs with zero banned AI clichés', () => {
    const words = countExhibitEssayWords()
    expect(words).toBeGreaterThanOrEqual(450)
    expect(FORBIDDEN_CITY_EXHIBIT_FAQS.length).toBeGreaterThanOrEqual(4)

    const fullText = FORBIDDEN_CITY_EXHIBIT_ESSAY
      .flatMap(section => [section.heading, ...section.paragraphs])
      .join(' ')
      .toLowerCase()

    for (const banned of ['tapestry', 'delve', 'breathtaking', 'hidden gem', 'unforgettable journey', 'vibrant blend']) {
      expect(fullText.includes(banned)).toBe(false)
    }
  })
})
