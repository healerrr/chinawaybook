import { afterEach, describe, expect, it, vi } from 'vitest'
import { trackEditorialEvent } from '~/utils/analytics'
import { EXHIBIT_TRIP_STACK_ITEMS, getExhibitTripStackItem } from '~/utils/content/exhibit-stack'

describe('editorial funnel analytics and lightweight exhibit stack', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('dispatches structured funnel events via window.gtag when available', () => {
    const gtag = vi.fn()
    vi.stubGlobal('window', { gtag })

    const payload = trackEditorialEvent('visa_check_completed', {
      eligible: true,
      is_demo: false,
      passport_code: 'US',
      entry_port: 'pek',
      onward_region: 'JP',
    })

    expect(payload).toEqual({
      event: 'visa_check_completed',
      eligible: true,
      is_demo: false,
      passport_code: 'US',
      entry_port: 'pek',
      onward_region: 'JP',
    })
    expect(gtag).toHaveBeenCalledOnce()
    expect(gtag).toHaveBeenCalledWith('event', 'visa_check_completed', {
      eligible: true,
      is_demo: false,
      passport_code: 'US',
      entry_port: 'pek',
      onward_region: 'JP',
    })
  })

  it('falls back to window.dataLayer and stays SSR-safe without window', () => {
    const dataLayer: Array<Record<string, unknown>> = []
    vi.stubGlobal('window', { dataLayer })

    trackEditorialEvent('trip_item_saved', {
      item_path: '/itineraries/10-day-classic-china/',
      item_category: 'itinerary',
      has_query: false,
      total_saved: 1,
    })

    expect(dataLayer).toHaveLength(1)
    expect(dataLayer[0]).toEqual({
      event: 'trip_item_saved',
      item_path: '/itineraries/10-day-classic-china/',
      item_category: 'itinerary',
      has_query: false,
      total_saved: 1,
    })

    vi.unstubAllGlobals()
    expect(() =>
      trackEditorialEvent('bilingual_card_opened', {
        card_id: 'food-peanut-allergy',
        card_badge: 'SEVERE ALLERGY',
      }),
    ).not.toThrow()
  })

  it('exposes exhibit Trip Stack metadata cleanly without importing full-prose JSON archives', () => {
    expect(EXHIBIT_TRIP_STACK_ITEMS.length).toBeGreaterThanOrEqual(7)
    const budget = getExhibitTripStackItem('/exhibits/china-trip-budget-estimator/')
    expect(budget.title).toContain('Budget')
    expect(budget.category).toBe('tool')
  })
})
