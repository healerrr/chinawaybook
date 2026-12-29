import { getAllDailyCities, UNDERRATED_CITIES_PATH, UNDERRATED_CITIES_TRIP_STACK } from '~/utils/content/daily-cities'
import { getAllGuides, toGuideTripStackItem } from '~/utils/content/guides'
import { getAllItineraries } from '~/utils/content/itineraries'
import { getAllLandmarks } from '~/utils/content/landmarks'
import { MARTIAL_ARTS_PATH, MARTIAL_ARTS_TRIP_STACK } from '~/utils/content/martial-arts'
import { getAllStays, toStayTripStackItem } from '~/utils/content/stays'
import type { TripStackItem } from '~/utils/trip-stack'

export type SearchEntryKind = 'Itinerary' | 'Exhibit' | 'Landmark' | 'City Stay' | 'Field Guide' | 'Tool'

export interface EditorialSearchEntry {
  path: string
  title: string
  kind: SearchEntryKind
  region: string
  summary: string
  keywords: string[]
  priorityBoost?: number
}

const GUIDE_SYNONYMS: Record<string, string[]> = {
  'china-high-speed-rail': [
    'train',
    'trains',
    'bullet train',
    'high speed train',
    'railway',
    'rail ticket',
    'train ticket',
    '12306',
    'fuxing',
    'seat class',
    'first class',
    'second class',
    'business class',
    'station',
    'luggage',
  ],
  'china-esim-comparison': [
    'vpn',
    'firewall',
    'great firewall',
    'internet',
    'wifi',
    'data',
    'sim',
    'sim card',
    'esim',
    'roaming',
    'airalo',
    'holafly',
    'google',
    'whatsapp',
    'instagram',
    'gmail',
  ],
  'alipay-wechat-pay-setup': [
    'cash',
    'money',
    'credit card',
    'debit card',
    'visa card',
    'mastercard',
    'payment',
    'pay',
    'qr code',
    'wallet',
    'atm',
    'currency',
    'rmb',
    'yuan',
    '200 rmb',
    'metro card',
    'subway',
  ],
  'china-food-dietary-qr-ordering': [
    'food',
    'restaurant',
    'eat',
    'dining',
    'menu',
    'qr menu',
    'tip',
    'tipping',
    'gratuity',
    'vegan',
    'vegetarian',
    'allergy',
    'allergies',
    'peanut',
    'nut',
    'gluten',
    'celiac',
    'spicy',
    'water',
    'tap water',
    'hotpot',
  ],
  'china-travel-apps-checklist': [
    'app',
    'apps',
    'didi',
    'uber',
    'taxi',
    'cab',
    'map',
    'maps',
    'google maps',
    'apple maps',
    'amap',
    'translate',
    'translation',
    'power bank',
    'battery',
    'plug',
    'adapter',
    'packing',
  ],
  'best-time-to-visit-china': [
    'weather',
    'season',
    'seasons',
    'month',
    'when to visit',
    'when to go',
    'rain',
    'monsoon',
    'winter',
    'summer',
    'spring',
    'autumn',
    'fall',
    'holiday',
    'golden week',
  ],
}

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

const STATIC_EXHIBITS_AND_TOOLS: readonly EditorialSearchEntry[] = [
  {
    path: '/tools/240-hour-visa-free-checker/',
    title: '240-Hour China Visa-Free Transit Calculator',
    kind: 'Tool',
    region: '57 Countries · 65 Ports',
    summary: 'Verify passport eligibility, approved entry ports across 24 provinces, and exact next-day 00:00 CST departure cutoff.',
    keywords: ['visa', 'visa free', 'transit', '240', '144', 'twov', 'passport', 'airport', 'immigration', 'hong kong', 'entry', 'layover'],
    priorityBoost: 4,
  },
  {
    path: '/exhibits/china-trip-budget-estimator/',
    title: 'China Travel Budget & High-Speed Rail Fare Estimator',
    kind: 'Exhibit',
    region: 'CNY / USD · 6 Cities',
    summary: 'Model daily China costs across 3 tiers and 2nd/1st/Business rail classes with zero-tipping and 200 RMB Alipay math.',
    keywords: ['budget', 'cost', 'price', 'money', 'cny', 'usd', 'tipping', 'alipay', '200 rmb', 'train fare', 'solo'],
    priorityBoost: 3,
  },
  {
    path: '/exhibits/forbidden-city-axis/',
    title: 'Forbidden City Central Axis — Interactive Architectural Diagram',
    kind: 'Exhibit',
    region: 'Beijing · 1,450 m Axis',
    summary: 'Scrub south to north from Meridian Gate across marble terraces to Jingshan Hilltop with crowd bottlenecks.',
    keywords: ['forbidden city', 'beijing', 'palace', 'meridian gate', 'jingshan', 'axis', 'architecture'],
  },
  {
    path: '/exhibits/china-rail-corridor/',
    title: 'China 2,120 km High-Speed Rail Corridor Elevation Profile',
    kind: 'Exhibit',
    region: 'Beijing → Hong Kong',
    summary: 'Scrub elevation and 350 km/h speed across the Qinling Mountains comparing all-rail vs hybrid flights.',
    keywords: ['rail', 'train', 'bullet train', 'fuxing', 'elevation', 'corridor', '12306', 'flight'],
  },
  {
    path: '/exhibits/terracotta-vaults/',
    title: 'Terracotta Army Vaults Cutaway & 08:30 Anti-Crowd Loop',
    kind: 'Exhibit',
    region: 'Xi’an · Pits 1–3 & Lishan',
    summary: 'Inspect Qin battle units across Pits 1, 2, 3, and Bronze Chariots Museum with the optimal walking sequence.',
    keywords: ['terracotta', 'xian', 'warriors', 'pit 1', 'qin', 'lishan', 'bronze chariots'],
  },
  {
    path: '/exhibits/china-climate-calendar/',
    title: 'China 12-Month Climate & Golden Week Crowd Planner',
    kind: 'Exhibit',
    region: '12 Months · 5 Cities',
    summary: 'Compare monthly temperatures, monsoon rain, visibility, and Golden Week / Labor Day crowd spikes.',
    keywords: ['weather', 'climate', 'best time', 'month', 'rain', 'golden week', 'october', 'may', 'seasons'],
  },
  {
    path: '/exhibits/chinese-courtyard-anatomy/',
    title: 'Chinese Siheyuan Courtyard & Nail-Free Dou-Gong Timber Exhibit',
    kind: 'Exhibit',
    region: 'Beijing · Architecture',
    summary: 'Toggle between Beijing Siheyuan solar courtyard layout and nail-free seismic Dou-Gong bracket cross-section.',
    keywords: ['siheyuan', 'courtyard', 'hutong', 'dougong', 'timber', 'architecture', 'beijing', 'earthquake'],
  },
] as const

export function getEditorialSearchIndex(): EditorialSearchEntry[] {
  const guides: EditorialSearchEntry[] = getAllGuides().map(item => ({
    path: item.path,
    title: item.heroTitle,
    kind: 'Field Guide',
    region: item.articleSection,
    summary: item.description,
    keywords: [
      'guide',
      'logistics',
      item.slug,
      item.breadcrumbLabel.toLowerCase(),
      item.articleSection.toLowerCase(),
      item.title.toLowerCase(),
      ...(GUIDE_SYNONYMS[item.slug] || []),
    ],
    priorityBoost: 4,
  }))

  const itineraries: EditorialSearchEntry[] = getAllItineraries().map(item => ({
    path: item.path,
    title: item.shortTitle,
    kind: 'Itinerary',
    region: item.region,
    summary: item.seo.description,
    keywords: ['itinerary', 'route', 'days', 'rail', 'train', 'trip', item.slug, item.region.toLowerCase()],
    priorityBoost: 2,
  }))

  const landmarks: EditorialSearchEntry[] = getAllLandmarks().map(item => ({
    path: item.path,
    title: item.name,
    kind: 'Landmark',
    region: item.region,
    summary: item.seo.description,
    keywords: ['landmark', 'tickets', 'gate', 'hours', item.slug, item.shortTitle.toLowerCase(), item.region.toLowerCase()],
    priorityBoost: 2,
  }))

  const stays: EditorialSearchEntry[] = getAllStays().map(item => ({
    path: item.path,
    title: item.breadcrumbLabel,
    kind: 'City Stay',
    region: item.region,
    summary: item.description,
    keywords: [
      'hotel',
      'hotels',
      'stay',
      'where to stay',
      'neighborhood',
      'district',
      'accommodation',
      'airport',
      item.city.toLowerCase(),
      ...item.neighborhoods.map(n => n.name.toLowerCase()),
    ],
    priorityBoost: 2,
  }))

  const dailyCities = getAllDailyCities()
  const underratedCitiesEntry: EditorialSearchEntry = {
    path: UNDERRATED_CITIES_PATH,
    title: '20 Underrated Chinese Cities by High-Speed Rail — Daily City Dispatch',
    kind: 'City Stay',
    region: '20 Regional Stops · 5 Zones',
    summary:
      'Daily rotating showcase and complete 20-city atlas beyond Beijing and Shanghai—with bullet-train times, 240h transit badges, and Chinese station cards.',
    keywords: [
      'daily',
      'daily city',
      'underrated',
      'tier 2',
      'lesser known',
      'regional',
      'off the beaten path',
      'cities',
      'porcelain',
      'silk road',
      'yunnan',
      'fujian',
      'shanxi',
      'guizhou',
      'anhui',
      'gansu',
      ...dailyCities.flatMap(city => [
        city.id,
        city.name.toLowerCase(),
        city.chineseName,
        city.province.toLowerCase(),
        city.region.toLowerCase(),
      ]),
    ],
    priorityBoost: 4,
  }

  const martialArtsEntry: EditorialSearchEntry = {
    path: MARTIAL_ARTS_PATH,
    title: 'Shaolin, Wudang & China’s Martial Arts Mountains — Kung Fu & Rail Guide',
    kind: 'Landmark',
    region: 'Henan · Hubei · Sichuan · Guangdong',
    summary:
      'Independent field guide to Shaolin Temple, Wudang Mountain, Mount Emei, and Foshan Wing Chun—with Ming architecture, 240h visa rules, show times, and Chinese driver cards.',
    keywords: [
      'kung fu',
      'kungfu',
      'wushu',
      'martial arts',
      'shaolin',
      'shaolin temple',
      'pagoda forest',
      'songshan',
      'dengfeng',
      'wudang',
      'wudang mountain',
      'wudangshan',
      'tai chi',
      'taichi',
      'taoist',
      'golden summit',
      'nanyan',
      'emei',
      'mount emei',
      'foshan',
      'wing chun',
      'ip man',
      'wong fei hung',
      'lion dance',
      'monastery',
      '少林寺',
      '武当山',
      '峨眉山',
      '佛山祖庙',
    ],
    priorityBoost: 5,
  }

  return [
    ...guides,
    martialArtsEntry,
    underratedCitiesEntry,
    ...STATIC_EXHIBITS_AND_TOOLS,
    ...itineraries,
    ...landmarks,
    ...stays,
  ]
}

export function searchEditorialIndex(query: string, limit = 10): EditorialSearchEntry[] {
  const index = getEditorialSearchIndex()
  const cleaned = query.trim().toLowerCase()
  if (!cleaned) {
    return index.slice(0, limit)
  }

  const tokens = cleaned.split(/\s+/).filter(Boolean)
  const scored: Array<{ entry: EditorialSearchEntry; score: number }> = []

  for (const entry of index) {
    const titleLower = entry.title.toLowerCase()
    const regionLower = entry.region.toLowerCase()
    const summaryLower = entry.summary.toLowerCase()
    const keywordList = entry.keywords.map(k => k.toLowerCase())
    const keywordJoined = keywordList.join(' ')
    const haystack = `${titleLower} ${regionLower} ${summaryLower} ${keywordJoined} ${entry.kind.toLowerCase()}`

    if (!tokens.every(token => haystack.includes(token))) {
      continue
    }

    let score = entry.priorityBoost || 1
    for (const token of tokens) {
      if (titleLower.includes(token)) score += 7
      if (keywordList.includes(token)) score += 8
      else if (keywordJoined.includes(token)) score += 4
      if (regionLower.includes(token)) score += 3
      if (summaryLower.includes(token)) score += 1
    }
    if (titleLower.startsWith(cleaned)) {
      score += 5
    }

    scored.push({ entry, score })
  }

  scored.sort((a, b) => b.score - a.score)
  return scored.slice(0, limit).map(item => item.entry)
}

export function getCatalogTripStackItems(): TripStackItem[] {
  return [
    ...EXHIBIT_TRIP_STACK_ITEMS,
    UNDERRATED_CITIES_TRIP_STACK,
    MARTIAL_ARTS_TRIP_STACK,
    ...getAllItineraries().map(item => item.tripStack),
    ...getAllLandmarks().map(item => item.tripStack),
    ...getAllStays().map(toStayTripStackItem),
    ...getAllGuides().map(toGuideTripStackItem),
  ]
}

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
