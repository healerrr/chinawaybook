import {
  AIRPORT_SUMMARIES,
  AIRPORTS_INDEX_PATH,
  AIRPORTS_INDEX_TRIP_STACK,
  toAirportTripStackItem,
} from '~/utils/content/airport-summaries'
import {
  getAllDailyCities,
  getCityGuidePath,
  toCityTripStackItem,
  UNDERRATED_CITIES_PATH,
  UNDERRATED_CITIES_TRIP_STACK,
} from '~/utils/content/daily-cities'
import { EXHIBIT_TRIP_STACK_ITEMS, getExhibitTripStackItem } from '~/utils/content/exhibit-stack'
import { getAllGuides, toGuideTripStackItem } from '~/utils/content/guides'
import { getAllItineraries } from '~/utils/content/itineraries'
import { getAllLandmarks } from '~/utils/content/landmarks'
import { MARTIAL_ARTS_PATH, MARTIAL_ARTS_TRIP_STACK } from '~/utils/content/martial-arts'
import { getAllStays, toStayTripStackItem } from '~/utils/content/stays'
import type { TripStackItem } from '~/utils/trip-stack'

export { EXHIBIT_TRIP_STACK_ITEMS, getExhibitTripStackItem }

export type SearchEntryKind = 'Itinerary' | 'Interactive Tool' | 'Attraction' | 'Where to Stay' | 'Field Guide' | 'Tool'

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

const STATIC_EXHIBITS_AND_TOOLS: readonly EditorialSearchEntry[] = [
  {
    path: '/first-day/',
    title: 'I’ve Just Landed in China — Airport Arrival & First 24 Hours Guide',
    kind: 'Field Guide',
    region: 'PEK · PVG · CAN · TFU · XIY · WKL',
    summary: 'Landing-day transit from Beijing, Shanghai, Guangzhou, Chengdu, Xi’an, and Hong Kong rail ports—plus airport Wi-Fi, Alipay Metro QR, late-night transfers, and 110 / 120 / 12367 emergency help.',
    keywords: [
      'landed', 'arrival', 'airport', 'first day', 'pek', 'pkx', 'pvg', 'sha', 'can', 'tfu', 'xiy', 'west kowloon',
      'maglev', 'late night', 'midnight', '2am', '3am', 'after midnight', 'wifi', 'no chinese number', 'no phone number',
      'emergency', 'police', 'doctor', 'hospital', 'ambulance', 'lost passport', '110', '120', '12367',
    ],
    priorityBoost: 5,
  },
  {
    path: '/tools/chinese-phrase-cards/',
    title: 'Offline Chinese Phrase Cards & Custom Hotel Address PNG Generator',
    kind: 'Tool',
    region: 'Custom Hotel · Taxi · Allergy · PNG',
    summary: 'Build custom Chinese hotel driver cards or choose airport, rail, peanut allergy, and celiac cards—save 1080×1440 PNG images for offline use.',
    keywords: ['phrase', 'cards', 'chinese card', 'hotel address', 'png', 'offline', 'taxi card', 'driver', 'allergy card', 'celiac', 'peanut', 'hospital', 'pharmacy'],
    priorityBoost: 5,
  },
  {
    path: '/tools/240-hour-visa-free-checker/',
    title: '240-Hour China Visa-Free Transit Calculator',
    kind: 'Tool',
    region: '57 Countries · 65 Ports',
    summary: 'Check passport eligibility, approved entry ports across 24 provinces, and estimated next-day 00:00 China Standard Time (UTC+8) departure cutoff.',
    keywords: ['visa', 'visa free', 'transit', '240', '144', 'twov', 'passport', 'airport', 'immigration', 'hong kong', 'entry', 'layover'],
    priorityBoost: 4,
  },
  {
    path: '/exhibits/china-trip-budget-estimator/',
    title: 'China Travel Budget & High-Speed Rail Fare Estimator',
    kind: 'Interactive Tool',
    region: 'CNY / USD · 6 Cities',
    summary: 'Model daily China costs across 3 tiers and 2nd/1st/Business rail classes with zero-tipping and 200 RMB Alipay math.',
    keywords: ['budget', 'cost', 'price', 'money', 'cny', 'usd', 'tipping', 'alipay', '200 rmb', 'train fare', 'solo'],
    priorityBoost: 3,
  },
  {
    path: '/exhibits/forbidden-city-axis/',
    title: 'Forbidden City Central Axis — Interactive Architectural Diagram',
    kind: 'Interactive Tool',
    region: 'Beijing · 1,450 m Axis',
    summary: 'Scrub south to north from Meridian Gate across marble terraces to Jingshan Hilltop with crowd bottlenecks.',
    keywords: ['forbidden city', 'beijing', 'palace', 'meridian gate', 'jingshan', 'axis', 'architecture'],
  },
  {
    path: '/exhibits/china-rail-corridor/',
    title: 'China 2,120 km High-Speed Rail Corridor Elevation Profile',
    kind: 'Interactive Tool',
    region: 'Beijing → Hong Kong',
    summary: 'Scrub elevation and 350 km/h speed across the Qinling Mountains comparing all-rail vs hybrid flights.',
    keywords: ['rail', 'train', 'bullet train', 'fuxing', 'elevation', 'corridor', '12306', 'flight'],
  },
  {
    path: '/exhibits/terracotta-vaults/',
    title: 'Terracotta Army Vaults Cutaway & 08:30 Anti-Crowd Loop',
    kind: 'Interactive Tool',
    region: 'Xi’an · Pits 1–3 & Lishan',
    summary: 'Inspect Qin battle units across Pits 1, 2, 3, and Bronze Chariots Museum with the optimal walking sequence.',
    keywords: ['terracotta', 'xian', 'warriors', 'pit 1', 'qin', 'lishan', 'bronze chariots'],
  },
  {
    path: '/exhibits/china-climate-calendar/',
    title: 'China 12-Month Climate & Golden Week Crowd Planner',
    kind: 'Interactive Tool',
    region: '12 Months · 5 Cities',
    summary: 'Compare monthly temperatures, monsoon rain, visibility, and Golden Week / Labor Day crowd spikes.',
    keywords: ['weather', 'climate', 'best time', 'month', 'rain', 'golden week', 'october', 'may', 'seasons'],
  },
  {
    path: '/exhibits/chinese-courtyard-anatomy/',
    title: 'Chinese Siheyuan Courtyard & Nail-Free Dou-Gong Timber Exhibit',
    kind: 'Interactive Tool',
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
    kind: 'Attraction',
    region: item.region,
    summary: item.seo.description,
    keywords: ['landmark', 'attraction', 'tickets', 'gate', 'hours', item.slug, item.shortTitle.toLowerCase(), item.region.toLowerCase()],
    priorityBoost: 2,
  }))

  const stays: EditorialSearchEntry[] = getAllStays().map(item => ({
    path: item.path,
    title: item.breadcrumbLabel,
    kind: 'Where to Stay',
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
  const cityGuideEntries: EditorialSearchEntry[] = dailyCities.map(city => ({
    path: getCityGuidePath(city.id),
    title: `${city.name} (${city.chineseName}) Travel Guide — ${city.province}`,
    kind: 'Where to Stay',
    region: `${city.region} · ${city.hsrTime}`,
    summary: city.summary,
    keywords: [
      city.id,
      city.name.toLowerCase(),
      city.chineseName,
      city.province.toLowerCase(),
      city.region.toLowerCase(),
      city.hsrStationEn.toLowerCase(),
      city.hsrStationZh,
      city.signatureSite.toLowerCase(),
      city.localDish.toLowerCase(),
      'city guide',
    ],
    priorityBoost: 2,
  }))
  const underratedCitiesEntry: EditorialSearchEntry = {
    path: UNDERRATED_CITIES_PATH,
    title: '20 Underrated Chinese Cities by High-Speed Rail — City of the Day',
    kind: 'Where to Stay',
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
    kind: 'Attraction',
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

  const airportDirectoryEntry: EditorialSearchEntry = {
    path: AIRPORTS_INDEX_PATH,
    title: 'China Arrival Airports & Downtown Transfer Guides (11 Major Hubs)',
    kind: 'Field Guide',
    region: 'PEK · PKX · PVG · SHA · CAN · SZX · TFU · CKG · HGH · XIY · KMG',
    summary:
      'Compare express rail fares, metro cutoffs, late-night buses, taxis, and 240h transit ports across 11 major Chinese international airports.',
    keywords: [
      'airports',
      'china airports',
      'arrival airports',
      'airport transfer',
      'airport train',
      'pek vs pkx',
      'pvg vs sha',
    ],
    priorityBoost: 4,
  }

  const airportGuideEntries: EditorialSearchEntry[] = AIRPORT_SUMMARIES.map(airport => ({
    path: airport.path,
    title: `${airport.shortName} Airport Transfer & Night Bus Guide`,
    kind: 'Field Guide',
    region: `${airport.code} · ${airport.city} · ${airport.railFareShort}`,
    summary: `${airport.fastestRailShort} (${airport.railFareShort}); cutoff ${airport.railCutoff}; metered taxi ${airport.taxiRange}; ${airport.nightOptionShort}.`,
    keywords: [
      'airport',
      'airport transfer',
      airport.slug,
      airport.code.toLowerCase(),
      airport.city.toLowerCase(),
      airport.chineseName,
      ...airport.keywords,
    ],
    priorityBoost: 4,
  }))

  return [
    ...guides,
    martialArtsEntry,
    underratedCitiesEntry,
    airportDirectoryEntry,
    ...STATIC_EXHIBITS_AND_TOOLS,
    ...airportGuideEntries,
    ...itineraries,
    ...landmarks,
    ...stays,
    ...cityGuideEntries,
  ]
}

const SEARCH_STOP_WORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'was', 'were', 'am', 'be', 'been',
  'do', 'does', 'did', 'can', 'could', 'will', 'would', 'should',
  'i', 'me', 'my', 'we', 'our', 'you', 'your', 'it', 'its',
  'to', 'in', 'on', 'at', 'of', 'for', 'with', 'from', 'by', 'as', 'about', 'into',
  'how', 'what', 'why', 'when', 'where', 'which', 'who', 'if',
  'not', 'no', 'dont', 'cant', 'cannot', 'wont', 'get', 'use', 'using',
  'have', 'has', 'had', 'need', 'want', 'make', 'go', 'work', 'working', 'works',
  'help', 'problem', 'problems', 'issue', 'issues', 'china', 'chinese', 'tourist', 'foreigner',
])

interface IntentBoostRule {
  patterns: readonly string[]
  targetPaths: readonly string[]
  boost: number
}

const INTENT_BOOST_RULES: readonly IntentBoostRule[] = [
  {
    patterns: [
      'alipay not working', 'wechat not working', 'card declined', 'card was declined',
      'payment failed', 'cant pay', 'cannot pay', 'card not linking', 'add card',
      'link card', 'declined', 'get cash', 'withdraw cash', 'atm', 'apple pay', '200 rmb', '3% fee',
    ],
    targetPaths: ['/guides/alipay-wechat-pay-setup/', '/first-day/'],
    boost: 26,
  },
  {
    patterns: [
      'no chinese number', 'no phone number', 'without a chinese number', 'without chinese number',
      'lost passport', 'lose passport', 'lose my passport', 'passport lost',
      'need a doctor', 'doctor', 'hospital', 'sick', 'ambulance', 'police', 'emergency',
      'arriving at 2am', 'arriving at 3am', 'arriving at 1am', '2am', '3am', '1am',
      'after midnight', 'late night', 'midnight', 'just landed',
    ],
    targetPaths: ['/first-day/', '/tools/chinese-phrase-cards/', '/guides/alipay-wechat-pay-setup/'],
    boost: 26,
  },
  {
    patterns: [
      'internet not working', 'no internet', 'no signal', 'data not working', 'esim not working',
      'whatsapp', 'instagram', 'gmail', 'google maps', 'vpn', 'esim', 'e-sim', 'sim card',
    ],
    targetPaths: ['/guides/china-esim-comparison/', '/guides/china-travel-apps-checklist/', '/first-day/'],
    boost: 24,
  },
  {
    patterns: [
      'miss train', 'missed train', 'ticket release', 'on sale', 'buy train', 'train ticket', '12306', 'bullet train',
    ],
    targetPaths: ['/guides/china-high-speed-rail/', '/exhibits/china-rail-corridor/'],
    boost: 24,
  },
  {
    patterns: [
      'without a visa', 'visa free', 'hong kong third', 'leave the airport', 'layover', '240 hour', '240h', '30 day',
    ],
    targetPaths: ['/tools/240-hour-visa-free-checker/'],
    boost: 24,
  },
  {
    patterns: [
      'peanut', 'nut allergy', 'celiac', 'gluten', 'hotel address', 'taxi card', 'show driver', 'phrase card',
    ],
    targetPaths: ['/tools/chinese-phrase-cards/', '/guides/china-food-dietary-qr-ordering/'],
    boost: 24,
  },
]

function normalizeSearchPhrase(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9\u4e00-\u9fff+\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function searchEditorialIndex(query: string, limit = 10): EditorialSearchEntry[] {
  const index = getEditorialSearchIndex()
  const cleaned = normalizeSearchPhrase(query)
  if (!cleaned) {
    return index.slice(0, limit)
  }

  const rawTokens = cleaned.split(/\s+/).filter(Boolean)
  const meaningfulTokens = rawTokens.filter(token => !SEARCH_STOP_WORDS.has(token))
  const activeTokens = meaningfulTokens.length > 0 ? meaningfulTokens : rawTokens

  // Compute natural-language intent boosts per path
  const pathIntentBoost = new Map<string, number>()
  for (const rule of INTENT_BOOST_RULES) {
    if (rule.patterns.some(p => cleaned.includes(p))) {
      rule.targetPaths.forEach((targetPath, idx) => {
        const tierBoost = Math.max(10, rule.boost - idx * 6)
        const prev = pathIntentBoost.get(targetPath) || 0
        if (tierBoost > prev) {
          pathIntentBoost.set(targetPath, tierBoost)
        }
      })
    }
  }

  const scored: Array<{ entry: EditorialSearchEntry; score: number }> = []

  for (const entry of index) {
    const titleLower = normalizeSearchPhrase(entry.title)
    const regionLower = normalizeSearchPhrase(entry.region)
    const summaryLower = normalizeSearchPhrase(entry.summary)
    const keywordList = entry.keywords.map(k => normalizeSearchPhrase(k))
    const keywordJoined = keywordList.join(' ')
    const haystack = `${titleLower} ${regionLower} ${summaryLower} ${keywordJoined} ${normalizeSearchPhrase(entry.kind)}`

    const intentBoost = pathIntentBoost.get(entry.path) || 0
    let matchedTokenCount = 0
    let tokenScore = 0

    for (const token of activeTokens) {
      if (!haystack.includes(token)) {
        continue
      }
      matchedTokenCount += 1
      if (titleLower.includes(token)) tokenScore += 7
      if (keywordList.includes(token)) tokenScore += 8
      else if (keywordJoined.includes(token)) tokenScore += 4
      if (regionLower.includes(token)) tokenScore += 3
      if (summaryLower.includes(token)) tokenScore += 1
    }

    const allTokensMatched = matchedTokenCount === activeTokens.length
    const enoughPartialTokens =
      activeTokens.length >= 2 && matchedTokenCount >= Math.ceil(activeTokens.length * 0.6)

    if (!allTokensMatched && !enoughPartialTokens && intentBoost === 0) {
      continue
    }

    let score = (entry.priorityBoost || 1) + tokenScore + intentBoost
    if (allTokensMatched) {
      score += 10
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
    AIRPORTS_INDEX_TRIP_STACK,
    ...AIRPORT_SUMMARIES.map(toAirportTripStackItem),
    ...getAllItineraries().map(item => item.tripStack),
    ...getAllLandmarks().map(item => item.tripStack),
    ...getAllStays().map(toStayTripStackItem),
    ...getAllGuides().map(toGuideTripStackItem),
    ...getAllDailyCities().map(toCityTripStackItem),
  ]
}
