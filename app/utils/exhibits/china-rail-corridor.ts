import type { FaqSchemaItem } from '~/utils/seo'

export interface RailCorridorStation {
  id: string
  index: string
  city: string
  stationName: string
  chineseStation: string
  province: string
  latitude: string
  progressPct: number
  distanceKm: number
  elevationMeters: number
  terrainZone: string
  cruisingKmh: number
  cumulativeRailHours: number
  svgX: number
  legFromPrev: string
  fareSecondClassUsd: number
  flightAlternativeHours: string
  transferNote: string
  landscapeHighlight: string
  chimeFrequencyHz: number
}

export interface RailTerrainPoint {
  progressPct: number
  svgX: number
  elevationMeters: number
  label?: string
}

export interface InterpolatedRailState {
  progressPct: number
  distanceKm: number
  elevationMeters: number
  cruisingKmh: number
  cumulativeRailHours: number
  markerX: number
  nearestStation: RailCorridorStation
  activeLeg: {
    from: RailCorridorStation
    to: RailCorridorStation
  }
}

export interface RailEssaySection {
  id: string
  eyebrow: string
  heading: string
  paragraphs: string[]
}

export const RAIL_TOTAL_DISTANCE_KM = 2120
export const RAIL_SVG_MIN_X = 78
export const RAIL_SVG_MAX_X = 918

export const CHINA_RAIL_CORRIDOR_STATIONS: readonly RailCorridorStation[] = [
  {
    id: 'beijing-west',
    index: '01',
    city: 'Beijing',
    stationName: 'Beijing West Railway Station',
    chineseStation: '北京西站',
    province: 'Beijing Municipality',
    latitude: '39.89°N',
    progressPct: 0,
    distanceKm: 0,
    elevationMeters: 52,
    terrainZone: 'North China Alluvial Plain',
    cruisingKmh: 350,
    cumulativeRailHours: 0,
    svgX: 78,
    legFromPrev: 'Corridor Origin · PEK / PKX Arrival',
    fareSecondClassUsd: 0,
    flightAlternativeHours: 'Origin hub',
    transferNote: 'Direct access on Beijing Subway Lines 7 and 9; arrive 50 minutes prior for passport security screening.',
    landscapeHighlight: 'Flat northern plains, winter wheat fields, and the eastern foothills of the Taihang Mountains.',
    chimeFrequencyHz: 392.0,
  },
  {
    id: 'xian-north',
    index: '02',
    city: 'Xi’an',
    stationName: 'Xi’an North Railway Station',
    chineseStation: '西安北站',
    province: 'Shaanxi Province',
    latitude: '34.38°N',
    progressPct: 33,
    distanceKm: 1080,
    elevationMeters: 398,
    terrainZone: 'Guanzhong Loess Basin',
    cruisingKmh: 300,
    cumulativeRailHours: 4.4,
    svgX: 355,
    legFromPrev: '1,080 km · Direct Fuxing G-Train (4h 25m)',
    fareSecondClassUsd: 82,
    flightAlternativeHours: '2h 10m flight (+3h airport buffer = ~5h door-to-door)',
    transferNote: 'Metro Line 2 runs straight south from the station basement to Bell Tower and South Gate in 30 minutes.',
    landscapeHighlight: 'Crossing the Yellow River bridge at Zhengzhou before climbing onto yellow-earth loess terraces.',
    chimeFrequencyHz: 440.0,
  },
  {
    id: 'zhangjiajie-west',
    index: '03',
    city: 'Zhangjiajie',
    stationName: 'Zhangjiajie West Station',
    chineseStation: '张家界西站',
    province: 'Hunan Province',
    latitude: '29.18°N',
    progressPct: 60,
    distanceKm: 1490,
    elevationMeters: 245,
    terrainZone: 'Wuling Quartz-Sandstone Mountains',
    cruisingKmh: 250,
    cumulativeRailHours: 11.4,
    svgX: 582,
    legFromPrev: '1-Transfer Mountain Rail (~7h) OR 1h 40m Flight XIY→DYG',
    fareSecondClassUsd: 84,
    flightAlternativeHours: '1h 40m nonstop flight (saves ~5 hours across Qinling & Wuling ridges)',
    transferNote: 'Located 35–40 minutes by taxi or direct shuttle bus from Wulingyuan East Gate hotels.',
    landscapeHighlight: 'Long bridge-and-tunnel sequences piercing the Qinling barrier (1,350 m crest) and western Hunan gorges.',
    chimeFrequencyHz: 493.88,
  },
  {
    id: 'guilin-north',
    index: '04',
    city: 'Guilin & Yangshuo',
    stationName: 'Guilin North / West & Yangshuo',
    chineseStation: '桂林北 / 桂林西 / 阳朔站',
    province: 'Guangxi Zhuang AR',
    latitude: '25.33°N',
    progressPct: 82,
    distanceKm: 1810,
    elevationMeters: 158,
    terrainZone: 'Guangxi Tower-Karst Basin',
    cruisingKmh: 250,
    cumulativeRailHours: 17.2,
    svgX: 767,
    legFromPrev: '5h 45m HSR via Changsha South or Huaihua South',
    fareSecondClassUsd: 55,
    flightAlternativeHours: 'No direct nonstop flights; rail is cleaner and faster',
    transferNote: 'Guilin has three stations; verify whether your ticket uses Guilin North, Guilin West, or Yangshuo (in Xingping).',
    landscapeHighlight: 'Subtropical bamboo valleys opening abruptly into conical limestone tower-karst spires.',
    chimeFrequencyHz: 523.25,
  },
  {
    id: 'hong-kong-west-kowloon',
    index: '05',
    city: 'Hong Kong',
    stationName: 'Hong Kong West Kowloon Station',
    chineseStation: '香港西九龙站',
    province: 'Hong Kong SAR (Third-Region Exit)',
    latitude: '22.30°N',
    progressPct: 100,
    distanceKm: 2120,
    elevationMeters: 14,
    terrainZone: 'Pearl River Delta Coast',
    cruisingKmh: 280,
    cumulativeRailHours: 20.4,
    svgX: 918,
    legFromPrev: '3h 10m Direct Cross-Border G-Train',
    fareSecondClassUsd: 53,
    flightAlternativeHours: '2h 10m rail to Guangzhou + onward flight',
    transferNote: 'Co-located immigration inside West Kowloon clears Mainland exit + Hong Kong entry cleanly for 240h TWOV compliance.',
    landscapeHighlight: 'Descent across the Pearl River estuary viaducts into Kowloon’s harborfront terminus.',
    chimeFrequencyHz: 587.33,
  },
]

// High-resolution terrain elevation profile between Beijing Plain and Kowloon Harbor
export const CHINA_RAIL_TERRAIN_PROFILE: readonly RailTerrainPoint[] = [
  { progressPct: 0, svgX: 78, elevationMeters: 52, label: 'North China Plain' },
  { progressPct: 14, svgX: 196, elevationMeters: 120 },
  { progressPct: 24, svgX: 280, elevationMeters: 260, label: 'Yellow River' },
  { progressPct: 33, svgX: 355, elevationMeters: 398, label: 'Xi’an Basin' },
  { progressPct: 44, svgX: 448, elevationMeters: 1350, label: 'Qinling Pass (1,350 m)' },
  { progressPct: 52, svgX: 515, elevationMeters: 620 },
  { progressPct: 60, svgX: 582, elevationMeters: 245, label: 'Wuling Gorges' },
  { progressPct: 71, svgX: 674, elevationMeters: 490, label: 'Hunan Ridge' },
  { progressPct: 82, svgX: 767, elevationMeters: 158, label: 'Karst Basin' },
  { progressPct: 91, svgX: 842, elevationMeters: 95 },
  { progressPct: 100, svgX: 918, elevationMeters: 14, label: 'Victoria Harbour' },
]

export function clampRailProgress(value: number): number {
  if (!Number.isFinite(value)) return 0
  return Math.max(0, Math.min(100, value))
}

export function interpolateRailCorridor(rawProgressPct: number): InterpolatedRailState {
  const progressPct = clampRailProgress(rawProgressPct)
  const stations = CHINA_RAIL_CORRIDOR_STATIONS

  let legStart = stations[0]!
  let legEnd = stations[stations.length - 1]!

  for (let i = 0; i < stations.length - 1; i += 1) {
    const a = stations[i]!
    const b = stations[i + 1]!
    if (progressPct >= a.progressPct && progressPct <= b.progressPct) {
      legStart = a
      legEnd = b
      break
    }
  }

  const legSpan = legEnd.progressPct - legStart.progressPct
  const legT = legSpan > 0 ? (progressPct - legStart.progressPct) / legSpan : 0

  const distanceKm = Math.round(legStart.distanceKm + (legEnd.distanceKm - legStart.distanceKm) * legT)
  const cumulativeRailHours =
    Math.round((legStart.cumulativeRailHours + (legEnd.cumulativeRailHours - legStart.cumulativeRailHours) * legT) * 10) / 10
  const cruisingKmh = Math.round(legStart.cruisingKmh + (legEnd.cruisingKmh - legStart.cruisingKmh) * legT)
  const markerX = Math.round((legStart.svgX + (legEnd.svgX - legStart.svgX) * legT) * 10) / 10

  // Terrain elevation interpolation from high-res terrain samples
  let tStart = CHINA_RAIL_TERRAIN_PROFILE[0]!
  let tEnd = CHINA_RAIL_TERRAIN_PROFILE[CHINA_RAIL_TERRAIN_PROFILE.length - 1]!
  for (let i = 0; i < CHINA_RAIL_TERRAIN_PROFILE.length - 1; i += 1) {
    const a = CHINA_RAIL_TERRAIN_PROFILE[i]!
    const b = CHINA_RAIL_TERRAIN_PROFILE[i + 1]!
    if (progressPct >= a.progressPct && progressPct <= b.progressPct) {
      tStart = a
      tEnd = b
      break
    }
  }
  const tSpan = tEnd.progressPct - tStart.progressPct
  const tLocal = tSpan > 0 ? (progressPct - tStart.progressPct) / tSpan : 0
  const elevationMeters = Math.round(tStart.elevationMeters + (tEnd.elevationMeters - tStart.elevationMeters) * tLocal)

  let nearestStation = stations[0]!
  let minDelta = Math.abs(progressPct - nearestStation.progressPct)
  for (const st of stations) {
    const delta = Math.abs(progressPct - st.progressPct)
    if (delta < minDelta) {
      minDelta = delta
      nearestStation = st
    }
  }

  return {
    progressPct,
    distanceKm,
    elevationMeters,
    cruisingKmh,
    cumulativeRailHours,
    markerX,
    nearestStation,
    activeLeg: { from: legStart, to: legEnd },
  }
}

export function getRailTerrainPolygonPoints(baselineY = 300, maxHeightPx = 178, maxElevationM = 1500): string {
  const coords = CHINA_RAIL_TERRAIN_PROFILE.map((pt) => {
    const y = Math.round((baselineY - (pt.elevationMeters / maxElevationM) * maxHeightPx) * 10) / 10
    return `${pt.svgX},${y}`
  })
  return `${RAIL_SVG_MIN_X},${baselineY} ${coords.join(' ')} ${RAIL_SVG_MAX_X},${baselineY}`
}

export function getRailTerrainLinePoints(baselineY = 300, maxHeightPx = 178, maxElevationM = 1500): string {
  return CHINA_RAIL_TERRAIN_PROFILE.map((pt) => {
    const y = Math.round((baselineY - (pt.elevationMeters / maxElevationM) * maxHeightPx) * 10) / 10
    return `${pt.svgX},${y}`
  }).join(' ')
}

export const CHINA_RAIL_EXHIBIT_ESSAY: readonly RailEssaySection[] = [
  {
    id: 'why-elevation-dictates-speed',
    eyebrow: '01 · TOPOGRAPHY & RAIL PHYSICS',
    heading: 'Why China’s Bullet Trains Run at 350 km/h in the North and 250 km/h in the South',
    paragraphs: [
      'Travelers inspecting a flat wall map often assume every kilometer of China’s high-speed rail network runs at the same 350 km/h pace. Scrubbing the elevation cross-section above immediately reveals why real schedules diverge sharply once you leave Xi’an.',
      'Between Beijing West and Xi’an North, tracks arrow across the flat alluvial floor of the North China Plain and the broad Yellow River valley. Long straight viaducts allow Fuxing G-series trains to cruise steadily at 300–350 km/h, covering 1,080 kilometers in roughly four hours and twenty-five minutes.',
      'South of Xi’an, the Qinling Mountains form China’s historic climatic wall separating northern wheat country from southern rice basins. Trains plunge through continuous tunnel-and-bridge corridors across Shaanxi, Sichuan, and western Hunan where steeper gradients and tight radii cap line speeds around 200–250 km/h.',
    ],
  },
  {
    id: 'rail-vs-hybrid-flight',
    eyebrow: '02 · THE ONE LEG WORTH FLYING',
    heading: 'Comparing All-Rail Versus Hybrid Rail-Plus-Flight on the 10-Day Route',
    paragraphs: [
      'Toggle the Hybrid Rail + Flight layer in the exhibit to inspect the practical break-even point along the classic corridor. On Leg 1 (Beijing to Xi’an) and Leg 4 (Guilin to Hong Kong West Kowloon), city-center rail beats air travel on total door-to-door reliability, luggage ease, and weather resilience.',
      'Leg 2 (Xi’an to Zhangjiajie) is the clear exception. Because no direct north-to-south express track cuts straight over the Qinling-Daba mountain barrier yet, riding overland requires a connection at Chongqing or Changsha South and consumes roughly seven hours.',
      'Substituting a single 1-hour-40-minute morning domestic flight from Xi’an Xianyang (XIY) to Zhangjiajie Hehua (DYG) saves half a sightseeing day and costs roughly $80–$140—nearly identical to a combined rail fare—leaving the remaining legs seamlessly connected by bullet train.',
    ],
  },
  {
    id: 'multi-station-cities',
    eyebrow: '03 · STATION NAMES & PASSPORT GATES',
    heading: 'Avoiding Multi-Station Mistakes Across Beijing, Xi’an, and Guilin',
    paragraphs: [
      'Every major hub on this 2,120-kilometer spine operates multiple railway stations bearing cardinal directions—North, South, East, or West—that sit up to an hour apart across metropolitan traffic. Always verify the exact Chinese station characters on your e-ticket confirmation before hailing a taxi.',
      'Xi’an North and Beijing West connect directly into municipal subway trunks, making airport-style express transfers straightforward even with rolling suitcases. In Guilin, however, Guilin Station sits downtown while Guilin North, Guilin West, and Yangshuo Station (located near Xingping) serve different high-speed lines.',
      'Foreign travelers do not print paper rail tickets anywhere on this corridor. Once your passport is verified online via China Railway 12306 or Trip.com, scan your physical passport photo page directly at automated optical e-gates or the staffed manual lane at the right end of each check-in barrier.',
    ],
  },
  {
    id: 'hong-kong-west-kowloon-exit',
    eyebrow: '04 · 240-HOUR TRANSIT EXIT LOGIC',
    heading: 'Finishing at Hong Kong West Kowloon Without an Airport Transfer',
    paragraphs: [
      'Ending the 10-day corridor aboard the direct G-series train from Guilin West or Yangshuo to Hong Kong West Kowloon solves two logistics puzzles at once. First, it turns a 240-hour visa-free transit itinerary (Country A → Beijing → Guilin → Hong Kong) into a single continuous overland journey.',
      'Second, West Kowloon Station uses co-located border inspection: you ride directly into central Kowloon, clear Mainland China exit immigration on the basement concourse, step twenty meters across the yellow boundary line, and enter Hong Kong SAR in under thirty minutes.',
      'Remember to book cross-border West Kowloon tickets right as China Railway’s 15-day release window opens—especially for Friday through Sunday afternoon departures—because Hong Kong direct trains sell out noticeably faster than domestic mainland legs.',
    ],
  },
]

export const CHINA_RAIL_EXHIBIT_FAQS: readonly FaqSchemaItem[] = [
  {
    question: 'Which leg of the 10-day China corridor is fastest by bullet train versus flying?',
    answer:
      'Beijing West to Xi’an North (4h 25m) and Guilin/Yangshuo to Hong Kong West Kowloon (3h 10m) are both easier and more reliable by high-speed rail. Only Xi’an to Zhangjiajie is substantially faster by a 1h 40m nonstop flight.',
  },
  {
    question: 'How far in advance do China high-speed rail tickets go on sale?',
    answer:
      'China Railway 12306 releases official train inventory exactly 15 days before departure. Third-party English platforms like Trip.com allow earlier pre-reservations that automatically execute once the 15-day window opens.',
  },
  {
    question: 'Does riding the bullet train into Hong Kong West Kowloon count as an exit for 240-hour visa-free transit?',
    answer:
      'Yes. Hong Kong SAR qualifies as an onward third country or region for China’s 240-hour visa-free transit policy provided your inbound leg into Mainland China did not also depart directly from Hong Kong.',
  },
  {
    question: 'How early should foreign passport holders arrive at major high-speed rail stations?',
    answer:
      'Arrive 45 to 60 minutes before departure at mega-hubs like Beijing West and Xi’an North, and 35 to 45 minutes prior at smaller stations such as Zhangjiajie West or Yangshuo. Ticket gates close strictly 3 to 5 minutes before departure.',
  },
  {
    question: 'What luggage size is allowed aboard Chinese high-speed trains?',
    answer:
      'Adults may bring up to 20 kg of luggage with combined length + width + height up to 130 cm per bag. Standard 24- to 28-inch suitcases fit cleanly in the end-of-car luggage racks; board promptly so rack space stays open.',
  },
]

export function countRailExhibitEssayWords(): number {
  const text = CHINA_RAIL_EXHIBIT_ESSAY
    .flatMap(section => [section.heading, ...section.paragraphs])
    .join(' ')
  return text.trim().split(/\s+/).filter(Boolean).length
}
