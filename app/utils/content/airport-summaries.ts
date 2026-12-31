import type { TripStackItem } from '~/utils/trip-stack'

export type AirportSlug =
  | 'shanghai-pudong'
  | 'shanghai-hongqiao'
  | 'beijing-capital'
  | 'beijing-daxing'
  | 'guangzhou-baiyun'
  | 'chengdu-tianfu'
  | 'shenzhen-baoan'
  | 'chongqing-jiangbei'
  | 'hangzhou-xiaoshan'
  | 'xian-xianyang'
  | 'kunming-changshui'

export type AirportRegionGroup = 'North China' | 'East China' | 'South China' | 'Southwest & Northwest'

export interface AirportSummary {
  slug: AirportSlug
  code: string
  city: string
  citySlug: string
  name: string
  shortName: string
  chineseName: string
  regionGroup: AirportRegionGroup
  province: string
  path: string
  distanceKm: string
  fastestRailShort: string
  railFareShort: string
  railCutoff: string
  taxiRange: string
  nightOptionShort: string
  stayGuidePath: string
  siblingAirportSlug?: AirportSlug
  keywords: readonly string[]
}

export const AIRPORTS_INDEX_PATH = '/airports/'

export const AIRPORT_SUMMARIES: readonly AirportSummary[] = [
  {
    slug: 'beijing-capital',
    code: 'PEK',
    city: 'Beijing',
    citySlug: 'beijing',
    name: 'Beijing Capital International Airport',
    shortName: 'Beijing Capital (PEK)',
    chineseName: '北京首都国际机场',
    regionGroup: 'North China',
    province: 'Beijing Municipality',
    path: '/airports/beijing-capital/',
    distanceKm: '28 km NE',
    fastestRailShort: 'Capital Airport Express (25–30 min)',
    railFareShort: '¥25',
    railCutoff: '~22:30–23:10',
    taxiRange: '¥110–150',
    nightOptionShort: 'Night Shuttle Bus · 24/7 Metered Taxi',
    stayGuidePath: '/stays/beijing-where-to-stay/',
    siblingAirportSlug: 'beijing-daxing',
    keywords: ['pek', 'beijing capital', 'capital airport', 't2', 't3', 'dongzhimen', 'beixinqiao', 'beijing airport', 'capital vs daxing'],
  },
  {
    slug: 'beijing-daxing',
    code: 'PKX',
    city: 'Beijing',
    citySlug: 'beijing',
    name: 'Beijing Daxing International Airport',
    shortName: 'Beijing Daxing (PKX)',
    chineseName: '北京大兴国际机场',
    regionGroup: 'North China',
    province: 'Beijing Municipality',
    path: '/airports/beijing-daxing/',
    distanceKm: '46 km S',
    fastestRailShort: 'Daxing Airport Express (19 min to Caoqiao)',
    railFareShort: '¥35',
    railCutoff: '~23:00',
    taxiRange: '¥180–230',
    nightOptionShort: 'Night Airport Bus · Intercity Rail · 24/7 Taxi',
    stayGuidePath: '/stays/beijing-where-to-stay/',
    siblingAirportSlug: 'beijing-capital',
    keywords: ['pkx', 'daxing', 'beijing daxing', 'caoqiao', 'starfish', 'beijing airport', 'pek vs pkx', 'capital vs daxing'],
  },
  {
    slug: 'shanghai-pudong',
    code: 'PVG',
    city: 'Shanghai',
    citySlug: 'shanghai',
    name: 'Shanghai Pudong International Airport',
    shortName: 'Shanghai Pudong (PVG)',
    chineseName: '上海浦东国际机场',
    regionGroup: 'East China',
    province: 'Shanghai Municipality',
    path: '/airports/shanghai-pudong/',
    distanceKm: '42 km E',
    fastestRailShort: 'Metro Line 2 / Maglev / Airport Link',
    railFareShort: '¥7–50',
    railCutoff: '~21:42–22:30',
    taxiRange: '¥180–240',
    nightOptionShort: 'Night Bus 守航夜宵线 (23:00–Last Flight)',
    stayGuidePath: '/stays/shanghai-where-to-stay/',
    siblingAirportSlug: 'shanghai-hongqiao',
    keywords: ['pvg', 'pudong', 'shanghai pudong', 'maglev', 'line 2', 'airport link', '守航夜宵线', 'shanghai airport midnight', 'pvg to downtown'],
  },
  {
    slug: 'shanghai-hongqiao',
    code: 'SHA',
    city: 'Shanghai',
    citySlug: 'shanghai',
    name: 'Shanghai Hongqiao International Airport',
    shortName: 'Shanghai Hongqiao (SHA)',
    chineseName: '上海虹桥国际机场',
    regionGroup: 'East China',
    province: 'Shanghai Municipality',
    path: '/airports/shanghai-hongqiao/',
    distanceKm: '15 km W',
    fastestRailShort: 'Metro Lines 2 & 10 (25–35 min)',
    railFareShort: '¥4–6',
    railCutoff: '~22:30–23:00',
    taxiRange: '¥60–90',
    nightOptionShort: 'Night Bus 316/320 · 24/7 Metered Taxi',
    stayGuidePath: '/stays/shanghai-where-to-stay/',
    siblingAirportSlug: 'shanghai-pudong',
    keywords: ['sha', 'hongqiao', 'shanghai hongqiao', 'hongqiao rail', 'line 10', 'suzhou train', 'hangzhou train', 'pvg vs sha'],
  },
  {
    slug: 'hangzhou-xiaoshan',
    code: 'HGH',
    city: 'Hangzhou',
    citySlug: 'hangzhou',
    name: 'Hangzhou Xiaoshan International Airport',
    shortName: 'Hangzhou Xiaoshan (HGH)',
    chineseName: '杭州萧山国际机场',
    regionGroup: 'East China',
    province: 'Zhejiang Province',
    path: '/airports/hangzhou-xiaoshan/',
    distanceKm: '30 km E',
    fastestRailShort: 'Metro Line 19 Airport Express (35–42 min)',
    railFareShort: '¥7–9',
    railCutoff: '~23:15',
    taxiRange: '¥100–140',
    nightOptionShort: 'Airport Express Night Bus · 24/7 Taxi',
    stayGuidePath: '/cities/hangzhou/',
    keywords: ['hgh', 'hangzhou', 'xiaoshan', 'hangzhou airport', 'west lake', 'line 19', 'line 1', 'line 7'],
  },
  {
    slug: 'guangzhou-baiyun',
    code: 'CAN',
    city: 'Guangzhou',
    citySlug: 'guangzhou',
    name: 'Guangzhou Baiyun International Airport',
    shortName: 'Guangzhou Baiyun (CAN)',
    chineseName: '广州白云国际机场',
    regionGroup: 'South China',
    province: 'Guangdong Province',
    path: '/airports/guangzhou-baiyun/',
    distanceKm: '32 km N',
    fastestRailShort: 'Metro Line 3 Direct (40–48 min)',
    railFareShort: '¥7–8',
    railCutoff: '~23:15',
    taxiRange: '¥120–160',
    nightOptionShort: 'Airport Express Night Buses · 24/7 Taxi',
    stayGuidePath: '/cities/',
    siblingAirportSlug: 'shenzhen-baoan',
    keywords: ['can', 'baiyun', 'guangzhou', 'guangzhou airport', 'line 3', 'canton', 'guangzhou south'],
  },
  {
    slug: 'shenzhen-baoan',
    code: 'SZX',
    city: 'Shenzhen',
    citySlug: 'shenzhen',
    name: 'Shenzhen Bao’an International Airport',
    shortName: 'Shenzhen Bao’an (SZX)',
    chineseName: '深圳宝安国际机场',
    regionGroup: 'South China',
    province: 'Guangdong Province',
    path: '/airports/shenzhen-baoan/',
    distanceKm: '34 km NW',
    fastestRailShort: 'Metro Line 11 Airport Express (32 min to Futian)',
    railFareShort: '¥7',
    railCutoff: '~23:30–00:00',
    taxiRange: '¥110–150',
    nightOptionShort: 'Night Airport Bus A1/A4 · 24/7 Taxi',
    stayGuidePath: '/cities/',
    siblingAirportSlug: 'guangzhou-baiyun',
    keywords: ['szx', 'baoan', 'shenzhen', 'shenzhen airport', 'line 11', 'futian', 'hong kong ferry', 'shekou'],
  },
  {
    slug: 'chengdu-tianfu',
    code: 'TFU',
    city: 'Chengdu',
    citySlug: 'chengdu',
    name: 'Chengdu Tianfu International Airport',
    shortName: 'Chengdu Tianfu (TFU)',
    chineseName: '成都天府国际机场',
    regionGroup: 'Southwest & Northwest',
    province: 'Sichuan Province',
    path: '/airports/chengdu-tianfu/',
    distanceKm: '65 km SE',
    fastestRailShort: 'Metro Line 18 Express (35–42 min to South Stn)',
    railFareShort: '¥11',
    railCutoff: '~23:30',
    taxiRange: '¥190–250',
    nightOptionShort: '24/7 Airport Bus Line 1 to Chunxi Rd (¥25)',
    stayGuidePath: '/stays/chengdu-where-to-stay/',
    siblingAirportSlug: 'chongqing-jiangbei',
    keywords: ['tfu', 'tianfu', 'chengdu', 'chengdu airport', 'line 18', 'chunxi', 'ctu vs tfu', 'shuangliu'],
  },
  {
    slug: 'chongqing-jiangbei',
    code: 'CKG',
    city: 'Chongqing',
    citySlug: 'chongqing',
    name: 'Chongqing Jiangbei International Airport',
    shortName: 'Chongqing Jiangbei (CKG)',
    chineseName: '重庆江北国际机场',
    regionGroup: 'Southwest & Northwest',
    province: 'Chongqing Municipality',
    path: '/airports/chongqing-jiangbei/',
    distanceKm: '23 km NE',
    fastestRailShort: 'CRT Line 10 Express / Line 3 (35–45 min)',
    railFareShort: '¥5–7',
    railCutoff: '~23:00',
    taxiRange: '¥65–95',
    nightOptionShort: 'Airport Express K01 Night Bus · 24/7 Taxi',
    stayGuidePath: '/cities/chongqing/',
    siblingAirportSlug: 'chengdu-tianfu',
    keywords: ['ckg', 'jiangbei', 'chongqing', 'chongqing airport', 'line 10', 'line 3', 'jiefangbei', 't3'],
  },
  {
    slug: 'xian-xianyang',
    code: 'XIY',
    city: 'Xi’an',
    citySlug: 'xian',
    name: 'Xi’an Xianyang International Airport',
    shortName: 'Xi’an Xianyang (XIY)',
    chineseName: '西安咸阳国际机场',
    regionGroup: 'Southwest & Northwest',
    province: 'Shaanxi Province',
    path: '/airports/xian-xianyang/',
    distanceKm: '37 km NW',
    fastestRailShort: 'Metro Line 14 to Xi’an North HSR (33 min)',
    railFareShort: '¥7–8',
    railCutoff: '~22:20',
    taxiRange: '¥110–150',
    nightOptionShort: 'Bell Tower Night Shuttle · 24/7 Taxi',
    stayGuidePath: '/stays/xian-where-to-stay/',
    keywords: ['xiy', 'xianyang', 'xian', 'xian airport', 'line 14', 'xian north', 'bell tower', 'terracotta'],
  },
  {
    slug: 'kunming-changshui',
    code: 'KMG',
    city: 'Kunming',
    citySlug: 'kunming',
    name: 'Kunming Changshui International Airport',
    shortName: 'Kunming Changshui (KMG)',
    chineseName: '昆明长水国际机场',
    regionGroup: 'Southwest & Northwest',
    province: 'Yunnan Province',
    path: '/airports/kunming-changshui/',
    distanceKm: '25 km NE',
    fastestRailShort: 'Metro Line 6 Direct to Tangzixiang (30–35 min)',
    railFareShort: '¥6',
    railCutoff: '~23:00',
    taxiRange: '¥85–120',
    nightOptionShort: 'Airport Express Bus Line 919/A · 24/7 Taxi',
    stayGuidePath: '/cities/dali/',
    keywords: ['kmg', 'changshui', 'kunming', 'kunming airport', 'yunnan', 'line 6', 'dali', 'lijiang', 'laos train'],
  },
] as const

export const AIRPORT_REGION_GROUPS: readonly AirportRegionGroup[] = [
  'North China',
  'East China',
  'South China',
  'Southwest & Northwest',
] as const

export function getAllAirportSummaries(): readonly AirportSummary[] {
  return AIRPORT_SUMMARIES
}

export function getAirportSummaryBySlug(slug: string): AirportSummary | undefined {
  return AIRPORT_SUMMARIES.find(item => item.slug === slug)
}

export function toAirportTripStackItem(summary: AirportSummary): TripStackItem {
  return {
    path: summary.path,
    title: `${summary.shortName} Transfer Guide`,
    category: 'guide',
    region: `${summary.city} · ${summary.code} · 240h Port`,
    summary: `${summary.fastestRailShort} (${summary.railFareShort}); taxi ${summary.taxiRange}. ${summary.nightOptionShort}.`,
  }
}

export const AIRPORTS_INDEX_TRIP_STACK: TripStackItem = {
  path: AIRPORTS_INDEX_PATH,
  title: 'China Arrival Airports & Transfers Directory',
  category: 'guide',
  region: '11 International Airports + HK Rail Port',
  summary: 'Compare express rail, metro cutoffs, late-night buses, taxis, and 240h transit ports across 11 major Chinese airports.',
}
