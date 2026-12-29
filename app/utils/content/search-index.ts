import { getAllGuides, toGuideTripStackItem } from '~/utils/content/guides'
import { getAllItineraries } from '~/utils/content/itineraries'
import { getAllLandmarks } from '~/utils/content/landmarks'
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
}

const STATIC_EXHIBITS_AND_TOOLS: readonly EditorialSearchEntry[] = [
  {
    path: '/tools/240-hour-visa-free-checker/',
    title: '240-Hour China Visa-Free Transit Calculator',
    kind: 'Tool',
    region: '57 Countries · 65 Ports',
    summary: 'Verify passport eligibility, approved entry ports across 24 provinces, and exact next-day 00:00 CST departure cutoff.',
    keywords: ['visa', 'transit', '240', 'twov', 'passport', 'airport', 'immigration', 'hong kong', 'entry'],
  },
  {
    path: '/exhibits/china-trip-budget-estimator/',
    title: 'China Travel Budget & High-Speed Rail Fare Estimator',
    kind: 'Exhibit',
    region: 'CNY / USD · 6 Cities',
    summary: 'Model daily China costs across 3 tiers and 2nd/1st/Business rail classes with zero-tipping and 200 RMB Alipay math.',
    keywords: ['budget', 'cost', 'price', 'money', 'cny', 'usd', 'tipping', 'alipay', '200 rmb', 'train fare'],
  },
  {
    path: '/exhibits/forbidden-city-axis/',
    title: 'Forbidden City Central Axis — Interactive Architectural Exhibit',
    kind: 'Exhibit',
    region: 'Beijing · 1,450 m Axis',
    summary: 'Scrub south to north from Meridian Gate across marble terraces to Jingshan Hilltop with crowd bottlenecks.',
    keywords: ['forbidden city', 'beijing', 'palace', 'meridian gate', 'jingshan', 'axis', 'architecture'],
  },
  {
    path: '/exhibits/china-rail-corridor/',
    title: 'China 2,120 km High-Speed Rail Corridor Elevation Exhibit',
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
  const itineraries: EditorialSearchEntry[] = getAllItineraries().map(item => ({
    path: item.path,
    title: item.shortTitle,
    kind: 'Itinerary',
    region: item.region,
    summary: item.seo.description,
    keywords: ['itinerary', 'route', 'days', 'rail', item.slug, item.region.toLowerCase()],
  }))

  const landmarks: EditorialSearchEntry[] = getAllLandmarks().map(item => ({
    path: item.path,
    title: item.name,
    kind: 'Landmark',
    region: item.region,
    summary: item.seo.description,
    keywords: ['landmark', 'tickets', 'gate', 'hours', item.slug, item.shortTitle.toLowerCase(), item.region.toLowerCase()],
  }))

  const stays: EditorialSearchEntry[] = getAllStays().map(item => ({
    path: item.path,
    title: item.breadcrumbLabel,
    kind: 'City Stay',
    region: item.region,
    summary: item.description,
    keywords: [
      'hotel',
      'stay',
      'neighborhood',
      'district',
      'airport',
      item.city.toLowerCase(),
      ...item.neighborhoods.map(n => n.name.toLowerCase()),
    ],
  }))

  const guides: EditorialSearchEntry[] = getAllGuides().map(item => ({
    path: item.path,
    title: item.breadcrumbLabel,
    kind: 'Field Guide',
    region: item.articleSection,
    summary: item.description,
    keywords: ['guide', 'logistics', item.slug, item.articleSection.toLowerCase(), item.title.toLowerCase()],
  }))

  return [
    ...STATIC_EXHIBITS_AND_TOOLS,
    ...itineraries,
    ...landmarks,
    ...stays,
    ...guides,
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
    const keywordJoined = entry.keywords.join(' ').toLowerCase()
    const haystack = `${titleLower} ${regionLower} ${summaryLower} ${keywordJoined} ${entry.kind.toLowerCase()}`

    if (!tokens.every(token => haystack.includes(token))) {
      continue
    }

    let score = 1
    for (const token of tokens) {
      if (titleLower.includes(token)) score += 6
      if (regionLower.includes(token)) score += 3
      if (keywordJoined.includes(token)) score += 3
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
    {
      path: '/tools/240-hour-visa-free-checker/',
      title: '240-Hour Visa-Free Transit Checker',
      category: 'tool',
      region: '57 Countries · 65 Ports',
      summary: 'Confirm eligible nationalities, ports across 24 provinces, and exact departure cutoff.',
    },
    ...getAllItineraries().map(item => item.tripStack),
    ...getAllLandmarks().map(item => item.tripStack),
    ...getAllStays().map(toStayTripStackItem),
    ...getAllGuides().map(toGuideTripStackItem),
  ]
}
