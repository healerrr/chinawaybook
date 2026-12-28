import type { FaqSchemaItem } from '~/utils/seo'

export type ClimateRegionId = 'beijing' | 'xian' | 'zhangjiajie' | 'guilin' | 'shanghai'

export interface ClimateCityReading {
  regionId: ClimateRegionId
  city: string
  highC: number
  lowC: number
  rainMm: number
  condition: string
}

export interface ClimateMonthProfile {
  monthIndex: number // 0 = Jan ... 11 = Dec
  shortLabel: string
  fullName: string
  svgX: number
  suitabilityScore: number // 0..100
  verdict: 'Prime Window' | 'Recommended' | 'Mixed / Humid' | 'Cold & Quiet' | 'Holiday Surge'
  crowdLevel: 'Low' | 'Moderate' | 'High' | 'Extreme Peak'
  holidayAlert: string | null
  editorialTake: string
  cities: Record<ClimateRegionId, ClimateCityReading>
}

export interface ClimateEssaySection {
  id: string
  eyebrow: string
  heading: string
  paragraphs: string[]
}

export const CLIMATE_REGION_META: Record<ClimateRegionId, { label: string; color: string; strokeDash?: string }> = {
  beijing: { label: 'Beijing', color: '#9E2F26' },
  xian: { label: 'Xi’an', color: '#181A1B', strokeDash: '5 3' },
  zhangjiajie: { label: 'Zhangjiajie', color: '#264540' },
  guilin: { label: 'Guilin', color: '#5A7B6F', strokeDash: '3 3' },
  shanghai: { label: 'Shanghai', color: '#8C6D46' },
}

export const CLIMATE_REGION_ORDER: readonly ClimateRegionId[] = [
  'beijing',
  'xian',
  'zhangjiajie',
  'guilin',
  'shanghai',
]

export const CHINA_CLIMATE_MONTHS: readonly ClimateMonthProfile[] = [
  {
    monthIndex: 0,
    shortLabel: 'JAN',
    fullName: 'January',
    svgX: 90,
    suitabilityScore: 54,
    verdict: 'Cold & Quiet',
    crowdLevel: 'Low',
    holidayAlert: 'Pre-Spring Festival Chunyun begins late month',
    editorialTake: 'Crisp blue skies and empty palace courtyards in Beijing and Xi’an; cold mornings reward winter layers.',
    cities: {
      beijing: { regionId: 'beijing', city: 'Beijing', highC: 2, lowC: -8, rainMm: 3, condition: 'Cold, dry & bright' },
      xian: { regionId: 'xian', city: 'Xi’an', highC: 5, lowC: -3, rainMm: 7, condition: 'Chilly & quiet' },
      zhangjiajie: { regionId: 'zhangjiajie', city: 'Zhangjiajie', highC: 9, lowC: 2, rainMm: 45, condition: 'Frosty ridges' },
      guilin: { regionId: 'guilin', city: 'Guilin', highC: 12, lowC: 5, rainMm: 62, condition: 'Cool misty river' },
      shanghai: { regionId: 'shanghai', city: 'Shanghai', highC: 9, lowC: 2, rainMm: 52, condition: 'Damp cool & calm' },
    },
  },
  {
    monthIndex: 1,
    shortLabel: 'FEB',
    fullName: 'February',
    svgX: 164,
    suitabilityScore: 46,
    verdict: 'Holiday Surge',
    crowdLevel: 'Extreme Peak',
    holidayAlert: 'Spring Festival (Lunar New Year) — severe intercity rail demand',
    editorialTake: 'Festive temple fairs and lanterns, but intercity bullet trains sell out rapidly; stay anchored in one city during peak week.',
    cities: {
      beijing: { regionId: 'beijing', city: 'Beijing', highC: 6, lowC: -5, rainMm: 5, condition: 'Dry cold, crisp sun' },
      xian: { regionId: 'xian', city: 'Xi’an', highC: 9, lowC: 0, rainMm: 10, condition: 'Cool & lantern-lit' },
      zhangjiajie: { regionId: 'zhangjiajie', city: 'Zhangjiajie', highC: 11, lowC: 4, rainMm: 58, condition: 'Misty snow risk' },
      guilin: { regionId: 'guilin', city: 'Guilin', highC: 14, lowC: 7, rainMm: 95, condition: 'Cool drizzle' },
      shanghai: { regionId: 'shanghai', city: 'Shanghai', highC: 11, lowC: 4, rainMm: 64, condition: 'Crisp & festive' },
    },
  },
  {
    monthIndex: 2,
    shortLabel: 'MAR',
    fullName: 'March',
    svgX: 238,
    suitabilityScore: 76,
    verdict: 'Recommended',
    crowdLevel: 'Moderate',
    holidayAlert: null,
    editorialTake: 'Early spring thaw with plum blossoms in Shanghai and mild Xi’an walking weather before peak April hotel pricing.',
    cities: {
      beijing: { regionId: 'beijing', city: 'Beijing', highC: 13, lowC: 1, rainMm: 9, condition: 'Mild & breezy' },
      xian: { regionId: 'xian', city: 'Xi’an', highC: 15, lowC: 5, rainMm: 24, condition: 'Pleasant spring' },
      zhangjiajie: { regionId: 'zhangjiajie', city: 'Zhangjiajie', highC: 16, lowC: 8, rainMm: 105, condition: 'Green mist & showers' },
      guilin: { regionId: 'guilin', city: 'Guilin', highC: 18, lowC: 11, rainMm: 142, condition: 'Soft ink-wash rain' },
      shanghai: { regionId: 'shanghai', city: 'Shanghai', highC: 15, lowC: 7, rainMm: 98, condition: 'Blossoms & mild' },
    },
  },
  {
    monthIndex: 3,
    shortLabel: 'APR',
    fullName: 'April',
    svgX: 312,
    suitabilityScore: 93,
    verdict: 'Prime Window',
    crowdLevel: 'Moderate',
    holidayAlert: 'Qingming 3-day weekend (Apr 4–6)',
    editorialTake: 'One of the two finest months across all five hubs: crisp 20°C walking days in the north and vivid green karst valleys in the south.',
    cities: {
      beijing: { regionId: 'beijing', city: 'Beijing', highC: 21, lowC: 8, rainMm: 22, condition: 'Ideal walking sun' },
      xian: { regionId: 'xian', city: 'Xi’an', highC: 22, lowC: 10, rainMm: 45, condition: 'Warm spring clear' },
      zhangjiajie: { regionId: 'zhangjiajie', city: 'Zhangjiajie', highC: 22, lowC: 13, rainMm: 148, condition: 'Lush peaks & fog' },
      guilin: { regionId: 'guilin', city: 'Guilin', highC: 23, lowC: 16, rainMm: 220, condition: 'High river, lush' },
      shanghai: { regionId: 'shanghai', city: 'Shanghai', highC: 20, lowC: 12, rainMm: 102, condition: 'Crisp & comfortable' },
    },
  },
  {
    monthIndex: 4,
    shortLabel: 'MAY',
    fullName: 'May',
    svgX: 386,
    suitabilityScore: 84,
    verdict: 'Prime Window',
    crowdLevel: 'High',
    holidayAlert: 'Labor Day Holiday (May 1–5) — strictly avoid first week',
    editorialTake: 'From May 7 onward, daylight stretches past 19:00 with warm dry northern air and full Li River water levels.',
    cities: {
      beijing: { regionId: 'beijing', city: 'Beijing', highC: 27, lowC: 14, rainMm: 35, condition: 'Warm dry & sunny' },
      xian: { regionId: 'xian', city: 'Xi’an', highC: 27, lowC: 15, rainMm: 58, condition: 'Warm early summer' },
      zhangjiajie: { regionId: 'zhangjiajie', city: 'Zhangjiajie', highC: 26, lowC: 17, rainMm: 195, condition: 'Warm showers' },
      guilin: { regionId: 'guilin', city: 'Guilin', highC: 27, lowC: 20, rainMm: 325, condition: 'Peak rain showers' },
      shanghai: { regionId: 'shanghai', city: 'Shanghai', highC: 25, lowC: 17, rainMm: 112, condition: 'Warm & pleasant' },
    },
  },
  {
    monthIndex: 5,
    shortLabel: 'JUN',
    fullName: 'June',
    svgX: 460,
    suitabilityScore: 62,
    verdict: 'Mixed / Humid',
    crowdLevel: 'Moderate',
    holidayAlert: 'Dragon Boat Festival (3-day weekend)',
    editorialTake: 'Meiyu plum rains peak in Guilin and Shanghai while Beijing stays hot and mostly sunny; pack breathable linen and rain shells.',
    cities: {
      beijing: { regionId: 'beijing', city: 'Beijing', highC: 31, lowC: 19, rainMm: 76, condition: 'Hot bright sun' },
      xian: { regionId: 'xian', city: 'Xi’an', highC: 32, lowC: 20, rainMm: 62, condition: 'Hot dry afternoons' },
      zhangjiajie: { regionId: 'zhangjiajie', city: 'Zhangjiajie', highC: 30, lowC: 21, rainMm: 228, condition: 'Humid & cloud sea' },
      guilin: { regionId: 'guilin', city: 'Guilin', highC: 31, lowC: 24, rainMm: 365, condition: 'Heaviest rain month' },
      shanghai: { regionId: 'shanghai', city: 'Shanghai', highC: 28, lowC: 21, rainMm: 185, condition: 'Plum rain humid' },
    },
  },
  {
    monthIndex: 6,
    shortLabel: 'JUL',
    fullName: 'July',
    svgX: 534,
    suitabilityScore: 55,
    verdict: 'Mixed / Humid',
    crowdLevel: 'High',
    holidayAlert: 'Domestic summer school holidays begin early July',
    editorialTake: 'Peak summer heat and family museum crowds nationwide; start every landmark at 08:30 opening and retreat indoors midday.',
    cities: {
      beijing: { regionId: 'beijing', city: 'Beijing', highC: 32, lowC: 22, rainMm: 175, condition: 'Hot & summer storms' },
      xian: { regionId: 'xian', city: 'Xi’an', highC: 33, lowC: 23, rainMm: 95, condition: 'Very warm midday' },
      zhangjiajie: { regionId: 'zhangjiajie', city: 'Zhangjiajie', highC: 33, lowC: 24, rainMm: 170, condition: 'Shaded ridges cooler' },
      guilin: { regionId: 'guilin', city: 'Guilin', highC: 33, lowC: 25, rainMm: 205, condition: 'Hot, dramatic clouds' },
      shanghai: { regionId: 'shanghai', city: 'Shanghai', highC: 33, lowC: 26, rainMm: 155, condition: 'Hot & humid' },
    },
  },
  {
    monthIndex: 7,
    shortLabel: 'AUG',
    fullName: 'August',
    svgX: 608,
    suitabilityScore: 58,
    verdict: 'Mixed / Humid',
    crowdLevel: 'High',
    holidayAlert: 'School summer vacation peak through Aug 25',
    editorialTake: 'Still warm across all five hubs, though Guilin rainfall drops sharply and crowds ease noticeably in the final week.',
    cities: {
      beijing: { regionId: 'beijing', city: 'Beijing', highC: 30, lowC: 21, rainMm: 145, condition: 'Warm, late-day rain' },
      xian: { regionId: 'xian', city: 'Xi’an', highC: 31, lowC: 22, rainMm: 88, condition: 'Warm & tapering' },
      zhangjiajie: { regionId: 'zhangjiajie', city: 'Zhangjiajie', highC: 32, lowC: 23, rainMm: 140, condition: 'Clearer late month' },
      guilin: { regionId: 'guilin', city: 'Guilin', highC: 33, lowC: 25, rainMm: 165, condition: 'Bright karst light' },
      shanghai: { regionId: 'shanghai', city: 'Shanghai', highC: 32, lowC: 25, rainMm: 170, condition: 'Warm, typhoon watch' },
    },
  },
  {
    monthIndex: 8,
    shortLabel: 'SEP',
    fullName: 'September',
    svgX: 682,
    suitabilityScore: 91,
    verdict: 'Prime Window',
    crowdLevel: 'Moderate',
    holidayAlert: 'Mid-Autumn Festival (3-day weekend)',
    editorialTake: 'Heat breaks cleanly after school resumes; mid-to-late September offers crisp air, clear mountain horizons, and calm queues.',
    cities: {
      beijing: { regionId: 'beijing', city: 'Beijing', highC: 26, lowC: 15, rainMm: 48, condition: 'Crisp blue autumn' },
      xian: { regionId: 'xian', city: 'Xi’an', highC: 25, lowC: 16, rainMm: 92, condition: 'Mild early autumn' },
      zhangjiajie: { regionId: 'zhangjiajie', city: 'Zhangjiajie', highC: 27, lowC: 19, rainMm: 88, condition: 'Clear ridge views' },
      guilin: { regionId: 'guilin', city: 'Guilin', highC: 30, lowC: 22, rainMm: 78, condition: 'Dry calm river' },
      shanghai: { regionId: 'shanghai', city: 'Shanghai', highC: 28, lowC: 21, rainMm: 120, condition: 'Warm & easing' },
    },
  },
  {
    monthIndex: 9,
    shortLabel: 'OCT',
    fullName: 'October',
    svgX: 756,
    suitabilityScore: 96,
    verdict: 'Prime Window',
    crowdLevel: 'Extreme Peak',
    holidayAlert: 'National Day Golden Week (Oct 1–7) — travel Oct 9–31 instead',
    editorialTake: 'Avoid Oct 1–7 strictly; Oct 9–31 is China’s peak architectural and landscape window with golden foliage and dry skies nationwide.',
    cities: {
      beijing: { regionId: 'beijing', city: 'Beijing', highC: 19, lowC: 8, rainMm: 22, condition: 'Golden ginkgo sun' },
      xian: { regionId: 'xian', city: 'Xi’an', highC: 19, lowC: 10, rainMm: 52, condition: 'Crisp & clear' },
      zhangjiajie: { regionId: 'zhangjiajie', city: 'Zhangjiajie', highC: 22, lowC: 14, rainMm: 82, condition: 'Highest summit clarity' },
      guilin: { regionId: 'guilin', city: 'Guilin', highC: 26, lowC: 17, rainMm: 72, condition: 'Mirror karst water' },
      shanghai: { regionId: 'shanghai', city: 'Shanghai', highC: 23, lowC: 16, rainMm: 62, condition: 'Osmanthus autumn' },
    },
  },
  {
    monthIndex: 10,
    shortLabel: 'NOV',
    fullName: 'November',
    svgX: 830,
    suitabilityScore: 85,
    verdict: 'Recommended',
    crowdLevel: 'Low',
    holidayAlert: null,
    editorialTake: 'Quiet shoulder goldmine: late autumn foliage lingers in Beijing and Shanghai while Guilin stays comfortably mild at 20°C.',
    cities: {
      beijing: { regionId: 'beijing', city: 'Beijing', highC: 10, lowC: 0, rainMm: 9, condition: 'Cool, dry & clear' },
      xian: { regionId: 'xian', city: 'Xi’an', highC: 13, lowC: 4, rainMm: 26, condition: 'Crisp & uncrowded' },
      zhangjiajie: { regionId: 'zhangjiajie', city: 'Zhangjiajie', highC: 16, lowC: 9, rainMm: 64, condition: 'Autumn ridges' },
      guilin: { regionId: 'guilin', city: 'Guilin', highC: 20, lowC: 12, rainMm: 68, condition: 'Mild & serene' },
      shanghai: { regionId: 'shanghai', city: 'Shanghai', highC: 17, lowC: 10, rainMm: 56, condition: 'Plane-tree gold' },
    },
  },
  {
    monthIndex: 11,
    shortLabel: 'DEC',
    fullName: 'December',
    svgX: 904,
    suitabilityScore: 60,
    verdict: 'Cold & Quiet',
    crowdLevel: 'Low',
    holidayAlert: null,
    editorialTake: 'Lowest museum crowds and hotel prices of the year; low winter sunlight flatters palace brickwork and Shanghai cafés.',
    cities: {
      beijing: { regionId: 'beijing', city: 'Beijing', highC: 4, lowC: -6, rainMm: 3, condition: 'Cold clear winter' },
      xian: { regionId: 'xian', city: 'Xi’an', highC: 7, lowC: -2, rainMm: 8, condition: 'Dry & calm' },
      zhangjiajie: { regionId: 'zhangjiajie', city: 'Zhangjiajie', highC: 11, lowC: 4, rainMm: 38, condition: 'Crisp quiet mist' },
      guilin: { regionId: 'guilin', city: 'Guilin', highC: 15, lowC: 7, rainMm: 46, condition: 'Cool clear karst' },
      shanghai: { regionId: 'shanghai', city: 'Shanghai', highC: 11, lowC: 4, rainMm: 44, condition: 'Quiet galleries' },
    },
  },
]

export function clampMonthIndex(index: number): number {
  if (!Number.isFinite(index)) return 9
  return Math.max(0, Math.min(11, Math.round(index)))
}

export function getClimateMonth(index: number): ClimateMonthProfile {
  return CHINA_CLIMATE_MONTHS[clampMonthIndex(index)]!
}

export function getTempPolylinePoints(
  regionId: ClimateRegionId,
  baselineY = 286,
  maxHeightPx = 190,
  minTempC = -5,
  maxTempC = 38,
): string {
  const span = maxTempC - minTempC
  return CHINA_CLIMATE_MONTHS.map((m) => {
    const val = m.cities[regionId].highC
    const norm = Math.max(0, Math.min(1, (val - minTempC) / span))
    const y = Math.round((baselineY - norm * maxHeightPx) * 10) / 10
    return `${m.svgX},${y}`
  }).join(' ')
}

export function getRainBarHeight(rainMm: number, maxHeightPx = 180, maxRainMm = 380): number {
  const norm = Math.max(0, Math.min(1, rainMm / maxRainMm))
  return Math.round(norm * maxHeightPx * 10) / 10
}

export const CHINA_CLIMATE_EXHIBIT_ESSAY: readonly ClimateEssaySection[] = [
  {
    id: 'continental-north-vs-subtropical-south',
    eyebrow: '01 · READING THE TEMPERATURE CURVES',
    heading: 'Why One Suitcase Must Bridge Fifteen Degrees of Latitude',
    paragraphs: [
      'Scrubbing across the five temperature curves above illustrates a geographic truth many first-time travelers miss: Beijing and Guilin rarely inhabit the same season at the same time. Separated by 1,800 kilometers and the Qinling mountain wall, northern China follows a sharp continental cycle while Guangxi remains subtropical year-round.',
      'In late October or early April, afternoon highs hover around a comfortable 19–21°C in Beijing and Xi’an while Guilin sits near 23–26°C—warm enough for open-deck river cruising without tropical exhaustion. That narrow overlap explains why April–May and September–November score above 90 on our multi-city corridor index.',
      'In January or December, by contrast, Beijing dips below freezing overnight while Guilin and Yangshuo hold pleasant 12–15°C afternoons. Packing one compressible down mid-layer over breathable merino basics solves the entire north-to-south swing in a single carry-on suitcase.',
    ],
  },
  {
    id: 'plum-rain-and-karst-mist',
    eyebrow: '02 · MONSOON & VISIBILITY PATTERNS',
    heading: 'Understanding Southern Plum Rain Versus Northern Dry Air',
    paragraphs: [
      'Switch the interactive diagram to the Rainfall & Holiday Peaks layer to watch precipitation jump sharply across Guilin, Zhangjiajie, and Shanghai during May and June. Known across East Asia as Meiyu (plum rain), this stationary weather front feeds the lush emerald foliage of southern China.',
      'Light southern rain rarely spoils a trip; in fact, soft morning mist wrapping the limestone spires around Xingping or drifting between Zhangjiajie’s quartz pillars produces the quiet atmospheric depth prized by landscape photographers. The operational risk is sustained heavy downpours in June, which can occasionally raise Li River water levels or pause bamboo rafts for half a day.',
      'By September and October, rainfall across Guangxi and Hunan drops by nearly seventy percent compared with June, producing calm glass-like water reflections along the Li River and the highest clear-sky probability atop Zhangjiajie’s 1,074-meter plateaus.',
    ],
  },
  {
    id: 'holiday-crowd-discipline',
    eyebrow: '03 · THE TWO BLACKOUT WEEKS',
    heading: 'How Domestic Holiday Spikes Reshape Rail and Museum Access',
    paragraphs: [
      'Weather is only half the planning equation in China—domestic holiday calendars exert an even larger impact on comfort. Notice the three cinnabar-shaded columns inside the exhibit marking Spring Festival (February), Labor Day (May 1–5), and National Day Golden Week (October 1–7).',
      'During National Day Golden Week alone, hundreds of millions of domestic trips move simultaneously across China’s railway network. Intercity Fuxing seats sell out seconds after release, Forbidden City tickets vanish instantly, and mountain lift queues stretch past two hours.',
      'Shifting an autumn departure by just eight days—from October 2 to October 10—transforms the entire experience: the weather actually becomes crisper, ginkgo leaves begin turning gold along Beijing’s hutongs, hotel rates fall back to normal bands, and rail seats become easy to secure.',
    ],
  },
  {
    id: 'winter-underrated-window',
    eyebrow: '04 · OFF-PEAK CULTURAL TRAVEL',
    heading: 'Why November and December Reward Architecture & Museum Visitors',
    paragraphs: [
      'Travelers anchored to cultural cities—particularly the 7-day Beijing, Xi’an, and Shanghai express triangle—should not overlook November and early December. Outside Lunar New Year, late autumn and early winter bring the quietest galleries and easiest high-speed rail availability of the year.',
      'Beijing’s winter air is cold but intensely bright, casting crisp low-angle sunlight across the Forbidden City’s white marble balustrades and glazed ochre eaves. Indoor heating runs reliably across every northern hotel, museum, and Fuxing train carriage.',
      'In Shanghai, sycamore leaves carpet the Former French Concession throughout late November at 15–17°C, making unhurried walking between cafés, Art Deco lane houses, and Suzhou gardens effortless without peak-season crowds.',
    ],
  },
]

export const CHINA_CLIMATE_EXHIBIT_FAQS: readonly FaqSchemaItem[] = [
  {
    question: 'Which month scores highest overall for visiting Beijing, Xi’an, Zhangjiajie, Guilin, and Shanghai together?',
    answer:
      'Mid-to-late October (strictly after October 7 Golden Week ends) scores highest overall at 96/100—combining dry crisp northern weather, clear mountain sightlines in Zhangjiajie, calm mirror-like Li River reflections, and pleasant Shanghai autumn temperatures.',
  },
  {
    question: 'Is mid-April better than mid-October for China?',
    answer:
      'Both are outstanding. Mid-April (93/100) brings spring blossoms, longer warming days, and higher Li River water levels, while mid-October (96/100) has markedly less rain across Guilin and Zhangjiajie and golden autumn foliage in Beijing.',
  },
  {
    question: 'How bad are crowds right after October 7 or May 5?',
    answer:
      'Crowd levels drop dramatically within 24 to 48 hours of the holiday ending as domestic travelers return to work and school. Arriving on October 9 or May 7 captures prime seasonal weather with normal hotel rates and smooth rail availability.',
  },
  {
    question: 'What is the rainiest month in Guilin and Zhangjiajie?',
    answer:
      'June is the peak rainfall month for both Guilin (~365 mm average) and Zhangjiajie (~228 mm average), followed closely by May. If visiting in late spring, keep two nights in each nature hub so you have flexibility between clear and misty mornings.',
  },
  {
    question: 'Do Chinese museums and high-speed trains operate normally in winter?',
    answer:
      'Yes. High-speed rail runs reliably year-round, and major monuments including the Forbidden City, Terracotta Army, and Shanghai museums stay open on standard schedules (closed Mondays for most museums; seasonal closing time shifts 30 minutes earlier in winter).',
  },
]

export function countClimateExhibitEssayWords(): number {
  const text = CHINA_CLIMATE_EXHIBIT_ESSAY
    .flatMap(section => [section.heading, ...section.paragraphs])
    .join(' ')
  return text.trim().split(/\s+/).filter(Boolean).length
}
