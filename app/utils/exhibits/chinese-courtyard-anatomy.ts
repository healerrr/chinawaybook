import type { FaqSchemaItem } from '~/utils/seo'

export type AnatomyViewMode = 'siheyuan' | 'dougong'

export interface AnatomyNode {
  id: string
  view: AnatomyViewMode
  index: string
  name: string
  pinyin: string
  chinese: string
  roleBadge: string
  structuralMetric: string
  summary: string
  fieldObservation: string
  chimeHz: number
}

export interface ArchitecturalGlossaryRow {
  term: string
  chinese: string
  system: string
  structuralFunction: string
  whereToInspect: string
}

export interface CourtyardEssaySection {
  id: string
  eyebrow: string
  heading: string
  paragraphs: string[]
}

export const SIHEYUAN_ZONES: readonly AnatomyNode[] = [
  {
    id: 'southeast-gate',
    view: 'siheyuan',
    index: '01',
    name: 'Southeast Entry Gate',
    pinyin: 'Da Men',
    chinese: '大门',
    roleBadge: 'Off-Axis Threshold',
    structuralMetric: 'Wind Corner · Xun (巽位)',
    summary:
      'Unlike an imperial palace entered dead-center, a classic Beijing Siheyuan places its street doorway at the southeast corner. Positioning the threshold off-axis protects interior family privacy and follows traditional compass siting.',
    fieldObservation:
      'Notice the pair of carved stone drum or square door piers (men-dun) flanking the threshold—square bases historically marked civil officials, while drum-shaped stones signified military households.',
    chimeHz: 293.66,
  },
  {
    id: 'yingbi-screen-wall',
    view: 'siheyuan',
    index: '02',
    name: 'Shadow Screen Wall',
    pinyin: 'Yingbi',
    chinese: '影壁',
    roleBadge: 'Privacy & Wind Buffer',
    structuralMetric: '2.8 m Carved Gray Brick',
    summary:
      'Standing immediately opposite the entry door, this freestanding masonry wall blocks direct sightlines from the public hutong lane into the courtyard while visually framing a carved brick medallion.',
    fieldObservation:
      'In tight lanes where interior room was scarce, builders shifted the screen wall across the street outside the doorway—still visible along Dongcheng’s quieter Dongsi and Nanluoguxiang side alleys.',
    chimeHz: 329.63,
  },
  {
    id: 'outer-court',
    view: 'siheyuan',
    index: '03',
    name: 'Outer Court & Reverse Hall',
    pinyin: 'Daozuofang',
    chinese: '倒座房',
    roleBadge: 'Public Reception Band',
    structuralMetric: 'North-Facing · Single Bay',
    summary:
      'Running along the southern street edge with windows opening north into a narrow forecourt, the reverse hall housed visiting guests, private tutors, gatekeepers, and household storage.',
    fieldObservation:
      'Its street-facing exterior wall carries only high clerestory vents rather than eye-level windows, turning Beijing’s residential hutongs into quiet, uniform corridors of grey kiln brick.',
    chimeHz: 369.99,
  },
  {
    id: 'chuihuamen',
    view: 'siheyuan',
    index: '04',
    name: 'Festooned Inner Gate',
    pinyin: 'Chuihuamen',
    chinese: '垂花门',
    roleBadge: 'Ceremonial Partition',
    structuralMetric: 'Hanging Lotus Pillars',
    summary:
      'Placed squarely on the central north-south axis, the Festooned Gate separates the outer business court from the private family garden. Its front eaves rest on two short carved pillars suspended like inverted lotus buds.',
    fieldObservation:
      'Historically, unmarried daughters rarely stepped south of this threshold, giving rise to the classical phrase “not stepping beyond the second gate.”',
    chimeHz: 440.0,
  },
  {
    id: 'zhengfang',
    view: 'siheyuan',
    index: '05',
    name: 'South-Facing Main Hall',
    pinyin: 'Zhengfang',
    chinese: '正房',
    roleBadge: 'Solar & Ancestral Anchor',
    structuralMetric: 'Elevated 3-Step Plinth · 39.9°N',
    summary:
      'Reserved for the eldest generation and ancestral altar, the Main Hall commands the northern edge on a raised stone platform. Facing strictly due south maximizes low-angle winter sun while overhanging eaves block harsh July heat.',
    fieldObservation:
      'Count the bays across the front facade: a three-bay hall with flanking ear rooms (er-fang) defined a prosperous merchant residence, whereas five bays signaled aristocratic rank.',
    chimeHz: 493.88,
  },
  {
    id: 'xiangfang-houzhaofang',
    view: 'siheyuan',
    index: '06',
    name: 'Side Wings & Rear Hall',
    pinyin: 'Xiangfang & Houzhaofang',
    chinese: '厢房与后罩房',
    roleBadge: 'Thermal & Family Ring',
    structuralMetric: 'Covered Veranda Loop',
    summary:
      'Symmetrical East and West Side Wings framed a central open-air garden courtyard planted with pomegranate or jujube trees, while a taller rear hall along the northern boundary shielded the compound from Siberian winter gales.',
    fieldObservation:
      'Continuous covered timber corridors (chao-shou you-lang) link the Festooned Gate to the Main Hall and Side Wings so residents could walk the entire inner compound dry during summer downpours.',
    chimeHz: 554.37,
  },
] as const

export const DOUGONG_ELEMENTS: readonly AnatomyNode[] = [
  {
    id: 'column-e-fang',
    view: 'dougong',
    index: '01',
    name: 'Timber Column & Stone Plinth',
    pinyin: 'Zhu & Zhuchu',
    chinese: '木柱与柱础',
    roleBadge: 'Base Isolation',
    structuralMetric: 'Unbolted Gravity Bearing',
    summary:
      'Major Chinese hall columns are never sunk into soil or bolted to concrete foundations. Each cypress or nanmu shaft rests freely atop a carved stone plinth, preventing moisture rot and acting as a natural seismic slip plane.',
    fieldObservation:
      'In Ming and Qing halls, perimeter columns tilt faintly inward by roughly 1 percent (ce-jiao), creating a subtle pyramidal stability that counters outward roof thrust.',
    chimeHz: 261.63,
  },
  {
    id: 'lu-dou',
    view: 'dougong',
    index: '02',
    name: 'Bearing Cap Block',
    pinyin: 'Ludou',
    chinese: '栌斗',
    roleBadge: 'Primary Load Hub',
    structuralMetric: 'Mortised Hardwood Block',
    summary:
      'The Ludou is the foundational square timber block crowning the column capital. Carved with crossed upper grooves, it gathers massive downward roof loads from dozens of cantilevered brackets and channels them evenly into the column axis.',
    fieldObservation:
      'Under the Song Dynasty Yingzao Fashi building manual, every single structural dimension across an entire hall was scaled as a multiple of one bracket-arm module (cai).',
    chimeHz: 329.63,
  },
  {
    id: 'hua-gong',
    view: 'dougong',
    index: '03',
    name: 'Interlocking Bracket Arms',
    pinyin: 'Gong',
    chinese: '拱',
    roleBadge: 'Nail-Free Friction Damper',
    structuralMetric: 'Orthogonal Tenon Stack',
    summary:
      'Bow-shaped horizontal arms stack outward in stepped tiers using hand-cut mortise-and-tenon joinery—zero iron nails or glue. During seismic shaking, microscopic timber-on-timber friction dissipates shock energy like a mechanical spring.',
    fieldObservation:
      'Look closely beneath the eaves of Beijing’s Zhihua Temple or the Hall of Supreme Harmony: earlier Tang and Song brackets are bold structural cantilevers, while late Qing brackets grew denser and more ornamental.',
    chimeHz: 392.0,
  },
  {
    id: 'ang-lever',
    view: 'dougong',
    index: '04',
    name: 'Inclined Cantilever Lever',
    pinyin: 'Ang',
    chinese: '昂',
    roleBadge: 'Counterbalance Seesaw',
    structuralMetric: 'Diagonal Beam Mechanics',
    summary:
      'Piercing diagonally through the bracket stack, the Ang functions as a true structural lever: the weight of the interior ceiling beams pushes down on its tail, lifting and supporting the projecting exterior roof eaves.',
    fieldObservation:
      'The protruding lower beak of an Ang is easy to spot from courtyard level—it angles downward sharply beneath the outer purlin like a carved wooden bill.',
    chimeHz: 440.0,
  },
  {
    id: 'purlin-eave',
    view: 'dougong',
    index: '05',
    name: 'Purlin Load & Sweeping Eave',
    pinyin: 'Lin & Tiaoyan',
    chinese: '檩与挑檐',
    roleBadge: 'Weather & Solar Canopy',
    structuralMetric: '2.5–4.0 m Eave Projection',
    summary:
      'Because Dou-Gong brackets carry the heavy ceramic-tiled roof far beyond the timber column line, exterior walls bear zero structural weight. Deep eaves throw rainwater well clear of foundations and shade rooms in summer.',
    fieldObservation:
      'The gentle upward curve of Chinese roof eaves (ju-zhe) is not purely decorative: steeper upper slopes shed heavy monsoon rain rapidly while flatter lower eaves project it away from wooden verandas.',
    chimeHz: 523.25,
  },
] as const

export const ARCHITECTURAL_GLOSSARY_ROWS: readonly ArchitecturalGlossaryRow[] = [
  {
    term: 'Siheyuan (Courtyard House)',
    chinese: '四合院',
    system: 'Residential Plan',
    structuralFunction: 'Four-sided inward-facing compound optimizing winter solar gain and summer shade.',
    whereToInspect: 'Dongsi 3rd–8th Alleys, Shichahai, & Lu Xun Museum (Beijing)',
  },
  {
    term: 'Yingbi (Screen Wall)',
    chinese: '影壁',
    system: 'Threshold Masonry',
    structuralFunction: 'Blocks street sightlines, buffers hutong dust, and anchors entrance geometry.',
    whereToInspect: 'Prince Gong’s Mansion & Nine-Dragon Wall (Forbidden City)',
  },
  {
    term: 'Chuihuamen (Festooned Gate)',
    chinese: '垂花门',
    system: 'Axial Partition',
    structuralFunction: 'Marks the formal boundary between outer reception court and inner family garden.',
    whereToInspect: 'Mao Dun Former Residence & Courtyard Boutique Hotels (Dongcheng)',
  },
  {
    term: 'Dou-Gong (Bracket Set)',
    chinese: '斗拱',
    system: 'Timber Structure',
    structuralFunction: 'Nail-free mortised cantilevers transferring roof weight and absorbing earthquake shear.',
    whereToInspect: 'Beijing Ancient Architecture Museum (Xiannongtan) & Zhihua Temple',
  },
  {
    term: 'Ang (Inclined Lever Arm)',
    chinese: '昂',
    system: 'Roof Mechanics',
    structuralFunction: 'Diagonal seesaw beam balancing outer eave overhang against interior roof rafters.',
    whereToInspect: 'Fogong Temple Wooden Pagoda (Shanxi) & Forbidden City Outer Court',
  },
] as const

export const COURTYARD_EXHIBIT_ESSAY: readonly CourtyardEssaySection[] = [
  {
    id: 'solar-microclimate',
    eyebrow: '01 · PASSIVE CLIMATE DESIGN',
    heading: 'How Beijing’s Siheyuan Acts as a Passive Solar Instrument',
    paragraphs: [
      'A classic Beijing courtyard house is easy to misread as a purely nostalgic domestic plan until you stand inside one in January and again in July. Sitting at roughly 40 degrees north latitude, Beijing endures biting northwest winter winds off the Mongolian plateau alongside blazing summer sun. The Siheyuan resolves both extremes through calibrated geometry rather than heavy mechanical insulation.',
      'The Main Hall (Zhengfang) occupies the northern side and opens strictly southward across an open courtyard whose depth roughly matches the hall’s height. In December, when the midday sun hangs near 27 degrees above the southern horizon, sunlight slips beneath the overhanging timber eaves and pours deep across the tiled interior floor. In July, when the solar arc climbs past 73 degrees, those exact same eaves cast a continuous band of shade across the veranda while pomegranate and persimmon canopies cool the stone paving below.',
    ],
  },
  {
    id: 'graded-privacy',
    eyebrow: '02 · SPATIAL HIERARCHY',
    heading: 'Three Concentric Thresholds Between Public Alley and Private Garden',
    paragraphs: [
      'Walk along a surviving Dongcheng hutong and you see almost no residential windows—only continuous walls of kiln-fired grey brick punctuated by lacquered red doorways. Unlike Western row houses that present ornamental facades directly to the boulevard, Chinese urbanism concentrated architectural ornament inward around shared family sky.',
      'Moving from lane to living room required crossing three carefully staged filters: the off-axis Southeast Gate, the immediate visual stop of the brick Screen Wall (Yingbi), and finally the carved wooden Festooned Gate (Chuihuamen) aligned on the central spine. Even modest single-courtyard homes preserved this acoustic and visual decompression, allowing dense urban neighborhoods to feel remarkably quiet just ten paces off a busy market street.',
    ],
  },
  {
    id: 'nail-free-seismic',
    eyebrow: '03 · TIMBER ENGINEERING',
    heading: 'Why Nail-Free Dou-Gong Brackets Outlive Rigid Masonry in Earthquakes',
    paragraphs: [
      'Beneath the upturned eaves of palaces, temples, and senior courtyard halls sits the Dou-Gong—an interlocking lattice of cap blocks (Dou) and bow-shaped arms (Gong) carved from seasoned hardwood. Because Chinese monumental architecture relied on a post-and-beam timber skeleton rather than load-bearing brick walls, exterior masonry could even collapse in an earthquake while the roof frame remained standing.',
      'Modern shake-table engineering tests confirm what Ming and Song master carpenters understood empirically: rigid steel fasteners concentrate lateral seismic stress until timber splits, whereas unbolted column bases and mortise-and-tenon Dou-Gong clusters flex, slide microscopically, and bleed off destructive kinetic energy through friction. That quiet mechanical resilience explains why wooden halls from the Tang, Liao, and Ming periods still stand across northern China centuries after major earthquakes.',
    ],
  },
  {
    id: 'where-to-observe-today',
    eyebrow: '04 · FIELD OBSERVATION GUIDE',
    heading: 'Where Travelers Can Inspect Authentic Courtyards and Brackets Today',
    paragraphs: [
      'You do not need special scholarly access to see both systems up close in Beijing. For unobstructed eye-level study of Dou-Gong joinery and carved coffered ceilings, spend ninety minutes at the Beijing Ancient Architecture Museum inside Xiannongtan Park (Temple of Agriculture), just south of the Temple of Heaven, or visit the 1444 Ming Dynasty Zhihua Temple in Dongcheng, where unpainted dark timber brackets sit low enough to trace every mortise.',
      'For lived-in Siheyuan spatial proportions, skip commercialized main strips like Nanluoguxiang at noon and walk Dongsi Third through Eighth Alleys before 09:30, or book a stay in a restored Dongcheng courtyard boutique hotel where the Festooned Gate and inner veranda remain intact. Pairing a morning courtyard walk with the Forbidden City’s monumental central axis shows how Beijing scaled one domestic blueprint from a single family home up to an entire imperial capital.',
    ],
  },
] as const

export const COURTYARD_EXHIBIT_FAQS: readonly FaqSchemaItem[] = [
  {
    question: 'Why is a traditional Beijing Siheyuan entrance always on the southeast corner instead of the center?',
    answer:
      'Placing the street gate at the southeast corner (the auspicious Xun compass sector) keeps passersby from looking directly down the family’s central axis, shields the inner courtyard from northwest winter winds, and reserves central symmetry exclusively for imperial palaces and temples.',
  },
  {
    question: 'Are traditional Chinese Dou-Gong timber brackets really built without metal nails?',
    answer:
      'Yes. Classical Dou-Gong sets rely entirely on precision-cut mortise-and-tenon wooden joints held in place by gravity from the heavy ceramic-tiled roof above. Avoiding rigid nails allows the bracket cluster to flex and dissipate seismic energy during earthquakes.',
  },
  {
    question: 'Where is the best museum in Beijing to see Dou-Gong timber joinery up close?',
    answer:
      'The Beijing Ancient Architecture Museum inside Xiannongtan Park displays full-scale dissected Dou-Gong assemblies alongside a spectacular Ming Dynasty carved caisson ceiling, while the nearby 1444 Zhihua Temple preserves original unpainted Ming timber bracketry in situ.',
  },
  {
    question: 'What is the difference between a Beijing Siheyuan and a Suzhou classical garden?',
    answer:
      'Beijing’s Siheyuan prioritizes strict axial symmetry, south-facing solar warmth, and orderly geometric courtyards suited to northern winters. Suzhou’s Jiangnan gardens embrace asymmetrical ponds, winding whitewashed walls, and borrowed vistas tuned to a mild, humid southern climate.',
  },
  {
    question: 'Can travelers stay overnight inside an authentic restored Siheyuan courtyard hotel?',
    answer:
      'Yes. Several foreign-passport-registered boutique courtyard hotels operate in Beijing’s Dongcheng and Shichahai hutongs. Confirm before booking that the property retains an open sky courtyard and ground-floor heating if visiting between November and March.',
  },
] as const

export function getAnatomyNodesForView(view: AnatomyViewMode): readonly AnatomyNode[] {
  return view === 'siheyuan' ? SIHEYUAN_ZONES : DOUGONG_ELEMENTS
}

export function getAnatomyNodeByIndex(view: AnatomyViewMode, index: number): AnatomyNode {
  const list = getAnatomyNodesForView(view)
  const clamped = Math.max(0, Math.min(list.length - 1, Math.round(index)))
  return list[clamped]!
}

export function countCourtyardEssayWords(): number {
  const text = COURTYARD_EXHIBIT_ESSAY
    .flatMap(section => [section.heading, ...section.paragraphs])
    .join(' ')
    .trim()
  return text ? text.split(/\s+/).length : 0
}
