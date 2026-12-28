import type { FaqSchemaItem } from '~/utils/seo'

export interface TerracottaVaultUnit {
  id: string
  order: string
  visitSequence: number
  pitLabel: string
  name: string
  chineseName: string
  dimensions: string
  estimatedFigures: string
  formationRole: string
  recommendedMinutes: number
  morningCrowd: 'Light' | 'Moderate'
  middayCrowd: 'Light' | 'Moderate' | 'Heavy' | 'Peak'
  svgFocusX: number
  svgFocusY: number
  chimeFrequencyHz: number
  archaeologicalNote: string
  antiCrowdTactic: string
}

export interface TerracottaEssaySection {
  id: string
  eyebrow: string
  heading: string
  paragraphs: string[]
}

export const TERRACOTTA_VAULT_UNITS: readonly TerracottaVaultUnit[] = [
  {
    id: 'pit-1-vanguard',
    order: '01',
    visitSequence: 1,
    pitLabel: 'PIT 1 · EAST',
    name: 'Pit 1 Vanguard & Opening Terrace',
    chineseName: '一号坑东端前锋阵',
    dimensions: '230 m × 62 m hangar · 14,260 m²',
    estimatedFigures: '~6,000 infantry & chariots',
    formationRole: 'Three-row unarmored crossbow & vanguard screen facing east',
    recommendedMinutes: 45,
    morningCrowd: 'Light',
    middayCrowd: 'Peak',
    svgFocusX: 184,
    svgFocusY: 206,
    chimeFrequencyHz: 392.0,
    archaeologicalNote:
      'Facing outward toward the former eastern kingdoms Qin Shi Huang conquered in 221 BCE, 204 lightly armored crossbowmen stand three deep ahead of 38 columns of main-line infantry separated by eleven rammed-earth partition walls.',
    antiCrowdTactic:
      'Enter right at 08:30 opening and walk straight to the eastern viewing rail before tour buses arrive from central Xi’an around 10:15.',
  },
  {
    id: 'pit-1-restoration',
    order: '02',
    visitSequence: 2,
    pitLabel: 'PIT 1 · WEST',
    name: 'Rammed-Earth Trenches & Restoration Bay',
    chineseName: '一号坑西段修复区',
    dimensions: 'Rear 90 m excavation zone',
    estimatedFigures: 'Active reassembly & unexcavated corridors',
    formationRole: 'Rear guard & archaeological conservation floor',
    recommendedMinutes: 25,
    morningCrowd: 'Light',
    middayCrowd: 'Moderate',
    svgFocusX: 386,
    svgFocusY: 206,
    chimeFrequencyHz: 440.0,
    archaeologicalNote:
      'Half of Pit 1 remains intentionally unexcavated beneath sealed soil strata while conservationists reassemble shattered clay pieces from timber roof collapses caused by ancient fire and groundwater.',
    antiCrowdTactic:
      'Walk the quieter northern perimeter rail toward the rear restoration bays where you can inspect numbered pottery fragments and cross-section earth walls without jostling.',
  },
  {
    id: 'pit-3-command',
    order: '03',
    visitSequence: 3,
    pitLabel: 'PIT 3 · NW',
    name: 'Pit 3 Subterranean Command Headquarters',
    chineseName: '三号坑军幕指挥部',
    dimensions: '28.8 m × 24.5 m · 520 m² (U-shaped)',
    estimatedFigures: '68 senior guards & 1 four-horse chariot',
    formationRole: 'Ceremonial command post guarding the army’s north-west flank',
    recommendedMinutes: 20,
    morningCrowd: 'Light',
    middayCrowd: 'Moderate',
    svgFocusX: 612,
    svgFocusY: 112,
    chimeFrequencyHz: 493.88,
    archaeologicalNote:
      'Compact and U-shaped, Pit 3 is the only vault where figures stand facing inward along a ceremonial corridor rather than eastward in attack order, holding bronze shu ceremonial weapons associated with imperial command.',
    antiCrowdTactic:
      'Visit Pit 3 second—immediately after Pit 1 and before Pit 2—so you clear the small interior walkway before midday groups funnel out of the main hangar.',
  },
  {
    id: 'pit-2-mixed-corps',
    order: '04',
    visitSequence: 4,
    pitLabel: 'PIT 2 · NE',
    name: 'Pit 2 Mixed Corps & Kneeling Archer Gallery',
    chineseName: '二号坑多兵种混合阵 · 跪射俑',
    dimensions: '96 m × 84 m · 6,000 m² (L-shaped)',
    estimatedFigures: '~1,300 archers, cavalry & war chariots',
    formationRole: 'Four specialized tactical units: archers, chariots, mixed infantry, saddled cavalry',
    recommendedMinutes: 40,
    morningCrowd: 'Light',
    middayCrowd: 'Heavy',
    svgFocusX: 612,
    svgFocusY: 218,
    chimeFrequencyHz: 523.25,
    archaeologicalNote:
      'Although much of Pit 2’s collapsed wooden roof stays unexcavated, illuminated perimeter glass cases display the museum’s finest single statues at eye level—including the intact Kneeling Archer with carved shoe-sole stitches.',
    antiCrowdTactic:
      'Spend 20 dedicated minutes at the four perimeter display cases (Kneeling Archer, Standing Archer, Armored General, Cavalryman) rather than rushing past the earthen floor.',
  },
  {
    id: 'lishan-bronze-chariots',
    order: '05',
    visitSequence: 5,
    pitLabel: 'LISHAN · 1.5 KM WEST',
    name: 'Lishan Garden & Bronze Chariots Museum',
    chineseName: '丽山园 · 铜车马博物馆',
    dimensions: 'Included in main ticket · Free 5-min park shuttle',
    estimatedFigures: '2 half-scale cast-bronze imperial chariots (3,400+ parts)',
    formationRole: 'Imperial burial mound complex & precision Qin metallurgy gallery',
    recommendedMinutes: 55,
    morningCrowd: 'Light',
    middayCrowd: 'Light',
    svgFocusX: 840,
    svgFocusY: 128,
    chimeFrequencyHz: 587.33,
    archaeologicalNote:
      'Excavated west of the Emperor’s unexcavated earthen pyramid mound, the two half-life-size bronze chariots feature hinged umbrella canopies, sliding louvered windows, and gold-and-silver harnesses assembled from over 3,400 cast components.',
    antiCrowdTactic:
      'Roughly 70% of day-trippers skip Lishan Garden altogether. Ride the free museum shuttle after Pit 2 to finish in a calm, air-conditioned underground gallery.',
  },
]

export const ANTI_CROWD_SEQUENCE_ORDER = ['pit-1-vanguard', 'pit-1-restoration', 'pit-3-command', 'pit-2-mixed-corps', 'lishan-bronze-chariots'] as const

export function getVaultUnitById(id: string): TerracottaVaultUnit {
  return TERRACOTTA_VAULT_UNITS.find(unit => unit.id === id) || TERRACOTTA_VAULT_UNITS[0]!
}

export function getTotalRecommendedVisitMinutes(): number {
  return TERRACOTTA_VAULT_UNITS.reduce((sum, unit) => sum + unit.recommendedMinutes, 0)
}

export const TERRACOTTA_EXHIBIT_ESSAY: readonly TerracottaEssaySection[] = [
  {
    id: 'battle-order-logic',
    eyebrow: '01 · QIN MILITARY ARCHITECTURE',
    heading: 'Reading Pits 1, 2, and 3 as One Coordinated Subterranean Army',
    paragraphs: [
      'Most visitors treat the three hangars at Lintong as separate museum halls rather than the interlocking battle plan of a single imperial garrison. Positioned 1.5 kilometers east of Qin Shi Huang’s buried tomb mound, all three vaults align on a strict east-facing axis guarding the approach from the six rival states Qin unified in 221 BCE.',
      'Pit 1 forms the massive right-wing and central infantry core, spanning 230 meters from east to west. Eleven parallel sunken corridors built from compacted yellow loess earth once supported heavy timber roof beams, woven reed mats, and three meters of insulating soil above roughly 6,000 clay soldiers.',
      'Immediately to the north, the L-shaped Pit 2 supplies rapid-response tactical versatility—crossbow volleys, war chariots, and saddled cavalry—while the compact U-shaped Pit 3 sits behind their western flank as the protected command headquarters.',
    ],
  },
  {
    id: 'why-warriors-look-individual',
    eyebrow: '02 · WORKSHOP STANDARDIZATION',
    heading: 'Modular Mass Production Behind Eight Thousand Distinct Faces',
    paragraphs: [
      'A popular travel myth claims every terracotta warrior was sculpted from a living soldier who posed in the imperial workshops. Archaeological stamps incised beneath garments and legs tell a sharper story of industrial standardization paired with artisan hand-finishing.',
      'Qin master potters—both state court workshops and conscripted provincial kilns—molded hollow torsos, solid legs, and basic head templates from standardized clay shells before firing them around 950–1,050°C. Craftsmen then applied hand-modeled ears, mustaches, topknots, and armor plates before sealing every figure in raw lacquer and mineral pigments.',
      'Look closely inside Pit 2’s illuminated glass cases to spot the remarkable sculptural precision that survives on the Kneeling Archer: individual cord ties on shoulder pauldrons, tapered fingers ready to draw a crossbow, and dense tread stitching incised across the sole of his raised boot.',
    ],
  },
  {
    id: 'anti-crowd-sequence',
    eyebrow: '03 · PRACTICAL ROUTING STRATEGY',
    heading: 'Why Walking Pit 1 → Pit 3 → Pit 2 → Lishan Beats the Tour-Bus Wave',
    paragraphs: [
      'Because central Xi’an sits roughly 40 kilometers west of the museum, domestic and international tour coaches depart city hotels around 08:30 and pour through the outer ticket gates together between 10:15 and 11:00. Independent travelers who leave South Gate or Bell Tower on Metro Line 9 + Lintong Bus 613 at 07:15 beat that entire wave by nearly ninety minutes.',
      'Toggle the 08:30 Anti-Crowd Loop in the diagram above to trace the optimal walking sequence. Walk briskly past the souvenir plaza straight to Pit 1’s eastern rail first while the vast hangar is calm, continue down the north flank to the rear restoration bay, then slip into small Pit 3 before midday queues form inside its tight walkway.',
      'Reserve Pit 2 for late morning because its best close-up viewing happens along glass-encased side galleries rather than a single crowded balcony. Around noon, step outside the museum exit and board the free shuttle bus west to Lishan Garden for the Bronze Chariots Museum—where visitor density drops dramatically.',
    ],
  },
  {
    id: 'lintong-transfer-discipline',
    eyebrow: '04 · TRANSPORT & TICKETING REALITY',
    heading: 'Getting from Central Xi’an to Lintong Without Unlicensed Detours',
    paragraphs: [
      'Avoid informal van drivers outside Xi’an Railway Station who advertise cheap “Terracotta Army” packages—many detour through private jade factories or imitation wax museums before reaching the real site. Official transit is fast, transparent, and runs every few minutes.',
      'Take Xi’an Metro Line 1 or Line 6 east to Fangzhicheng, transfer onto Metro Line 9 to Huaqingchi Station (Exit C), and board clearly marked Bus 613 directly to the Terracotta Army parking plaza (total cost under 12 CNY, ~75 minutes door-to-door). Alternatively, a direct Didi ride from Yongningmen takes 50–60 minutes for roughly 90–120 CNY.',
      'Bring your original physical passport for both the main Lintong ticket barrier and the Lishan Garden shuttle gate. Tickets cost 120 CNY year-round and include both the three excavation vaults and Lishan Garden—never pay extra for a separate “Bronze Chariots ticket” from street touts.',
    ],
  },
]

export const TERRACOTTA_EXHIBIT_FAQS: readonly FaqSchemaItem[] = [
  {
    question: 'What is the best order to visit Terracotta Army Pits 1, 2, and 3?',
    answer:
      'Enter right at 08:30 and follow Pit 1 (east rail first, then west restoration zone) → Pit 3 (compact command vault) → Pit 2 (perimeter glass cases including the Kneeling Archer) → free shuttle to Lishan Garden & Bronze Chariots Museum.',
  },
  {
    question: 'Is Lishan Garden and the Bronze Chariots Museum included in the main ticket?',
    answer:
      'Yes. Your 120 CNY Emperor Qinshihuang’s Mausoleum Site Museum ticket includes Pits 1, 2, 3, the free inter-site shuttle bus, Lishan Garden, and the underground Bronze Chariots Museum.',
  },
  {
    question: 'How long should I plan for the full Terracotta Army visit including Xi’an transfers?',
    answer:
      'Plan 3 to 3.5 hours inside the museum and Lishan Garden plus roughly 2 to 2.5 hours total round-trip transit from central Xi’an, making it a crisp half-day outing from 07:30 to 14:00.',
  },
  {
    question: 'How far ahead should foreign visitors book Terracotta Army tickets?',
    answer:
      'Book 3 to 7 days ahead during spring (April–May) and autumn (September–October), and up to 10 days ahead around public holidays. Tickets bind directly to your passport number.',
  },
  {
    question: 'Why are the terracotta warriors gray clay today instead of brightly painted?',
    answer:
      'Originally every statue was coated in raw lacquer and vivid mineral pigments (cinnabar red, azurite blue, malachite green, Han purple). After 2,200 years buried in damp soil, the lacquer layer curls and flakes off within minutes of dry air exposure, which is why archaeologists keep much of Pits 1 and 2 sealed until stabilization improves.',
  },
]

export function countTerracottaEssayWords(): number {
  const text = TERRACOTTA_EXHIBIT_ESSAY
    .flatMap(section => [section.heading, ...section.paragraphs])
    .join(' ')
  return text.trim().split(/\s+/).filter(Boolean).length
}
