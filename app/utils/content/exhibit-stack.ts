import type { TripStackItem } from '~/utils/trip-stack'

export const EXHIBIT_TRIP_STACK_ITEMS: readonly TripStackItem[] = [
  {
    path: '/tools/240-hour-visa-free-checker/',
    title: '240-Hour Visa-Free Transit Calculator',
    category: 'tool',
    region: '57 Countries · 65 Ports',
    summary: 'Confirm eligible nationalities, ports across 24 provinces, and exact next-day 00:00 CST departure cutoff.',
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
