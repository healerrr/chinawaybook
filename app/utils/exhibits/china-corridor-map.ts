export type CorridorFilterId = 'all' | '7d' | '10d' | '14d'

export interface ChinaCorridorHub {
  id: string
  name: string
  chinese: string
  region: string
  coordinates: string
  svgX: number
  svgY: number
  labelDx: number
  labelDy: number
  labelAnchor: 'start' | 'middle' | 'end'
  idealNights: string
  railSummary: string
  transit240h: string
  signatureHighlight: string
  routes: readonly Exclude<CorridorFilterId, 'all'>[]
  stayPath?: string
  landmarkPath?: string
  landmarkLabel?: string
}

export interface ChinaCorridorLeg {
  id: string
  from: string
  to: string
  mode: 'rail' | 'flight'
  duration: string
  routes: readonly Exclude<CorridorFilterId, 'all'>[]
}

export const CHINA_CORRIDOR_HUBS: readonly ChinaCorridorHub[] = [
  {
    id: 'beijing',
    name: 'Beijing',
    chinese: '北京',
    region: 'North China Plain',
    coordinates: '39.9°N · 116.4°E',
    svgX: 506,
    svgY: 112,
    labelDx: 14,
    labelDy: 4,
    labelAnchor: 'start',
    idealNights: '3 Nights',
    railSummary: '4h 25m HSR to Xi’an (Beijing West) · 4h 30m HSR to Shanghai (Beijing South)',
    transit240h: 'PEK & PKX approved 240h entry/exit ports',
    signatureHighlight: 'Forbidden City Central Axis, Mutianyu Great Wall, & Dongcheng Siheyuan hutongs.',
    routes: ['7d', '10d', '14d'],
    stayPath: '/stays/beijing-where-to-stay/',
    landmarkPath: '/landmarks/forbidden-city/',
    landmarkLabel: 'Forbidden City Dossier',
  },
  {
    id: 'xian',
    name: 'Xi’an',
    chinese: '西安',
    region: 'Loess Plateau · Shaanxi',
    coordinates: '34.3°N · 108.9°E',
    svgX: 356,
    svgY: 204,
    labelDx: -14,
    labelDy: -6,
    labelAnchor: 'end',
    idealNights: '2 Nights',
    railSummary: '4h 25m from Beijing · 3h 25m to Chengdu · 6h 15m to Shanghai',
    transit240h: 'Xi’an Xianyang (XIY) + full Shaanxi cross-province access',
    signatureHighlight: 'Terracotta Army Pits 1–3, Ming City Wall sunset bike loop, and Silk Road cuisine.',
    routes: ['7d', '10d', '14d'],
    stayPath: '/stays/xian-where-to-stay/',
    landmarkPath: '/landmarks/terracotta-army/',
    landmarkLabel: 'Terracotta Army Dossier',
  },
  {
    id: 'chengdu',
    name: 'Chengdu',
    chinese: '成都',
    region: 'Sichuan Basin',
    coordinates: '30.7°N · 104.1°E',
    svgX: 242,
    svgY: 274,
    labelDx: -14,
    labelDy: 4,
    labelAnchor: 'end',
    idealNights: '3 Nights',
    railSummary: '3h 25m HSR from Xi’an across Qinling tunnels · 6h 15m HSR to Guilin',
    transit240h: 'TFU & CTU approved ports (11 designated Sichuan cities)',
    signatureHighlight: '07:30 Giant Panda Base nurseries, bamboo-chair teahouses, and Sanxingdui bronzes.',
    routes: ['14d'],
    stayPath: '/stays/chengdu-where-to-stay/',
    landmarkPath: '/landmarks/chengdu-panda-base/',
    landmarkLabel: 'Giant Panda Base Guide',
  },
  {
    id: 'zhangjiajie',
    name: 'Zhangjiajie',
    chinese: '张家界',
    region: 'Wuling Mountains · Hunan',
    coordinates: '29.4°N · 110.5°E',
    svgX: 396,
    svgY: 300,
    labelDx: 14,
    labelDy: -4,
    labelAnchor: 'start',
    idealNights: '2 Nights',
    railSummary: '1h 35m flight from Xi’an (or 7.5h rail) · 6h HSR south to Guilin',
    transit240h: 'DYG & Changsha approved ports · province-wide Hunan travel',
    signatureHighlight: '3,000+ quartz-sandstone pillars, Bailong Cliff Elevator, and Golden Whip Stream.',
    routes: ['10d'],
    stayPath: '/stays/zhangjiajie-where-to-stay/',
    landmarkPath: '/landmarks/zhangjiajie/',
    landmarkLabel: 'Zhangjiajie Park Guide',
  },
  {
    id: 'guilin',
    name: 'Guilin & Yangshuo',
    chinese: '桂林 · 阳朔',
    region: 'Karst Basin · Guangxi',
    coordinates: '25.2°N · 110.3°E',
    svgX: 392,
    svgY: 382,
    labelDx: -14,
    labelDy: 6,
    labelAnchor: 'end',
    idealNights: '2–3 Nights',
    railSummary: '3h 10m direct HSR to Hong Kong West Kowloon · 2h 15m flight to Shanghai',
    transit240h: 'Guilin (incl. Yangshuo) among Guangxi’s 12 approved 240h cities',
    signatureHighlight: '83 km 4-star Li River karst cruise, Xingping 20-RMB bend, and Yulong cycling.',
    routes: ['10d', '14d'],
    stayPath: '/stays/guilin-yangshuo-where-to-stay/',
    landmarkPath: '/landmarks/li-river/',
    landmarkLabel: 'Li River Karst Guide',
  },
  {
    id: 'suzhou',
    name: 'Suzhou',
    chinese: '苏州',
    region: 'Jiangnan Canals · Jiangsu',
    coordinates: '31.3°N · 120.6°E',
    svgX: 590,
    svgY: 266,
    labelDx: -14,
    labelDy: -8,
    labelAnchor: 'end',
    idealNights: 'Day Trip / 1n',
    railSummary: '25 min G-train west of Shanghai Hongqiao (every 10–15 min)',
    transit240h: 'Full Jiangsu cross-province mobility paired with Shanghai PVG/SHA',
    signatureHighlight: 'Ming-era Humble Administrator’s Garden, I.M. Pei Suzhou Museum, and Pingjiang canals.',
    routes: ['7d', '14d'],
    stayPath: '/stays/shanghai-where-to-stay/',
    landmarkPath: '/landmarks/suzhou-classical-gardens/',
    landmarkLabel: 'Suzhou Gardens Guide',
  },
  {
    id: 'shanghai',
    name: 'Shanghai',
    chinese: '上海',
    region: 'Yangtze Delta · East China',
    coordinates: '31.2°N · 121.5°E',
    svgX: 626,
    svgY: 274,
    labelDx: 14,
    labelDy: 4,
    labelAnchor: 'start',
    idealNights: '2–3 Nights',
    railSummary: '4h 30m HSR to Beijing · 25 min to Suzhou · 6h 15m to Xi’an',
    transit240h: 'PVG & SHA international gateways with 24-province transit reach',
    signatureHighlight: 'Former French Concession plane-tree avenues, Art Deco Bund, and West Bund museums.',
    routes: ['7d', '14d'],
    stayPath: '/stays/shanghai-where-to-stay/',
    landmarkPath: '/landmarks/suzhou-classical-gardens/',
    landmarkLabel: '25-Min Suzhou Spur',
  },
  {
    id: 'hong-kong',
    name: 'Hong Kong Exit',
    chinese: '香港西九龙',
    region: 'Pearl River Delta · Third Region',
    coordinates: '22.3°N · 114.2°E',
    svgX: 472,
    svgY: 432,
    labelDx: 14,
    labelDy: 4,
    labelAnchor: 'start',
    idealNights: 'Onward Exit',
    railSummary: '3h 10m direct G-train from Guilin West to Hong Kong West Kowloon',
    transit240h: 'Counts as an approved third-region exit for 240-hour visa-free transit',
    signatureHighlight: 'Clean rail border clearance closing out the 10-day north-to-south corridor.',
    routes: ['10d'],
    landmarkPath: '/tools/240-hour-visa-free-checker/',
    landmarkLabel: '240-Hour Visa Calculator',
  },
] as const

export const CHINA_CORRIDOR_LEGS: readonly ChinaCorridorLeg[] = [
  { id: 'bj-xa', from: 'beijing', to: 'xian', mode: 'rail', duration: '4.5h HSR', routes: ['7d', '10d', '14d'] },
  { id: 'xa-cd', from: 'xian', to: 'chengdu', mode: 'rail', duration: '3.5h HSR', routes: ['14d'] },
  { id: 'xa-zjj', from: 'xian', to: 'zhangjiajie', mode: 'flight', duration: '1.6h Flight', routes: ['10d'] },
  { id: 'xa-sh', from: 'xian', to: 'shanghai', mode: 'rail', duration: '6.2h HSR', routes: ['7d'] },
  { id: 'cd-gl', from: 'chengdu', to: 'guilin', mode: 'rail', duration: '6.2h HSR', routes: ['14d'] },
  { id: 'zjj-gl', from: 'zhangjiajie', to: 'guilin', mode: 'rail', duration: '6.0h HSR', routes: ['10d'] },
  { id: 'gl-hk', from: 'guilin', to: 'hong-kong', mode: 'rail', duration: '3.2h HSR', routes: ['10d'] },
  { id: 'gl-sh', from: 'guilin', to: 'shanghai', mode: 'flight', duration: '2.2h Flight', routes: ['14d'] },
  { id: 'sz-sh', from: 'suzhou', to: 'shanghai', mode: 'rail', duration: '25m HSR', routes: ['7d', '14d'] },
] as const

export const CORRIDOR_FILTERS: readonly { id: CorridorFilterId; label: string; routePath?: string }[] = [
  { id: 'all', label: 'All 7 Hubs' },
  { id: '7d', label: '7-Day Express', routePath: '/itineraries/7-day-beijing-xian-shanghai/' },
  { id: '10d', label: '10-Day Classic', routePath: '/itineraries/10-day-classic-china/' },
  { id: '14d', label: '14-Day Grand Loop', routePath: '/itineraries/14-day-grand-china/' },
] as const

export function getHubById(id: string): ChinaCorridorHub {
  return CHINA_CORRIDOR_HUBS.find(hub => hub.id === id) || CHINA_CORRIDOR_HUBS[0]!
}

export function isLegActiveInFilter(leg: ChinaCorridorLeg, filter: CorridorFilterId): boolean {
  if (filter === 'all') {
    return true
  }
  return leg.routes.includes(filter)
}

export function isHubActiveInFilter(hub: ChinaCorridorHub, filter: CorridorFilterId): boolean {
  if (filter === 'all') {
    return true
  }
  return hub.routes.includes(filter)
}
