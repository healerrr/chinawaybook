import { describe, expect, it } from 'vitest'
import {
  TRIP_STACK_CATEGORY_LABELS,
  TRIP_STACK_CATEGORY_ORDER,
  addTripStackItem,
  groupTripStackByCategory,
  hasTripStackItem,
  normalizeTripStackItem,
  parseTripStack,
  removeTripStackItem,
  serializeTripStack,
  toggleTripStackItem,
  type TripStackItem,
} from '~/utils/trip-stack'

const forbiddenCity: TripStackItem = {
  path: '/landmarks/forbidden-city/',
  title: 'Forbidden City 3D Diorama',
  category: 'landmark',
  region: 'Beijing',
  summary: 'Axial palace complex map and Meridian Gate entry flow.',
}

const classicItinerary: TripStackItem = {
  path: '/itineraries/10-day-classic-china/',
  title: '10-Day Classic China Route',
  category: 'itinerary',
  region: 'Beijing · Xi’an · Guilin · Shanghai',
  summary: 'High-speed rail loop tailored for 240-hour visa-free transit.',
}

const visaTool: TripStackItem = {
  path: '/tools/240-hour-visa-free-checker/',
  title: '240-Hour Visa-Free Transit Checker',
  category: 'tool',
  summary: 'Verify eligible nationalities, 65 open ports, and exit deadlines.',
}

const beijingStay: TripStackItem = {
  path: '/stays/where-to-stay-in-beijing/',
  title: 'Where to Stay in Beijing',
  category: 'stay',
  region: 'Beijing',
  summary: 'Compare Wangfujing, Qianmen, and Chaoyang transit hubs.',
}

const railGuide: TripStackItem = {
  path: '/guides/china-high-speed-rail/',
  title: 'China High-Speed Rail Guide',
  category: 'guide',
  summary: 'Passport e-tickets, station security buffers, and seat classes.',
}

describe('Trip Stack utilities', () => {
  describe('normalizeTripStackItem', () => {
    it('enforces trailing-slash canonical paths and trims fields', () => {
      const normalized = normalizeTripStackItem({
        path: 'landmarks/forbidden-city?ref=home#stage',
        title: '  Forbidden City 3D Diorama  ',
        category: 'landmark',
        region: '  Beijing  ',
        summary: '  Axial palace complex map.  ',
      })

      expect(normalized).toEqual({
        path: '/landmarks/forbidden-city/',
        title: 'Forbidden City 3D Diorama',
        category: 'landmark',
        region: 'Beijing',
        summary: 'Axial palace complex map.',
      })
    })

    it('preserves root path and omits undefined or empty region', () => {
      const rootItem = normalizeTripStackItem({
        path: '/',
        title: 'China 3D Guide',
        category: 'guide',
        summary: 'Spatial overview.',
      })

      expect(rootItem.path).toBe('/')
      expect('region' in rootItem).toBe(false)

      const emptyRegion = normalizeTripStackItem({
        path: '/guides/china-high-speed-rail',
        title: 'Rail Guide',
        category: 'guide',
        region: '',
        summary: 'Ticket rules.',
      })

      expect(emptyRegion.path).toBe('/guides/china-high-speed-rail/')
      expect('region' in emptyRegion).toBe(false)
    })
  })

  describe('hasTripStackItem & addTripStackItem', () => {
    it('appends new items normalized and avoids mutating the input array', () => {
      const initial: TripStackItem[] = [forbiddenCity]
      const updated = addTripStackItem(initial, {
        ...classicItinerary,
        path: '/itineraries/10-day-classic-china',
      })

      expect(initial).toHaveLength(1)
      expect(updated).toHaveLength(2)
      expect(updated[1]?.path).toBe('/itineraries/10-day-classic-china/')
      expect(hasTripStackItem(updated, '/itineraries/10-day-classic-china')).toBe(true)
      expect(hasTripStackItem(updated, '/itineraries/10-day-classic-china/')).toBe(true)
    })

    it('deduplicates and updates existing item in place when canonical path matches', () => {
      const initial: TripStackItem[] = [forbiddenCity, classicItinerary]
      const updated = addTripStackItem(initial, {
        path: '/landmarks/forbidden-city',
        title: '  Forbidden City Updated  ',
        category: 'landmark',
        region: 'Central Beijing',
        summary: 'Updated meridian gate notes.',
      })

      expect(updated).toHaveLength(2)
      expect(updated[0]).toEqual({
        path: '/landmarks/forbidden-city/',
        title: 'Forbidden City Updated',
        category: 'landmark',
        region: 'Central Beijing',
        summary: 'Updated meridian gate notes.',
      })
      expect(updated[1]).toEqual(classicItinerary)
    })
  })

  describe('removeTripStackItem', () => {
    it('removes matching item regardless of trailing slash and preserves others', () => {
      const initial: TripStackItem[] = [forbiddenCity, classicItinerary, visaTool]
      const next = removeTripStackItem(initial, '/itineraries/10-day-classic-china')

      expect(initial).toHaveLength(3)
      expect(next).toEqual([forbiddenCity, visaTool])
    })

    it('returns an equivalent array when path is not present', () => {
      const initial: TripStackItem[] = [forbiddenCity]
      const next = removeTripStackItem(initial, '/guides/not-saved')

      expect(next).toEqual([forbiddenCity])
    })
  })

  describe('toggleTripStackItem', () => {
    it('adds an unsaved item and returns saved: true', () => {
      const result = toggleTripStackItem([], {
        ...visaTool,
        path: '/tools/240-hour-visa-free-checker',
      })

      expect(result.saved).toBe(true)
      expect(result.items).toEqual([visaTool])
    })

    it('removes an already-saved item even when path lacks trailing slash and returns saved: false', () => {
      const result = toggleTripStackItem([forbiddenCity, visaTool], {
        ...forbiddenCity,
        path: '/landmarks/forbidden-city',
      })

      expect(result.saved).toBe(false)
      expect(result.items).toEqual([visaTool])
    })
  })

  describe('groupTripStackByCategory', () => {
    it('orders groups canonically with expected labels and omits empty categories', () => {
      const terracotta: TripStackItem = {
        path: '/landmarks/terracotta-army/',
        title: 'Terracotta Army 3D Diorama',
        category: 'landmark',
        region: 'Xi’an',
        summary: 'Pits 1–3 viewing layout.',
      }

      const unsorted: TripStackItem[] = [
        railGuide,
        beijingStay,
        forbiddenCity,
        classicItinerary,
        terracotta,
        visaTool,
      ]

      const grouped = groupTripStackByCategory(unsorted)

      expect(grouped.map(group => group.category)).toEqual([...TRIP_STACK_CATEGORY_ORDER])
      expect(grouped.map(group => group.label)).toEqual(
        TRIP_STACK_CATEGORY_ORDER.map(category => TRIP_STACK_CATEGORY_LABELS[category]),
      )
      expect(grouped.find(group => group.category === 'landmark')?.items).toEqual([
        forbiddenCity,
        terracotta,
      ])

      const partial = groupTripStackByCategory([railGuide, visaTool])
      expect(partial.map(group => group.category)).toEqual(['tool', 'guide'])
      expect(partial.map(group => group.label)).toEqual([
        'Entry & Visa Tools',
        'Field Logistics Guides',
      ])
    })
  })

  describe('serializeTripStack & parseTripStack', () => {
    it('round-trips normalized items accurately', () => {
      const input: TripStackItem[] = [
        {
          ...forbiddenCity,
          path: '/landmarks/forbidden-city',
          title: '  Forbidden City 3D Diorama ',
        },
        visaTool,
      ]

      const serialized = serializeTripStack(input)
      const parsed = parseTripStack(serialized)

      expect(parsed).toEqual([forbiddenCity, visaTool])
    })

    it('handles null, undefined, empty strings, malformed JSON, and non-array payloads safely', () => {
      expect(parseTripStack(null)).toEqual([])
      expect(parseTripStack(undefined)).toEqual([])
      expect(parseTripStack('')).toEqual([])
      expect(parseTripStack('{not valid json')).toEqual([])
      expect(parseTripStack('{"path":"/about/"}')).toEqual([])
      expect(parseTripStack('42')).toEqual([])
      expect(parseTripStack('true')).toEqual([])
      expect(parseTripStack('"string"')).toEqual([])
      expect(parseTripStack('null')).toEqual([])
    })

    it('filters invalid categories, malformed entries, blank titles, and duplicate canonical paths', () => {
      const payload = JSON.stringify([
        null,
        'not-an-object',
        42,
        {
          path: '/landmarks/forbidden-city',
          title: 'Forbidden City 3D Diorama',
          category: 'landmark',
          region: 'Beijing',
          summary: 'First valid entry.',
        },
        {
          path: '/landmarks/forbidden-city/?from=card',
          title: 'Duplicate Forbidden City',
          category: 'landmark',
          region: 'Beijing',
          summary: 'Should be deduplicated.',
        },
        {
          path: '/flights/cheap-tickets/',
          title: 'Invalid Category Item',
          category: 'flight',
          summary: 'Unknown category should be dropped.',
        },
        {
          path: '/guides/blank-title/',
          title: '   ',
          category: 'guide',
          summary: 'Whitespace-only title should be dropped.',
        },
        {
          path: '/guides/missing-summary/',
          title: 'Missing Summary',
          category: 'guide',
        },
        {
          path: '/stays/where-to-stay-in-beijing',
          title: 'Where to Stay in Beijing',
          category: 'stay',
          region: 12345,
          summary: 'Non-string region should be ignored cleanly.',
        },
      ])

      expect(parseTripStack(payload)).toEqual([
        {
          path: '/landmarks/forbidden-city/',
          title: 'Forbidden City 3D Diorama',
          category: 'landmark',
          region: 'Beijing',
          summary: 'First valid entry.',
        },
        {
          path: '/stays/where-to-stay-in-beijing/',
          title: 'Where to Stay in Beijing',
          category: 'stay',
          summary: 'Non-string region should be ignored cleanly.',
        },
      ])
    })
  })
})
