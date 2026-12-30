import type { FaqSchemaItem } from '~/utils/seo'

export interface AxisWaypoint {
  id: string
  index: string
  name: string
  chineseName: string
  zone: string
  progressPct: number
  distanceMeters: number
  elevationMeters: number
  elapsedMinutes: number
  coordinates: string
  planX: number
  morningCrowd: 'Light' | 'Moderate'
  middayCrowd: 'Moderate' | 'Heavy' | 'Peak'
  chimeFrequencyHz: number
  architecturalNote: string
  fieldStrategy: string
  structuralMetric: string
}

export interface InterpolatedAxisState {
  progressPct: number
  distanceMeters: number
  elevationMeters: number
  elapsedMinutes: number
  planMarkerX: number
  nearestWaypoint: AxisWaypoint
  nextWaypoint: AxisWaypoint | null
}

export interface ExhibitEssaySection {
  id: string
  eyebrow: string
  heading: string
  paragraphs: string[]
}

export const AXIS_TOTAL_DISTANCE_METERS = 1450
export const AXIS_SVG_PLAN_MIN_X = 112
export const AXIS_SVG_PLAN_MAX_X = 892

export const FORBIDDEN_CITY_AXIS_WAYPOINTS: readonly AxisWaypoint[] = [
  {
    id: 'meridian-gate',
    index: '01',
    name: 'Meridian Gate',
    chineseName: '午门 · Wumen',
    zone: 'South Entry Wall',
    progressPct: 0,
    distanceMeters: 0,
    elevationMeters: 37.95,
    elapsedMinutes: 0,
    coordinates: '39.9121°N, 116.3910°E',
    planX: 112,
    morningCrowd: 'Moderate',
    middayCrowd: 'Peak',
    chimeFrequencyHz: 392.0,
    architecturalNote:
      'Five-pavilion U-shaped defensive gate tower wrapping the southern entry plaza, where emperors issued annual calendars and received victorious armies.',
    fieldStrategy:
      'Approach along the eastern moat from Donghuamen Gate to bypass Tiananmen Square security queues and enter directly at 08:30.',
    structuralMetric: '37.95 m tower height · Sole visitor entrance',
  },
  {
    id: 'golden-water-bridges',
    index: '02',
    name: 'Inner Golden Water Bridges',
    chineseName: '内金水桥 · Neijinshui Qiao',
    zone: 'Outer Court Forecourt',
    progressPct: 15,
    distanceMeters: 220,
    elevationMeters: 6.5,
    elapsedMinutes: 20,
    coordinates: '39.9136°N, 116.3909°E',
    planX: 246,
    morningCrowd: 'Light',
    middayCrowd: 'Heavy',
    chimeFrequencyHz: 440.0,
    architecturalNote:
      'Five arched white-marble bridges span a bow-shaped canal symbolizing a jade belt, immediately compressing and then releasing sightlines toward the Gate of Supreme Harmony.',
    fieldStrategy:
      'Cross via the easternmost or westernmost bridge for clear diagonal framing of the five marble arches before tour groups stop on the central span.',
    structuralMetric: '5 marble spans · 30,000 m² stone forecourt',
  },
  {
    id: 'three-great-halls',
    index: '03',
    name: 'Three Great Ceremonial Halls',
    chineseName: '三大殿 · Taihe, Zhonghe & Baohe',
    zone: 'Outer Court Terrace',
    progressPct: 34,
    distanceMeters: 490,
    elevationMeters: 35.05,
    elapsedMinutes: 65,
    coordinates: '39.9159°N, 116.3908°E',
    planX: 410,
    morningCrowd: 'Light',
    middayCrowd: 'Peak',
    chimeFrequencyHz: 493.88,
    architecturalNote:
      'Elevated on an 8.13-meter three-tiered marble Sumi-dan plinth ringed by 1,142 carved dragon drainage spouts, the Hall of Supreme Harmony was the tallest timber building in imperial Beijing.',
    fieldStrategy:
      'Climb the side stairways onto the marble wings rather than lining up directly in front of the central throne doorway; the western terrace catches morning light cleanly.',
    structuralMetric: '35.05 m ridge · 8.13 m marble terrace',
  },
  {
    id: 'inner-court-palaces',
    index: '04',
    name: 'Inner Court & Treasure Wing',
    chineseName: '后三宫 · Qianqinggong Axis',
    zone: 'Imperial Residential Quarter',
    progressPct: 58,
    distanceMeters: 840,
    elevationMeters: 20.0,
    elapsedMinutes: 125,
    coordinates: '39.9188°N, 116.3907°E',
    planX: 595,
    morningCrowd: 'Light',
    middayCrowd: 'Moderate',
    chimeFrequencyHz: 523.25,
    architecturalNote:
      'Past the Gate of Heavenly Purity, vast ceremonial stone plazas give way to human-scale red-walled courtyards, bronze incense cranes, and the retired emperor’s eastern Treasure Gallery.',
    fieldStrategy:
      'Step off the central spine into the 10 RMB Treasure Gallery (Ningshou Palace) between 10:30 and 12:30 when the main central doors are most congested.',
    structuralMetric: '20.0 m palace ridge · 12 flanking side courts',
  },
  {
    id: 'imperial-garden',
    index: '05',
    name: 'Imperial Garden & North Gate',
    chineseName: '御花园 · Yuhuayuan & Shenwumen',
    zone: 'Northern Precinct Boundary',
    progressPct: 75,
    distanceMeters: 1090,
    elevationMeters: 13.5,
    elapsedMinutes: 165,
    coordinates: '39.9209°N, 116.3906°E',
    planX: 738,
    morningCrowd: 'Light',
    middayCrowd: 'Heavy',
    chimeFrequencyHz: 587.33,
    architecturalNote:
      'Compact 12,000-square-meter Ming garden combining 400-year-old cypress trees, Taihu scholar rocks, pebble-mosaic footpaths, and the northern Gate of Divine Prowess.',
    fieldStrategy:
      'Exit through Shenwumen (North Gate) before 15:30 if planning Jingshan Park; note that once you exit the northern gate, re-entry into the palace is not permitted.',
    structuralMetric: '12,000 m² garden · One-way north exit',
  },
  {
    id: 'jingshan-hilltop',
    index: '06',
    name: 'Jingshan Park Wanchun Pavilion',
    chineseName: '景山万春亭 · Coal Hill Summit',
    zone: 'Northern Axial Panorama',
    progressPct: 100,
    distanceMeters: 1450,
    elevationMeters: 45.7,
    elapsedMinutes: 210,
    coordinates: '39.9235°N, 116.3905°E',
    planX: 892,
    morningCrowd: 'Light',
    middayCrowd: 'Moderate',
    chimeFrequencyHz: 659.25,
    architecturalNote:
      'Constructed entirely from earth excavated during the fifteenth-century moat dig, Jingshan’s five man-made hills anchor the northern fengshui backstop directly on Beijing’s central meridian.',
    fieldStrategy:
      'Cross the pedestrian underpass north of Shenwumen, pay the 2 RMB park entry by Alipay QR, and climb the stone steps 45–60 minutes before sunset for the full golden-roof axis view.',
    structuralMetric: '45.7 m hill summit · 360° central-axis overlook',
  },
]

export function clampProgress(value: number): number {
  if (!Number.isFinite(value)) return 0
  return Math.max(0, Math.min(100, value))
}

export function interpolateAxisState(rawProgressPct: number): InterpolatedAxisState {
  const progressPct = clampProgress(rawProgressPct)
  const waypoints = FORBIDDEN_CITY_AXIS_WAYPOINTS

  let segmentStart = waypoints[0]!
  let segmentEnd = waypoints[waypoints.length - 1]!

  for (let i = 0; i < waypoints.length - 1; i += 1) {
    const current = waypoints[i]!
    const next = waypoints[i + 1]!
    if (progressPct >= current.progressPct && progressPct <= next.progressPct) {
      segmentStart = current
      segmentEnd = next
      break
    }
  }

  const span = segmentEnd.progressPct - segmentStart.progressPct
  const t = span > 0 ? (progressPct - segmentStart.progressPct) / span : 0

  const distanceMeters = Math.round(
    segmentStart.distanceMeters + (segmentEnd.distanceMeters - segmentStart.distanceMeters) * t,
  )
  const elevationMeters =
    Math.round(
      (segmentStart.elevationMeters + (segmentEnd.elevationMeters - segmentStart.elevationMeters) * t) * 10,
    ) / 10
  const elapsedMinutes = Math.round(
    segmentStart.elapsedMinutes + (segmentEnd.elapsedMinutes - segmentStart.elapsedMinutes) * t,
  )
  const planMarkerX = Number(
    (segmentStart.planX + (segmentEnd.planX - segmentStart.planX) * t).toFixed(1),
  )

  let nearestWaypoint = waypoints[0]!
  let smallestDelta = Math.abs(progressPct - nearestWaypoint.progressPct)
  for (const wp of waypoints) {
    const delta = Math.abs(progressPct - wp.progressPct)
    if (delta < smallestDelta) {
      smallestDelta = delta
      nearestWaypoint = wp
    }
  }

  const nearestIdx = waypoints.findIndex(wp => wp.id === nearestWaypoint.id)
  const nextWaypoint = nearestIdx >= 0 && nearestIdx < waypoints.length - 1
    ? waypoints[nearestIdx + 1]!
    : null

  return {
    progressPct,
    distanceMeters,
    elevationMeters,
    elapsedMinutes,
    planMarkerX,
    nearestWaypoint,
    nextWaypoint,
  }
}

export function getAxisElevationPolylinePoints(
  baselineY = 426,
  maxHeightPx = 68,
  maxElevationMeters = 48,
): string {
  return FORBIDDEN_CITY_AXIS_WAYPOINTS.map((wp) => {
    const y = Number((baselineY - (wp.elevationMeters / maxElevationMeters) * maxHeightPx).toFixed(1))
    return `${wp.planX},${y}`
  }).join(' ')
}

export const FORBIDDEN_CITY_EXHIBIT_ESSAY: readonly ExhibitEssaySection[] = [
  {
    id: 'axial-cosmology',
    eyebrow: '01 · SPATIAL GEOMETRY & IMPERIAL ORDER',
    heading: 'Why Every Visitor Walks Strictly South to North',
    paragraphs: [
      'Completed in 1420 under the Yongle Emperor, the Forbidden City is not a single palace building but a choreographed sequence of alternating thresholds and open stone voids. Measuring 961 meters from south to north and 753 meters east to west, the walled rectangle locks directly onto Beijing’s 7.8-kilometer historic central meridian.',
      'Classical Chinese statecraft encoded authority through horizontal distance rather than vertical skyscrapers. An envoy entering at the Meridian Gate crossed nearly half a kilometer of open courtyard, bridges, and stairways before reaching the throne inside the Hall of Supreme Harmony, feeling architectural scale expand and tighten at every gate.',
      'Modern Palace Museum crowd management follows that same fifteenth-century choreography. Every general visitor enters exclusively through the southern Meridian Gate (Wumen) and exits north through the Gate of Divine Prowess (Shenwumen) or east through Donghuamen, making a one-way northbound progression essential to plan in advance.',
    ],
  },
  {
    id: 'terrace-scale-proportion',
    eyebrow: '02 · ELEVATION & ARCHITECTURAL CONTRAST',
    heading: 'Reading the Elevation Profile: Outer Court Versus Inner Court',
    paragraphs: [
      'Scrubbing from Marker 02 to Marker 04 in the diagram above reveals the sharp architectural shift that divides the palace into two distinct halves. The Outer Court was engineered for public state theater: there are almost no trees inside the Supreme Harmony plaza, ensuring uninterrupted sightlines toward the three-tiered white marble Sumi-dan terrace.',
      'Standing 8.13 meters above the courtyard flagstones, that carved marble plinth lifts the Hall of Supreme Harmony to a roof ridge of 35.05 meters. During Ming and Qing rule, no private house or temple in central Beijing could rival that height, reinforcing imperial hierarchy across the entire flat North China Plain.',
      'Once you pass the Gate of Heavenly Purity into the Inner Court, proportions drop immediately. Ridge lines fall from 35 meters to roughly 20 meters, courtyards narrow into shaded residential alleys, and ancient cypress groves appear inside the Imperial Garden—shifting the precinct from state ceremony to daily household life.',
    ],
  },
  {
    id: 'approach-crowd-timing',
    eyebrow: '03 · PRACTICAL FIELD STRATEGY',
    heading: 'Bypassing Midday Bottlenecks Without Rushing the Axis',
    paragraphs: [
      'Most first-time visitors lose 45 minutes before even seeing the Meridian Gate because they walk up from Tiananmen Square, which requires a separate security booking and slow bag inspection. Approaching along the quiet eastern moat path from Donghuamen Gate cuts directly to the southern ticket check with far lighter foot traffic.',
      'Inside the walls, toggle the Crowd Density layer in the exhibit to see how tour buses move in a predictable wave between 10:30 and 14:00. Groups pack the central doorway of the Hall of Supreme Harmony and the main spine of the Inner Court while leaving the side marble wings and flanking palace galleries remarkably calm.',
      'The cleanest half-day rhythm starts at the 08:30 opening slot, clears the Three Great Halls by 10:00, detours east into the 10 RMB Treasure Gallery during peak midday congestion, and finishes through the Imperial Garden shortly after lunch. Keep your original physical passport accessible—there are no paper tickets, and scanners read passport data directly.',
    ],
  },
  {
    id: 'jingshan-northern-overlook',
    eyebrow: '04 · THE NORTHERN CLIMAX',
    heading: 'Why the Axis Finishes Across the Street on Jingshan Hill',
    paragraphs: [
      'Standing inside the palace courtyards, high crimson walls prevent you from grasping the geometry of all 980 surviving timber structures at once. That perspective waits directly outside the north exit at Jingshan Park, an artificial five-peaked ridge built from soil excavated when workers dug the 52-meter-wide palace moat.',
      'At 45.7 meters above street grade, Wanchun Pavilion sits higher than every palace roof ridge inside the Forbidden City. Climbing the ten-minute stone staircase roughly an hour before sunset aligns the glazed yellow tile roofs, the white marble terraces, and distant Qianmen Gate along a single ruler-straight southern sightline.',
      'Treating Jingshan as the sixth and final stage of the axis—rather than an optional afterthought—completes the spatial logic Ming architects designed six centuries ago. From here, subway Line 8 or a short walk south toward Wangfujing and Dongcheng hutongs returns you effortlessly to central Beijing.',
    ],
  },
]

export const FORBIDDEN_CITY_EXHIBIT_FAQS: readonly FaqSchemaItem[] = [
  {
    question: 'How long does it take to walk the full 1.45 km axis from Meridian Gate to Jingshan Hilltop?',
    answer:
      'Allow 3.5 to 4.5 hours at an unhurried pace. That covers security entry at Meridian Gate, the Outer Court halls, a detour into the eastern Treasure Gallery, the Imperial Garden, and the 10-minute stair climb up Jingshan Park’s Wanchun Pavilion.',
  },
  {
    question: 'Can I walk the Forbidden City from north to south instead?',
    answer:
      'No. The Palace Museum enforces a strict one-way entry policy: all general ticket holders must enter from the south through the Meridian Gate (Wumen) and exit from the north (Shenwumen) or east (Donghuamen).',
  },
  {
    question: 'Do I need a Tiananmen Square reservation to enter the Forbidden City?',
    answer:
      'Not if you approach from Donghuamen Gate along the eastern outer moat path or from Xihuamen on the west. That moat approach reaches the Meridian Gate ticket checkpoint directly without passing through Tiananmen Square’s separate reservation barrier.',
  },
  {
    question: 'When do Forbidden City tickets release for foreign passport holders?',
    answer:
      'Official Palace Museum tickets release 7 days in advance at 20:00 China Standard Time (UTC+8) via the official booking portal (bookingticket.dpm.org.cn). The museum is closed every Monday except national holidays.',
  },
  {
    question: 'Is Jingshan Park included in the Forbidden City ticket?',
    answer:
      'No, Jingshan Park is a separate municipal park directly across the northern street from Shenwumen exit. Admission is 2 RMB (about $0.30 USD) and can be paid on arrival by scanning Alipay or WeChat Pay at the south park gate.',
  },
]

export function countExhibitEssayWords(): number {
  const text = FORBIDDEN_CITY_EXHIBIT_ESSAY
    .flatMap(section => [section.heading, ...section.paragraphs])
    .join(' ')
  return text.trim().split(/\s+/).filter(Boolean).length
}
