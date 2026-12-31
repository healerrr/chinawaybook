export interface StationReleaseHint {
  id: string
  stationEn: string
  stationZh: string
  typicalWindowUtc8: string
  note: string
}

export interface RailReleaseCalculation {
  travelDateIso: string
  travelDateHuman: string
  saleDateIso: string
  saleDateHuman: string
  daysBeforeTravel: number
  inclusiveWindowDays: number
  station: StationReleaseHint
  official12306Url: string
}

export const OFFICIAL_12306_EN_URL = 'https://www.12306.cn/en/'
export const OFFICIAL_12306_HELP_URL = 'https://help.12306.cn/cms/answer/h5/001531826595438842083440b580b2e0'

export const STATION_RELEASE_HINTS: readonly StationReleaseHint[] = [
  {
    id: 'beijing-west',
    stationEn: 'Beijing West (Xi’an / Chengdu / Guilin)',
    stationZh: '北京西站',
    typicalWindowUtc8: '08:00 UTC+8',
    note: 'Primary departure hub for Xi’an North, Luoyang, and southbound trunk lines.',
  },
  {
    id: 'beijing-south',
    stationEn: 'Beijing South (Shanghai / Nanjing / Hangzhou)',
    stationZh: '北京南站',
    typicalWindowUtc8: '12:30 UTC+8',
    note: 'Primary 350 km/h Fuxing terminus for Shanghai Hongqiao and eastern China.',
  },
  {
    id: 'shanghai-hongqiao',
    stationEn: 'Shanghai Hongqiao (Beijing / Xi’an / Suzhou / Hangzhou)',
    stationZh: '上海虹桥站',
    typicalWindowUtc8: '13:30 UTC+8',
    note: 'Main western-side high-speed rail terminal linked to Metro Lines 2 & 10.',
  },
  {
    id: 'xian-north',
    stationEn: 'Xi’an North (Beijing / Chengdu / Shanghai / Luoyang)',
    stationZh: '西安北站',
    typicalWindowUtc8: '16:00 UTC+8',
    note: 'Handles virtually all G- and D-series high-speed trains serving Xi’an.',
  },
  {
    id: 'chengdu-east',
    stationEn: 'Chengdu East (Xi’an / Chongqing / Guilin / Leshan)',
    stationZh: '成都东站',
    typicalWindowUtc8: '16:00 UTC+8',
    note: 'Primary Sichuan high-speed rail hub on Metro Line 2.',
  },
  {
    id: 'guilin-yangshuo',
    stationEn: 'Guilin North / West & Yangshuo Station',
    stationZh: '桂林北 / 桂林西 / 阳朔站',
    typicalWindowUtc8: '17:00 UTC+8',
    note: 'Confirm your exact Guilin station (North, West, or Yangshuo in Xingping) before booking.',
  },
  {
    id: 'zhangjiajie-west',
    stationEn: 'Zhangjiajie West (Changsha / Fenghuang / Guilin)',
    stationZh: '张家界西站',
    typicalWindowUtc8: '14:00 UTC+8',
    note: 'Serves Wulingyuan (35–45 min by taxi) and Fenghuang Ancient Town (55 min rail).',
  },
] as const

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const
const WEEKDAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const
const ONE_DAY_MS = 24 * 60 * 60 * 1000

function pad2(n: number): string {
  return String(n).padStart(2, '0')
}

function formatHumanDate(utcMs: number): string {
  const d = new Date(utcMs)
  return `${WEEKDAY_NAMES[d.getUTCDay()]}, ${MONTH_NAMES[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`
}

function formatIsoDate(utcMs: number): string {
  const d = new Date(utcMs)
  return `${d.getUTCFullYear()}-${pad2(d.getUTCMonth() + 1)}-${pad2(d.getUTCDate())}`
}

/**
 * China Railway 12306 standard advance booking window is 15 days INCLUSIVE of the travel date,
 * meaning tickets generally go on sale 14 calendar days before your travel date (China Standard Time, UTC+8).
 */
export function calculate12306ReleaseDate(
  travelDateIso: string,
  stationId: string = 'beijing-west',
): RailReleaseCalculation | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(travelDateIso.trim())
  if (!match) {
    return null
  }
  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  const travelUtcMs = Date.UTC(year, month - 1, day)
  const check = new Date(travelUtcMs)
  if (
    check.getUTCFullYear() !== year
    || check.getUTCMonth() !== month - 1
    || check.getUTCDate() !== day
  ) {
    return null
  }

  const daysBeforeTravel = 14
  const saleUtcMs = travelUtcMs - daysBeforeTravel * ONE_DAY_MS
  const station = STATION_RELEASE_HINTS.find(s => s.id === stationId) || STATION_RELEASE_HINTS[0]!

  return {
    travelDateIso: formatIsoDate(travelUtcMs),
    travelDateHuman: formatHumanDate(travelUtcMs),
    saleDateIso: formatIsoDate(saleUtcMs),
    saleDateHuman: formatHumanDate(saleUtcMs),
    daysBeforeTravel,
    inclusiveWindowDays: 15,
    station,
    official12306Url: OFFICIAL_12306_EN_URL,
  }
}
