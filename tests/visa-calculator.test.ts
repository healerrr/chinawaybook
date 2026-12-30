import { describe, expect, it } from 'vitest'
import {
  VISA_RULES,
  calculate240HourTimeline,
  calculateVisaTransitEligibility,
  check30DayUnilateralVisaFree,
  getEligibleCountriesByRegion,
  getPortsGroupedByProvince,
  getUnilateral30DayCountriesByRegion,
  parseCstDateTime,
} from '~/utils/visa-calculator'

describe('visa-rules dataset integrity', () => {
  it('contains exact verified counts: 57 countries, 65 ports, and 24 provinces', () => {
    expect(VISA_RULES.eligibleCountries).toHaveLength(57)
    expect(VISA_RULES.ports).toHaveLength(65)
    expect(VISA_RULES.provinces).toHaveLength(24)

    expect(VISA_RULES.policy.summaryCounts).toEqual({
      eligibleCountries: 57,
      approvedPorts: 65,
      permittedProvinces: 24,
    })

    const groupedCountries = getEligibleCountriesByRegion()
    expect(groupedCountries.Europe).toHaveLength(40)
    expect(groupedCountries.Americas).toHaveLength(6)
    expect(groupedCountries.Oceania).toHaveLength(2)
    expect(groupedCountries.Asia).toHaveLength(9)
  })

  it('has unique country codes, port IDs, and valid province references for all 65 ports', () => {
    const countryCodes = new Set(VISA_RULES.eligibleCountries.map((c) => c.code))
    expect(countryCodes.size).toBe(57)

    const provinceIds = new Set(VISA_RULES.provinces.map((p) => p.id))
    expect(provinceIds.size).toBe(24)

    const portIds = new Set(VISA_RULES.ports.map((p) => p.id))
    expect(portIds.size).toBe(65)

    for (const port of VISA_RULES.ports) {
      expect(provinceIds.has(port.provinceId)).toBe(true)
    }

    const grouped = getPortsGroupedByProvince()
    expect(grouped).toHaveLength(24)
    const totalGroupedPorts = grouped.reduce((sum, item) => sum + item.ports.length, 0)
    expect(totalGroupedPorts).toBe(65)
  })
})

describe('calculate240HourTimeline (00:00 next-day CST rule & calendar boundaries)', () => {
  it('starts counting at 00:00 the next day regardless of arrival time (00:05 vs 23:55)', () => {
    const earlyArrival = calculate240HourTimeline('2026-04-10', '00:05')
    const lateArrival = calculate240HourTimeline('2026-04-10', '23:55')
    const midnightArrival = calculate240HourTimeline('2026-04-10', '00:00')

    expect(earlyArrival).not.toBeNull()
    expect(lateArrival).not.toBeNull()
    expect(midnightArrival).not.toBeNull()

    // All three arrive on 2026-04-10 -> clock starts 2026-04-11 00:00 CST -> expires 2026-04-20 23:59 (exact cutoff 2026-04-21 00:00)
    expect(earlyArrival?.clockStartDate).toBe('2026-04-11')
    expect(lateArrival?.clockStartDate).toBe('2026-04-11')
    expect(midnightArrival?.clockStartDate).toBe('2026-04-11')

    expect(earlyArrival?.deadlineLastMinuteDate).toBe('2026-04-20')
    expect(lateArrival?.deadlineLastMinuteDate).toBe('2026-04-20')
    expect(midnightArrival?.deadlineLastMinuteDate).toBe('2026-04-20')

    expect(earlyArrival?.deadlineExactCutoffDate).toBe('2026-04-21')
    expect(lateArrival?.deadlineExactCutoffDate).toBe('2026-04-21')
    expect(midnightArrival?.deadlineExactCutoffDate).toBe('2026-04-21')

    // Arrival-day bonus minutes differ dramatically
    expect(earlyArrival?.arrivalDayBonusMinutes).toBe(23 * 60 + 55)
    expect(earlyArrival?.arrivalDayBonusFormatted).toBe('23h 55m')
    expect(lateArrival?.arrivalDayBonusMinutes).toBe(5)
    expect(lateArrival?.arrivalDayBonusFormatted).toBe('0h 05m')
    expect(midnightArrival?.arrivalDayBonusMinutes).toBe(24 * 60)
    expect(midnightArrival?.totalMaxStayFormatted).toBe('264h')
  })

  it('handles 30-day and 31-day month rollovers accurately', () => {
    // 30-day April rollover: Arrive Apr 25 -> clock Apr 26 -> 5 days in Apr (26..30) + 5 days in May (1..5) -> depart by May 5 23:59
    const aprilRollover = calculate240HourTimeline('2026-04-25', '15:20')
    expect(aprilRollover?.clockStartDate).toBe('2026-04-26')
    expect(aprilRollover?.deadlineLastMinuteDate).toBe('2026-05-05')
    expect(aprilRollover?.deadlineExactCutoffDate).toBe('2026-05-06')

    // 31-day Jan rollover: Arrive Jan 28 -> clock Jan 29 -> 3 days in Jan (29..31) + 7 days in Feb (1..7) -> depart by Feb 7 23:59
    const janRollover = calculate240HourTimeline('2026-01-28', '09:00')
    expect(janRollover?.clockStartDate).toBe('2026-01-29')
    expect(janRollover?.deadlineLastMinuteDate).toBe('2026-02-07')
    expect(janRollover?.deadlineExactCutoffDate).toBe('2026-02-08')
  })

  it('handles non-leap February vs leap-year February (Feb 29) rollovers accurately', () => {
    // Non-leap 2025: Arrive Feb 20 -> clock Feb 21 -> Feb 21..28 (8 days) + Mar 1..2 (2 days) -> depart by Mar 2 23:59
    const nonLeap = calculate240HourTimeline('2025-02-20', '14:30')
    expect(nonLeap?.clockStartDate).toBe('2025-02-21')
    expect(nonLeap?.deadlineLastMinuteDate).toBe('2025-03-02')
    expect(nonLeap?.deadlineExactCutoffDate).toBe('2025-03-03')

    // Leap year 2028: Arrive Feb 20 -> clock Feb 21 -> Feb 21..29 (9 days) + Mar 1 (1 day) -> depart by Mar 1 23:59
    const leapYear = calculate240HourTimeline('2028-02-20', '14:30')
    expect(leapYear?.clockStartDate).toBe('2028-02-21')
    expect(leapYear?.deadlineLastMinuteDate).toBe('2028-03-01')
    expect(leapYear?.deadlineExactCutoffDate).toBe('2028-03-02')

    // Arriving directly on Feb 29, 2028 -> clock Mar 1 -> Mar 1..10 -> depart by Mar 10 23:59
    const leapDayArrival = calculate240HourTimeline('2028-02-29', '22:10')
    expect(leapDayArrival?.clockStartDate).toBe('2028-03-01')
    expect(leapDayArrival?.deadlineLastMinuteDate).toBe('2028-03-10')
    expect(leapDayArrival?.deadlineExactCutoffDate).toBe('2028-03-11')
  })

  it('handles cross-year rollovers including New Year Eve 23:55 arrivals', () => {
    // Dec 25 -> clock Dec 26 -> Dec 26..31 (6 days) + Jan 1..4 (4 days) -> depart by Jan 4, 2027 23:59
    const yearEnd = calculate240HourTimeline('2026-12-25', '18:00')
    expect(yearEnd?.clockStartDate).toBe('2026-12-26')
    expect(yearEnd?.deadlineLastMinuteDate).toBe('2027-01-04')
    expect(yearEnd?.deadlineExactCutoffDate).toBe('2027-01-05')

    // Dec 31 23:55 -> clock Jan 1, 2027 00:00 -> Jan 1..10 -> depart by Jan 10, 2027 23:59
    const newYearsEve = calculate240HourTimeline('2026-12-31', '23:55')
    expect(newYearsEve?.clockStartDate).toBe('2027-01-01')
    expect(newYearsEve?.deadlineLastMinuteDate).toBe('2027-01-10')
    expect(newYearsEve?.deadlineExactCutoffDate).toBe('2027-01-11')
  })

  it('rejects impossible calendar dates and out-of-range times strictly', () => {
    expect(parseCstDateTime('2025-02-29', '12:00')).toBeNull()
    expect(parseCstDateTime('2026-04-31', '12:00')).toBeNull()
    expect(parseCstDateTime('2026-05-10', '24:00')).toBeNull()
    expect(parseCstDateTime('2026-05-10', '12:60')).toBeNull()
    expect(calculate240HourTimeline('2025-02-29', '10:00')).toBeNull()
  })
})

describe('calculateVisaTransitEligibility (routing, nationality, and port rules)', () => {
  it('approves an eligible US passport flying US -> Beijing Capital (PEK) -> Japan', () => {
    const result = calculateVisaTransitEligibility({
      passportCode: 'US',
      entryPortId: 'pek',
      originRegionCode: 'US',
      onwardRegionCode: 'JP',
      arrivalDate: '2026-05-12',
      arrivalTime: '14:30',
    })

    expect(result.eligible).toBe(true)
    expect(result.status).toBe('eligible')
    expect(result.reasons).toHaveLength(0)
    expect(result.timeline?.deadlineLastMinuteDate).toBe('2026-05-22')
    expect(result.routeSummary.entryProvinceName).toBe('Beijing Municipality')
    expect(result.allowedProvincesCount).toBe(24)
  })

  it('approves newly added eligible nationalities (Indonesia, Vietnam, Kyrgyzstan) and GBA rail port', () => {
    for (const code of ['ID', 'VN', 'KG']) {
      const result = calculateVisaTransitEligibility({
        passportCode: code,
        entryPortId: 'wkln-rail',
        originRegionCode: 'HK',
        onwardRegionCode: 'SG',
        arrivalDate: '2026-09-15',
        arrivalTime: '11:15',
      })
      expect(result.eligible).toBe(true)
      expect(result.routeSummary.usesSpecialThirdRegion).toBe(true)
    }
  })

  it('rejects non-eligible nationalities (India, Philippines, OTHER)', () => {
    for (const passportCode of ['IN', 'PH', 'OTHER']) {
      const result = calculateVisaTransitEligibility({
        passportCode,
        entryPortId: 'pvg',
        originRegionCode: 'SG',
        onwardRegionCode: 'JP',
        arrivalDate: '2026-06-01',
        arrivalTime: '10:00',
      })
      expect(result.eligible).toBe(false)
      expect(result.status).toBe('ineligible')
      expect(result.reasons.map((r) => r.code)).toContain('INELIGIBLE_NATIONALITY')
    }
  })

  it('rejects same-country or same-region round-trip routing (A -> China -> A)', () => {
    const usRoundTrip = calculateVisaTransitEligibility({
      passportCode: 'US',
      entryPortId: 'pek',
      originRegionCode: 'US',
      onwardRegionCode: 'US',
      arrivalDate: '2026-06-10',
      arrivalTime: '16:00',
    })
    expect(usRoundTrip.eligible).toBe(false)
    expect(usRoundTrip.reasons.map((r) => r.code)).toContain('SAME_ORIGIN_AND_ONWARD')

    const hkRoundTrip = calculateVisaTransitEligibility({
      passportCode: 'GB',
      entryPortId: 'wkln-rail',
      originRegionCode: 'HK',
      onwardRegionCode: 'HK',
      arrivalDate: '2026-06-10',
      arrivalTime: '16:00',
    })
    expect(hkRoundTrip.eligible).toBe(false)
    expect(hkRoundTrip.reasons.map((r) => r.code)).toContain('SAME_ORIGIN_AND_ONWARD')
  })

  it('treats Hong Kong SAR, Macao SAR, and Taiwan as valid third regions when origin differs', () => {
    const routes: Array<[string, string]> = [
      ['US', 'HK'],
      ['AU', 'MO'],
      ['DE', 'TW'],
      ['HK', 'JP'],
      ['MO', 'KR'],
    ]

    for (const [origin, onward] of routes) {
      const result = calculateVisaTransitEligibility({
        passportCode: 'GB',
        entryPortId: 'can',
        originRegionCode: origin,
        onwardRegionCode: onward,
        arrivalDate: '2026-07-04',
        arrivalTime: '08:45',
      })
      expect(result.eligible).toBe(true)
      expect(result.routeSummary.usesSpecialThirdRegion).toBe(true)
    }
  })

  it('rejects Mainland China as origin or onward endpoint and unapproved entry ports', () => {
    const badEndpoint = calculateVisaTransitEligibility({
      passportCode: 'CA',
      entryPortId: 'pvg',
      originRegionCode: 'CN',
      onwardRegionCode: 'JP',
      arrivalDate: '2026-08-01',
      arrivalTime: '12:00',
    })
    expect(badEndpoint.eligible).toBe(false)
    expect(badEndpoint.reasons.map((r) => r.code)).toContain('MAINLAND_CHINA_TRANSIT_ENDPOINT')

    const badPort = calculateVisaTransitEligibility({
      passportCode: 'CA',
      entryPortId: 'urc-unapproved',
      originRegionCode: 'CA',
      onwardRegionCode: 'KR',
      arrivalDate: '2026-08-01',
      arrivalTime: '12:00',
    })
    expect(badPort.eligible).toBe(false)
    expect(badPort.reasons.map((r) => r.code)).toContain('UNAPPROVED_PORT')
  })

  it('flags missing onward ticket, short passport validity, and city-restricted province warnings', () => {
    const missingDocs = calculateVisaTransitEligibility({
      passportCode: 'FR',
      entryPortId: 'kwl',
      originRegionCode: 'FR',
      onwardRegionCode: 'HK',
      arrivalDate: '2026-10-05',
      arrivalTime: '13:00',
      hasConfirmedOnwardTicket: false,
      hasValidPassport: false,
    })

    expect(missingDocs.eligible).toBe(false)
    expect(missingDocs.reasons.map((r) => r.code)).toEqual([
      'INSUFFICIENT_PASSPORT_VALIDITY',
      'MISSING_ONWARD_TICKET',
    ])
    // Guangxi is a designated-cities province (12 cities incl. Guilin) -> emits regional boundary warning
    expect(missingDocs.warnings.some((w) => w.includes('Guangxi'))).toBe(true)
  })

  it('returns cannot_verify (never eligible) when UNKNOWN / OTHER_A / OTHER_B endpoints are selected', () => {
    for (const [origin, onward] of [
      ['OTHER_A', 'OTHER_B'],
      ['UNKNOWN', 'UNKNOWN'],
      ['US', 'UNKNOWN'],
      ['UNKNOWN', 'JP'],
    ]) {
      const res = calculateVisaTransitEligibility({
        passportCode: 'US',
        entryPortId: 'pek',
        originRegionCode: origin!,
        onwardRegionCode: onward!,
        arrivalDate: '2026-06-01',
        arrivalTime: '14:00',
        hasConfirmedOnwardTicket: true,
        hasValidPassport: true,
      })
      expect(res.eligible).toBe(false)
      expect(res.status).toBe('cannot_verify')
      expect(res.reasons.map((r) => r.code)).toContain('UNVERIFIABLE_TRANSIT_ENDPOINT')
    }
  })

  it('validates optional exit port and planned departure timestamp against the 240h cutoff', () => {
    const validExit = calculateVisaTransitEligibility({
      passportCode: 'US',
      entryPortId: 'pek',
      exitPortId: 'pvg',
      originRegionCode: 'US',
      onwardRegionCode: 'JP',
      arrivalDate: '2026-05-10',
      arrivalTime: '14:00',
      departureDate: '2026-05-20',
      departureTime: '22:30',
      hasConfirmedOnwardTicket: true,
      hasValidPassport: true,
    })
    expect(validExit.eligible).toBe(true)
    expect(validExit.exitCheck.exitPortChecked).toBe(true)
    expect(validExit.exitCheck.exitTimeChecked).toBe(true)
    expect(validExit.exitCheck.within240hWindow).toBe(true)

    const overstay = calculateVisaTransitEligibility({
      passportCode: 'US',
      entryPortId: 'pek',
      exitPortId: 'pvg',
      originRegionCode: 'US',
      onwardRegionCode: 'JP',
      arrivalDate: '2026-05-10',
      arrivalTime: '14:00',
      departureDate: '2026-05-21',
      departureTime: '00:05',
      hasConfirmedOnwardTicket: true,
      hasValidPassport: true,
    })
    expect(overstay.eligible).toBe(false)
    expect(overstay.exitCheck.within240hWindow).toBe(false)
    expect(overstay.reasons.map((r) => r.code)).toContain('EXCEEDS_240H_WINDOW')
  })

  it('triages all 50 NIA Dec 3, 2026 30-day unilateral visa-free passports accurately', () => {
    expect(VISA_RULES.unilateral30DayPolicy.countries).toHaveLength(50)
    const grouped30 = getUnilateral30DayCountriesByRegion()
    expect(grouped30.Europe).toHaveLength(35)
    expect(grouped30.Asia).toHaveLength(7)
    expect(grouped30.Americas).toHaveLength(6)
    expect(grouped30.Oceania).toHaveLength(2)

    const ukCheck = check30DayUnilateralVisaFree('GB', '2026-05-15')
    expect(ukCheck.eligible30Day).toBe(true)
    expect(ukCheck.policyStatus).toBe('eligible')
    expect(ukCheck.policyValidThrough).toBe('2028-12-31')
    expect(ukCheck.deadlineLastMinuteDate).toBe('2026-06-14')
    expect(ukCheck.purposes.toLowerCase()).toContain('business')
    expect(ukCheck.purposes.toLowerCase()).toContain('tourism')
    expect(ukCheck.excludedPurposes.toLowerCase()).toContain('study')
    expect(ukCheck.authorityUrl).toContain('en.nia.gov.cn/n147418/n147463/c243408/content.html')

    // Exact last valid entry day (2028-12-31) for the 49 countries outside Brunei remains eligible
    const ukLastValidDay = check30DayUnilateralVisaFree('GB', '2028-12-31')
    expect(ukLastValidDay.eligible30Day).toBe(true)
    expect(ukLastValidDay.policyStatus).toBe('eligible')
    expect(ukLastValidDay.deadlineLastMinuteDate).toBe('2029-01-30')

    // Post-expiry entry (2029-01-10) for UK returns future_policy_unconfirmed and NEVER computes a stay cutoff
    const ukPostExpiry = check30DayUnilateralVisaFree('GB', '2029-01-10')
    expect(ukPostExpiry.eligible30Day).toBe(false)
    expect(ukPostExpiry.policyStatus).toBe('future_policy_unconfirmed')
    expect(ukPostExpiry.policyValidThrough).toBe('2028-12-31')
    expect(ukPostExpiry.deadlineLastMinuteDate).toBeNull()
    expect(ukPostExpiry.deadlineLastMinuteDisplay).toBeNull()
    expect(ukPostExpiry.deadlineExactCutoffDisplay).toBeNull()
    expect(ukPostExpiry.summary).toContain('December 31, 2028')

    // Brunei has no specified end date in NIA's Dec 3, 2026 framework
    const brunei2029 = check30DayUnilateralVisaFree('BN', '2029-01-10')
    expect(brunei2029.eligible30Day).toBe(true)
    expect(brunei2029.policyStatus).toBe('eligible')
    expect(brunei2029.hasNoSpecifiedExpiry).toBe(true)
    expect(brunei2029.policyValidThrough).toBeNull()
    expect(brunei2029.deadlineLastMinuteDate).toBe('2029-02-09')

    const usCheck = check30DayUnilateralVisaFree('US', '2026-05-15')
    expect(usCheck.eligible30Day).toBe(false)
    expect(usCheck.policyStatus).toBe('not_listed')
  })
})
