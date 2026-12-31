import { defineEventHandler, setHeader } from 'h3'
import { useRuntimeConfig } from '#imports'
import airportsData from '../../app/data/airports.json'
import group1Dossiers from '../../app/data/city-dossiers/group-1.json'
import group2Dossiers from '../../app/data/city-dossiers/group-2.json'
import group3Dossiers from '../../app/data/city-dossiers/group-3.json'
import group4Dossiers from '../../app/data/city-dossiers/group-4.json'
import guidesData from '../../app/data/guides.json'
import itinerariesData from '../../app/data/itineraries.json'
import landmarksData from '../../app/data/landmarks.json'
import staysData from '../../app/data/stays.json'

interface FeedItem {
  title: string
  path: string
  description: string
  category: string
  pubDate: string
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

const EXHIBIT_ITEMS: FeedItem[] = [
  {
    title: 'I’ve Just Landed in China — Airport Arrival & First 24h Guide',
    path: '/first-day/',
    description:
      'Step-by-step China landing guide for Beijing PEK/PKX, Shanghai PVG, Guangzhou CAN, Chengdu TFU, Xi’an XIY & HK rail: metro QR, taxis, Wi-Fi & 12367 help.',
    category: 'Arrival Survival',
    pubDate: 'Wed, 30 Dec 2026 03:00:00 +0000',
  },
  {
    title: 'Offline Chinese Phrase Cards & Hotel Address PNG Generator',
    path: '/tools/chinese-phrase-cards/',
    description:
      'Create custom Chinese hotel driver cards or pick verified airport, rail, peanut allergy & celiac cards—export crisp 1080×1440 PNGs for offline use in China.',
    category: 'Travel Tools',
    pubDate: 'Wed, 30 Dec 2026 02:30:00 +0000',
  },
  {
    title: 'Shaolin, Wudang & China’s Martial Arts Mountains — Guide',
    path: '/culture/shaolin-wudang-kung-fu-guide/',
    description:
      'Independent rail guide to Shaolin Temple, Wudang Mountain, Mount Emei, and Foshan—with Ming architecture, 240h visa rules, show times, and Chinese cards.',
    category: 'Culture & Landmarks',
    pubDate: 'Tue, 29 Dec 2026 10:00:00 +0000',
  },
  {
    title: '20 Underrated Chinese Cities by High-Speed Rail — Atlas',
    path: '/cities/underrated-china-cities/',
    description:
      'Explore 20 underrated Chinese cities reachable by rail—from Jingdezhen and Quanzhou to Datong, Dali, and Chongqing—with HSR times and 240h visa rules.',
    category: 'Cities & Stays',
    pubDate: 'Tue, 29 Dec 2026 09:00:00 +0000',
  },
  {
    title: 'Chinese Siheyuan Courtyard & Dou-Gong Timber Exhibit',
    path: '/exhibits/chinese-courtyard-anatomy/',
    description:
      'Inspect Beijing’s traditional Siheyuan courtyard plan and interlocking nail-free Dou-Gong timber brackets in an interactive SVG architectural diagram.',
    category: 'Interactive Exhibits',
    pubDate: 'Mon, 28 Dec 2026 09:00:00 +0000',
  },
  {
    title: 'China Travel Budget & Rail Fare Estimator — Exhibit',
    path: '/exhibits/china-trip-budget-estimator/',
    description:
      'Estimate daily China travel costs in CNY and USD across mid-range, boutique, and luxury tiers—comparing bullet train classes, room sharing, and museum fees.',
    category: 'Interactive Exhibits',
    pubDate: 'Mon, 28 Dec 2026 08:30:00 +0000',
  },
  {
    title: 'China 12-Month Climate & Holiday Crowd Planner Exhibit',
    path: '/exhibits/china-climate-calendar/',
    description:
      'Compare monthly temperatures, rainfall, visibility, and Golden Week crowd spikes across Beijing, Xi’an, Zhangjiajie, Guilin, and Shanghai in interactive SVG.',
    category: 'Interactive Exhibits',
    pubDate: 'Mon, 28 Dec 2026 08:00:00 +0000',
  },
  {
    title: 'Terracotta Army Excavation Vaults — Formation & Route Exhibit',
    path: '/exhibits/terracotta-vaults/',
    description:
      'Explore Xi’an’s Terracotta Army Pits 1, 2, 3, and Lishan Bronze Chariots in an interactive SVG cutaway showing Qin battle units and 08:30 anti-crowd order.',
    category: 'Interactive Exhibits',
    pubDate: 'Mon, 28 Dec 2026 07:30:00 +0000',
  },
  {
    title: 'China High-Speed Rail Corridor — Elevation & Speed Exhibit',
    path: '/exhibits/china-rail-corridor/',
    description:
      'Scrub China’s 2,100 km north-to-south bullet train corridor from Beijing to Hong Kong in an interactive SVG terrain profile comparing rail vs flight legs.',
    category: 'Interactive Exhibits',
    pubDate: 'Mon, 28 Dec 2026 07:00:00 +0000',
  },
  {
    title: 'Forbidden City Central Axis — Interactive Architectural Exhibit',
    path: '/exhibits/forbidden-city-axis/',
    description:
      'Scrub Beijing’s 1,450-meter Forbidden City south-to-north axis in an interactive SVG plan and elevation exhibit with gate strategy, timing, and essay.',
    category: 'Interactive Exhibits',
    pubDate: 'Mon, 28 Dec 2026 06:30:00 +0000',
  },
]

export default defineEventHandler((event) => {
  const config = useRuntimeConfig()
  const siteUrl = (config.public.siteUrl || 'https://chinawaybook.com').replace(/\/+$/, '')
  const siteName = config.public.siteName || 'ChinaWaybook'

  const items: FeedItem[] = [
    ...EXHIBIT_ITEMS,
    ...itinerariesData.itineraries.map(item => ({
      title: item.seo.title,
      path: item.path,
      description: item.seo.description,
      category: 'Itineraries',
      pubDate: 'Mon, 28 Dec 2026 06:00:00 +0000',
    })),
    ...guidesData.map(item => ({
      title: item.title,
      path: item.path,
      description: item.description,
      category: 'Field Guides',
      pubDate: new Date(`${item.dateModified}T05:00:00Z`).toUTCString(),
    })),
    ...staysData.map(item => ({
      title: item.title,
      path: item.path,
      description: item.description,
      category: 'Cities & Stays',
      pubDate: 'Mon, 28 Dec 2026 04:00:00 +0000',
    })),
    ...landmarksData.landmarks.map(item => ({
      title: item.seo.title,
      path: item.path,
      description: item.seo.description,
      category: 'Culture & Landmarks',
      pubDate: 'Mon, 28 Dec 2026 03:00:00 +0000',
    })),
    ...[...group1Dossiers, ...group2Dossiers, ...group3Dossiers, ...group4Dossiers].map(city => ({
      title: city.seoTitle,
      path: `/cities/${city.id}/`,
      description: city.seoDescription,
      category: 'Regional City Guides',
      pubDate: 'Wed, 30 Dec 2026 08:00:00 +0000',
    })),
    {
      title: 'China Arrival Airports & Transfer Guides (11 Hubs + HK Rail)',
      path: '/airports/',
      description:
        'Compare 11 major Chinese international airports (PEK, PKX, PVG, SHA, CAN, SZX, TFU, CKG, HGH, XIY, KMG): express rail fares, cutoffs, night buses & taxi cards.',
      category: 'Arrival Airports',
      pubDate: 'Thu, 31 Dec 2026 06:00:00 +0000',
    },
    ...airportsData.map(airport => ({
      title: airport.seoTitle,
      path: `/airports/${airport.slug}/`,
      description: airport.seoDescription,
      category: 'Arrival Airports',
      pubDate: 'Thu, 31 Dec 2026 06:00:00 +0000',
    })),
  ]

  const xmlItems = items
    .map((item) => {
      const link = `${siteUrl}${item.path}`
      return [
        '    <item>',
        `      <title>${escapeXml(item.title)}</title>`,
        `      <link>${escapeXml(link)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
        `      <category>${escapeXml(item.category)}</category>`,
        `      <pubDate>${escapeXml(item.pubDate)}</pubDate>`,
        `      <description>${escapeXml(item.description)}</description>`,
        '    </item>',
      ].join('\n')
    })
    .join('\n')

  const rss = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    `    <title>${escapeXml(siteName)} — China Travel, Geography &amp; Field Guides</title>`,
    `    <link>${escapeXml(`${siteUrl}/`)}</link>`,
    `    <atom:link href="${escapeXml(`${siteUrl}/rss.xml`)}" rel="self" type="application/rss+xml" />`,
    '    <description>Independent English-language digital magazine and practical field guide to China travel, geography, architecture, high-speed rail, and living culture.</description>',
    '    <language>en-us</language>',
    '    <lastBuildDate>Wed, 30 Dec 2026 08:00:00 +0000</lastBuildDate>',
    xmlItems,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n')

  setHeader(event, 'Content-Type', 'application/rss+xml; charset=utf-8')
  return rss
})
