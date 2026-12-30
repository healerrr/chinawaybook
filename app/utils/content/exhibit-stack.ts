import type { TripStackItem } from '~/utils/trip-stack'

export const EXHIBIT_TRIP_STACK_ITEMS: readonly TripStackItem[] = [
  {
    path: '/tools/240-hour-visa-free-checker/',
    title: '240-Hour Visa-Free Transit & 30-Day Entry Calculator',
    category: 'tool',
    region: '57 Transit · 50 Unilateral',
    summary: 'Check 240h third-country transit (65 ports) or 30-day unilateral visa-free entry with next-day 00:00 China Standard Time (UTC+8) cutoffs.',
  },
  {
    path: '/tools/chinese-phrase-cards/',
    title: 'Offline Chinese Phrase & Hotel Address Card Generator (PNG)',
    category: 'tool',
    region: 'Custom Hotel · Taxi · Allergy',
    summary: 'Create custom Chinese hotel driver cards or peanut allergy and celiac cards, and save images for offline use.',
  },
  {
    path: '/first-day/',
    title: 'I’ve Just Landed — China Airport Arrival & First 24h Guide',
    category: 'guide',
    region: 'PEK · PVG · CAN · TFU · XIY · WKL',
    summary: 'Airport express trains, late-night transfers, passport Wi-Fi kiosks, Alipay Metro QR, and emergency numbers (110 / 12367).',
  },
  {
    path: '/exhibits/china-trip-budget-estimator/',
    title: 'China Travel Budget & Rail Fare Estimator',
    category: 'tool',
    region: 'CNY / USD · 6 Hubs',
    summary: 'Model daily China costs across 3 tiers, solo vs. twin rooms, and 2nd/1st/Business bullet-train seats.',
  },
  {
    path: '/exhibits/forbidden-city-axis/',
    title: 'Forbidden City Central Axis Interactive Plan',
    category: 'tool',
    region: 'Beijing · 1,450 m Axis',
    summary: 'Scrub south to north from Meridian Gate to Jingshan Hilltop with architectural elevations and crowd timing.',
  },
  {
    path: '/exhibits/china-rail-corridor/',
    title: 'China 2,120 km Rail Elevation Profile',
    category: 'tool',
    region: 'Beijing → Hong Kong',
    summary: 'Compare terrain elevation, 350 km/h cruising speeds, and all-rail vs. hybrid mountain flight routing.',
  },
  {
    path: '/exhibits/terracotta-vaults/',
    title: 'Terracotta Army Vaults & 08:30 Loop',
    category: 'tool',
    region: 'Xi’an · Pits 1–3 & Lishan',
    summary: 'Inspect Qin battle formations across Pits 1–3 and trace the anti-crowd walking order.',
  },
  {
    path: '/exhibits/china-climate-calendar/',
    title: 'China 12-Month Climate & Crowd Matrix',
    category: 'tool',
    region: '12 Months · 5 Hubs',
    summary: 'Compare monthly temperatures, monsoon rainfall, and Golden Week crowd surges before booking flights.',
  },
  {
    path: '/exhibits/chinese-courtyard-anatomy/',
    title: 'Siheyuan Courtyard & Dou-Gong Timber Diagram',
    category: 'tool',
    region: 'Beijing · Architecture',
    summary: 'Explore passive solar Beijing courtyards and nail-free seismic Dou-Gong timber brackets.',
  },
] as const

export function getExhibitTripStackItem(path: string): TripStackItem {
  return (
    EXHIBIT_TRIP_STACK_ITEMS.find(item => item.path === path) || {
      path,
      title: 'Interactive China Exhibit',
      category: 'tool',
      summary: 'Interactive visual diagram and planning reference.',
    }
  )
}
