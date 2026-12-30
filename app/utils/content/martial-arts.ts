import rawMartialArtsSites from '~/data/martial-arts-heritage.json'
import type { BilingualCardItem } from '~/utils/content/taxi-cards'
import type { FaqSchemaItem } from '~/utils/seo'
import type { TripStackItem } from '~/utils/trip-stack'

export interface MartialArtsSiteEntry {
  id: string
  index: string
  name: string
  chineseName: string
  province: string
  coordinates: string
  lineage: string
  founded: string
  architecturalFocus: string
  railGateway: string
  stationZh: string
  visa240h: string
  idealStay: string
  ticketSummary: string
  summary: string
  fieldTip: string
  pairedRoutePath: string
  pairedRouteLabel: string
}

export interface MartialArtsComparisonRow {
  dimension: string
  shaolin: string
  wudang: string
}

export const MARTIAL_ARTS_PATH = '/culture/shaolin-wudang-kung-fu-guide/'

export const MARTIAL_ARTS_TRIP_STACK: TripStackItem = {
  path: MARTIAL_ARTS_PATH,
  title: 'Shaolin, Wudang & Martial Arts Mountains Guide',
  category: 'landmark',
  region: 'Henan · Hubei · Sichuan · Guangdong',
  summary: 'Independent rail & architecture guide to Shaolin Temple, Wudang Mountain, Mount Emei, and Foshan—all 4 cleared for 240h transit.',
}

const MARTIAL_ARTS_SITES: readonly MartialArtsSiteEntry[] = rawMartialArtsSites as MartialArtsSiteEntry[]

export const SHAOLIN_VS_WUDANG_COMPARISON: readonly MartialArtsComparisonRow[] = [
  {
    dimension: 'Philosophical Lineage',
    shaolin: 'Chan (Zen) Buddhism — direct, explosive external strikes, staff, and acrobatics.',
    wudang: 'Taoism — soft, circular internal energy (Wudang Tai Chi, Bagua, sword forms).',
  },
  {
    dimension: 'Architectural Highlight',
    shaolin: 'Pagoda Forest (240+ Tang–Qing brick stupas) & Sanhuangzhai cliff walk.',
    wudang: 'Ming Yongle imperial cliff monasteries (1416 Bronze Golden Hall, Nanyan & Zixiao Palaces).',
  },
  {
    dimension: 'High-Speed Rail Effort',
    shaolin: 'HSR to Luoyang Longmen (1h 25m from Xi’an) + 1h 15m–1h 45m road transfer.',
    wudang: 'Direct HSR to Wudangshan West Station + 25–40m Bus 301 or taxi to mountain gate.',
  },
  {
    dimension: 'Crowd & Atmosphere',
    shaolin: 'High daytime bus crowds around main gate; quiet once you hike Sanhuangzhai.',
    wudang: 'Spread across a 1,612 m mountain network; tranquil early mornings if sleeping near Nanyan.',
  },
  {
    dimension: 'Recommended Time',
    shaolin: '1 full day from Luoyang (easy insert between Beijing and Xi’an).',
    wudang: '2 full days / 2 nights (best pace for summit cableway + downhill Sacred Trail).',
  },
  {
    dimension: '240-Hour Transit Status',
    shaolin: 'Henan is within the permitted 240-hour transit area.',
    wudang: 'Hubei is within the permitted 240-hour transit area.',
  },
] as const

export const MARTIAL_ARTS_BILINGUAL_CARDS: readonly BilingualCardItem[] = [
  {
    id: 'ma-shaolin-gate',
    badge: 'Shaolin Gate',
    englishTitle: 'Songshan Shaolin Temple Official Visitor Center (Dengfeng)',
    chineseMain: '嵩山少林寺景区游客中心',
    pinyin: 'Sōngshān Shàolínsì Jǐngqū Yóukè Zhōngxīn',
    chinesePhrase: '师傅您好，请直接送我去嵩山少林寺官方游客中心正门，不去私人武校或烧香点，谢谢！',
    englishPhrase: 'Please take me straight to the official Songshan Shaolin Temple Visitor Center—no private detour stops, thank you.',
    caution: 'Keep your ticket receipt handy; the daytime martial arts hall show and Pagoda Forest are included in standard admission.',
  },
  {
    id: 'ma-wudang-hsr',
    badge: 'Wudang HSR',
    englishTitle: 'Wudangshan West High-Speed Rail Station (NOT Old Wudangshan)',
    chineseMain: '武当山西站（高铁站）',
    pinyin: 'Wǔdāngshān Xīzhàn (Gāotiězhàn)',
    chinesePhrase: '师傅您好，我要坐高铁，请送我去武当山西站进站口（不是老武当山站），谢谢！',
    englishPhrase: 'I am catching a high-speed train—please take me to Wudangshan West HSR Station, not the old railway station.',
    caution: 'Wudangshan West sits ~12 km from the mountain gate (25–35 min by taxi or 40 min by Bus 301).',
  },
  {
    id: 'ma-wudang-gate',
    badge: 'Wudang Gate',
    englishTitle: 'Wudang Mountain Scenic Area Main Visitor Center',
    chineseMain: '武当山风景区游客中心',
    pinyin: 'Wǔdāngshān Fēngjǐngqū Yóukè Zhōngxīn',
    chinesePhrase: '师傅您好，请送我去武当山景区山门游客中心买票坐景区大巴，谢谢！',
    englishPhrase: 'Please take me to the Wudang Mountain Main Visitor Center to buy tickets and board the park shuttle bus.',
    caution: 'Private vehicles cannot drive up Wudang Mountain; all visitors transfer to compulsory eco-shuttle buses here.',
  },
  {
    id: 'ma-foshan-zumiao',
    badge: 'Wing Chun Hub',
    englishTitle: 'Foshan Ancestral Temple (Ip Man & Wong Fei-hung Halls)',
    chineseMain: '佛山祖庙（叶问堂 / 黄飞鸿纪念馆）',
    pinyin: 'Fóshān Zǔmiào (Yèwèn Táng)',
    chinesePhrase: '师傅您好，请送我去佛山祖庙正门（叶问堂这边），谢谢！',
    englishPhrase: 'Please take me to the main entrance of Foshan Ancestral Temple (Ip Man Hall side), thank you.',
    caution: 'Directly reachable from downtown Guangzhou via the Guangfo Metro Line to Zumiao Station (Exit D).',
  },
] as const

export const MARTIAL_ARTS_FAQS: FaqSchemaItem[] = [
  {
    question: 'Should first-time visitors choose Shaolin Temple or Wudang Mountain if they only have time for one?',
    answer:
      'Choose Shaolin Temple if you are already traveling between Beijing and Xi’an via Luoyang and want an efficient one-day cultural stop combining Longmen Grottoes, the 240+ brick tombs of the Pagoda Forest, and a live hard-style kung fu demonstration. Choose Wudang Mountain if you have two nights to spare, love mountain architecture linked to Beijing’s Forbidden City, and want misty dawn Taoist courtyards with direct high-speed rail access to Wudangshan West Station.',
  },
  {
    question: 'Are Shaolin Temple, Wudang Mountain, Mount Emei, and Foshan all eligible under China’s 240-hour visa-free transit?',
    answer:
      'Yes. Henan (Shaolin Temple), Hubei (Wudang Mountain), and Guangdong (Foshan) all lie within the permitted province-wide 240-hour transit area, while Mount Emei lies inside Leshan Prefecture, one of Sichuan’s 11 designated 240-hour cities. Always verify current permitted ports and cross-provincial rules against official National Immigration Administration (NIA) updates before booking.',
  },
  {
    question: 'Can foreign travelers book a genuine short-term Kung Fu or Tai Chi class at Shaolin or Wudang?',
    answer:
      'Yes, with realistic expectations. Serious academy training around Dengfeng (Shaolin) and Wudangshan Town typically runs from one week to several months with daily conditioning, basic forms, and Mandarin/English instruction. For half-day or one-day visitors, arrange a reputable local academy trial session through your hotel or verified operator rather than buying roadside "monk photo" packages outside the temple gate.',
  },
  {
    question: 'How physically demanding is Wudang Mountain, and can I avoid climbing 3.5 hours of stairs?',
    answer:
      'Wudang’s compulsory green eco-shuttles handle the steep mountain switchbacks up to both Nanyan and Qiongtai. From Qiongtai, a 10-minute cable car lifts you almost to the 1,612 m Golden Summit, leaving roughly 20–30 minutes of stone steps to the gilded bronze hall. Fit travelers can then hike downhill along the Ancient Sacred Trail toward Nanyan rather than climbing uphill for 3–3.5 hours.',
  },
  {
    question: 'How do I visit Shaolin Temple independently from Luoyang without getting overcharged or stranded?',
    answer:
      'Either take the morning public express bus (~20 CNY, ~1h 45m) from Luoyang Central Bus Station opposite Luoyang Railway Station—checking the final return bus cutoff around 17:00—or book a transparent round-trip DiDi / hotel car directly from Luoyang Longmen HSR Station (~1h 15m each way). Carry your passport for the 80 CNY official gate ticket and decline unofficial incense upsells.',
  },
]

export function getMartialArtsSites(): readonly MartialArtsSiteEntry[] {
  return MARTIAL_ARTS_SITES
}
