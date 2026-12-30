import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  AFFILIATE_PARTNERS,
  AFFILIATE_PLACEMENTS,
  BUDGET_CITY_AFFILIATE_MAP,
  buildAffiliateUrl,
  getAffiliatePlacement,
  resolveCityHotelAffiliate,
  trackAffiliateClick,
  type AffiliatePlacementId,
} from '~/data/affiliates'

describe('affiliates registry and tracking', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('registers Trip.com, Airalo, and Holafly with valid base URLs and SubID params', () => {
    expect(Object.keys(AFFILIATE_PARTNERS).sort()).toEqual(['airalo', 'holafly', 'trip_com'])
    for (const partner of Object.values(AFFILIATE_PARTNERS)) {
      expect(() => new URL(partner.baseUrl)).not.toThrow()
      expect(partner.subIdParam.length).toBeGreaterThan(0)
    }
  })

  it('builds valid deep links with unique SubIDs for every placement', () => {
    const sids = new Set<string>()
    const placementIds = Object.keys(AFFILIATE_PLACEMENTS) as AffiliatePlacementId[]

    for (const id of placementIds) {
      const resolved = getAffiliatePlacement(id)
      const parsed = new URL(resolved.url)
      expect(parsed.searchParams.get(resolved.partnerInfo.subIdParam)).toBe(resolved.sid)
      expect(sids.has(resolved.sid)).toBe(false)
      sids.add(resolved.sid)
    }
  })

  it('supports overriding the SubID per placement without mutating defaults', () => {
    const url = buildAffiliateUrl('visa-step2-trip-trains', { sid: 'c3d_custom_test_sid' })
    const parsed = new URL(url)
    expect(parsed.origin).toBe('https://www.trip.com')
    expect(parsed.pathname).toBe('/trains/china/')
    expect(parsed.searchParams.get('sid')).toBe('c3d_custom_test_sid')
    expect(parsed.searchParams.get('locale')).toBe('en-US')
  })

  it('dispatches affiliate_click to window.gtag when available', () => {
    const gtag = vi.fn()
    vi.stubGlobal('window', { gtag })

    const payload = trackAffiliateClick('trip_com', '240-hour-visa-free-checker', 'c3d_visa_step2_trains')

    expect(payload).toEqual({
      event: 'affiliate_click',
      partner: 'trip_com',
      page_slug: '240-hour-visa-free-checker',
      placement: 'c3d_visa_step2_trains',
    })
    expect(gtag).toHaveBeenCalledOnce()
    expect(gtag).toHaveBeenCalledWith('event', 'affiliate_click', {
      partner: 'trip_com',
      page_slug: '240-hour-visa-free-checker',
      placement: 'c3d_visa_step2_trains',
    })
  })

  it('falls back cleanly to window.dataLayer and stays SSR-safe when window is absent', () => {
    const dataLayer: Array<Record<string, unknown>> = []
    vi.stubGlobal('window', { dataLayer })

    trackAffiliateClick('airalo', 'home', 'c3d_home_esim_airalo')
    expect(dataLayer).toHaveLength(1)
    expect(dataLayer[0]).toEqual({
      event: 'affiliate_click',
      partner: 'airalo',
      page_slug: 'home',
      placement: 'c3d_home_esim_airalo',
    })

    vi.unstubAllGlobals()
    expect(() => trackAffiliateClick('holafly', 'esim-guide', 'c3d_guide_esim_holafly')).not.toThrow()
  })

  it('supports city-aware path and query overrides so budget hotel links never stay stuck on Beijing', () => {
    const zjj = BUDGET_CITY_AFFILIATE_MAP.zhangjiajie
    const zjjUrl = buildAffiliateUrl('budget-result-hotels-trip', {
      pathOverride: zjj.hotelPath,
      queryOverride: zjj.hotelQuery || {},
    })
    expect(zjjUrl).toContain('city=zhangjiajie')
    expect(zjjUrl).not.toContain('city=beijing')

    const sh = BUDGET_CITY_AFFILIATE_MAP.shanghai
    const shUrl = buildAffiliateUrl('budget-result-hotels-trip', {
      pathOverride: sh.hotelPath,
      queryOverride: sh.hotelQuery || {},
    })
    expect(shUrl).toContain('/hotels/shanghai-hotels-list-2/')
    expect(shUrl).not.toContain('city=beijing')
  })

  it('dynamically resolves arrival hotel links per airport/city without defaulting to city=beijing', () => {
    const defaultVisaHotel = buildAffiliateUrl('visa-step3-trip-hotels')
    expect(defaultVisaHotel).not.toContain('city=beijing')

    const pvg = resolveCityHotelAffiliate('pvg')
    const pvgUrl = buildAffiliateUrl('visa-step3-trip-hotels', {
      pathOverride: pvg.hotelPath,
      queryOverride: pvg.hotelQuery,
    })
    expect(pvgUrl).toContain('/hotels/shanghai-hotels-list-2/')
    expect(pvgUrl).not.toContain('city=beijing')

    const can = resolveCityHotelAffiliate('can')
    const canUrl = buildAffiliateUrl('visa-step3-trip-hotels', {
      pathOverride: can.hotelPath,
      queryOverride: can.hotelQuery,
    })
    expect(canUrl).toContain('city=guangzhou')
    expect(canUrl).not.toContain('city=beijing')

    const wkl = resolveCityHotelAffiliate('wkl')
    const wklUrl = buildAffiliateUrl('visa-step3-trip-hotels', {
      pathOverride: wkl.hotelPath,
      queryOverride: wkl.hotelQuery,
    })
    expect(wklUrl).toContain('city=shenzhen')

    const hgh = resolveCityHotelAffiliate('Hangzhou')
    expect(hgh.hotelQuery).toEqual({ city: 'hangzhou' })

    const unset = resolveCityHotelAffiliate(null)
    expect(unset.hotelPath).toBe('/hotels/')
    expect(unset.hotelQuery).toEqual({})
  })
})
