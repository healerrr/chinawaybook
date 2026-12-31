import type { BilingualCardItem } from '~/utils/content/taxi-cards'
import type { FaqSchemaItem } from '~/utils/seo'

export type ArrivalAirportId = 'pek' | 'pvg' | 'can' | 'tfu' | 'xiy' | 'wkl'
export type ArrivalTimeMode = 'daytime' | 'late-night'

export interface AirportTransferOption {
  mode: string
  status: 'Available' | 'Night Service' | 'Closed' | 'Pre-Book'
  fare: string
  duration: string
  note: string
}

export interface ArrivalAirportHub {
  id: ArrivalAirportId
  codes: string
  city: string
  name: string
  region: string
  fastestRailOption: string
  railFareAndTime: string
  taxiRangeAndTime: string
  lateNightNote: string
  immigrationTip: string
  metroQrNote: string
  stayGuidePath: string
  stayGuideLabel: string
  officialSourceLabel: string
  officialSourceUrl: string
  daytimeOptions: readonly AirportTransferOption[]
  lateNightOptions: readonly AirportTransferOption[]
  /** Single-destination driver cards (one unambiguous destination per card) */
  driverCards: readonly BilingualCardItem[]
  /** Primary default driver card (alias of driverCards[0] for backward compatibility) */
  card: BilingualCardItem
}

const PEK_CARDS: readonly BilingualCardItem[] = [
  {
    id: 'arrival-pek-hotel',
    badge: 'Hotel Drop-Off',
    englishTitle: 'Take Me to My Hotel (Use Meter)',
    chineseMain: '请送我去这家酒店（打表计费）',
    pinyin: 'Qǐng sòng wǒ qù zhè jiā jiǔdiàn (dǎbiǎo jìfèi)',
    chinesePhrase: '师傅您好，我刚到北京机场，请按计价器打表送我去屏幕上的这家酒店，谢谢！',
    englishPhrase: 'Hello driver, I just arrived at Beijing airport. Please use the meter to take me to this hotel, thank you.',
    caution: 'Ignore touts inside arrivals halls; follow official “Taxi” floor markings or book inside Alipay → DiDi Travel.',
  },
  {
    id: 'arrival-pek-west-station',
    badge: 'High-Speed Rail',
    englishTitle: 'Take Me to Beijing West Railway Station',
    chineseMain: '北京西站（出发层）',
    pinyin: 'Běijīng Xīzhàn (Chūfācéng)',
    chinesePhrase: '师傅您好，我要坐高铁，请按计价器打表送我去北京西站出发层，谢谢！',
    englishPhrase: 'Hello driver, I have a high-speed train to catch. Please take me by meter to Beijing West Railway Station departures.',
  },
  {
    id: 'arrival-pek-south-station',
    badge: 'High-Speed Rail',
    englishTitle: 'Take Me to Beijing South Railway Station',
    chineseMain: '北京南站（出发层）',
    pinyin: 'Běijīng Nánzhàn (Chūfācéng)',
    chinesePhrase: '师傅您好，我要坐高铁，请按计价器打表送我去北京南站出发层，谢谢！',
    englishPhrase: 'Hello driver, I have a high-speed train to catch. Please take me by meter to Beijing South Railway Station departures.',
  },
]

const PVG_CARDS: readonly BilingualCardItem[] = [
  {
    id: 'arrival-pvg-hotel',
    badge: 'Hotel Drop-Off',
    englishTitle: 'Take Me to My Hotel (Use Meter)',
    chineseMain: '请送我去这家酒店（打表计费）',
    pinyin: 'Qǐng sòng wǒ qù zhè jiā jiǔdiàn (dǎbiǎo jìfèi)',
    chinesePhrase: '师傅您好，我刚到上海浦东机场，请按计价器打表送我去这家酒店，谢谢！',
    englishPhrase: 'Hello driver, I just arrived at Shanghai Pudong Airport. Please use the meter to take me to this hotel, thank you.',
    caution: 'Show your exact hotel address in Chinese alongside this card, or generate a combined offline PNG card.',
  },
  {
    id: 'arrival-pvg-hongqiao-rail',
    badge: 'High-Speed Rail',
    englishTitle: 'Take Me to Hongqiao Railway Station',
    chineseMain: '上海虹桥火车站（出发层）',
    pinyin: 'Shànghǎi Hóngqiáo Huǒchēzhàn (Chūfācéng)',
    chinesePhrase: '师傅您好，我要坐高铁，请按计价器打表送我去上海虹桥火车站出发层，谢谢！',
    englishPhrase: 'Hello driver, I am catching a high-speed train. Please take me by meter to Shanghai Hongqiao Railway Station departures.',
  },
  {
    id: 'arrival-pvg-shanghai-station',
    badge: 'Railway Station',
    englishTitle: 'Take Me to Shanghai Railway Station',
    chineseMain: '上海火车站（出发层）',
    pinyin: 'Shànghǎi Huǒchēzhàn (Chūfācéng)',
    chinesePhrase: '师傅您好，请按计价器打表送我去上海市区的上海火车站（不是虹桥站），谢谢！',
    englishPhrase: 'Hello driver, please take me by meter to downtown Shanghai Railway Station (not Hongqiao Station), thank you.',
  },
  {
    id: 'arrival-pvg-hongqiao-airport',
    badge: 'Airport Transfer',
    englishTitle: 'Take Me to Shanghai Hongqiao Airport',
    chineseMain: '上海虹桥国际机场（出发层）',
    pinyin: 'Shànghǎi Hóngqiáo Guójì Jīchǎng (Chūfācéng)',
    chinesePhrase: '师傅您好，我要转机，请按计价器打表送我去上海虹桥国际机场出发层，谢谢！',
    englishPhrase: 'Hello driver, I have a connecting flight. Please take me by meter to Shanghai Hongqiao International Airport departures.',
  },
]

const CAN_CARDS: readonly BilingualCardItem[] = [
  {
    id: 'arrival-can-hotel',
    badge: 'Hotel Drop-Off',
    englishTitle: 'Take Me to My Hotel in Guangzhou',
    chineseMain: '请送我去广州这家酒店（打表计费）',
    pinyin: 'Qǐng sòng wǒ qù Guǎngzhōu zhè jiā jiǔdiàn',
    chinesePhrase: '师傅您好，我刚到广州白云机场，请按计价器打表送我去这家酒店，谢谢！',
    englishPhrase: 'Hello driver, I just arrived at Guangzhou Baiyun Airport. Please take me by meter to this hotel, thank you.',
  },
  {
    id: 'arrival-can-south-station',
    badge: 'High-Speed Rail',
    englishTitle: 'Take Me to Guangzhou South Railway Station',
    chineseMain: '广州南站（出发层）',
    pinyin: 'Guǎngzhōu Nánzhàn (Chūfācéng)',
    chinesePhrase: '师傅您好，我要坐高铁，请按计价器打表送我去广州南站出发层，谢谢！',
    englishPhrase: 'Hello driver, please take me by meter to Guangzhou South Railway Station departures, thank you.',
  },
]

const TFU_CARDS: readonly BilingualCardItem[] = [
  {
    id: 'arrival-tfu-hotel',
    badge: 'Hotel Drop-Off',
    englishTitle: 'Take Me to My Hotel in Chengdu',
    chineseMain: '请送我去成都这家酒店（打表计费）',
    pinyin: 'Qǐng sòng wǒ qù Chéngdū zhè jiā jiǔdiàn',
    chinesePhrase: '师傅您好，我从天府机场出发，请走正规打表送我去这家酒店，谢谢！',
    englishPhrase: 'Hello driver, departing from Tianfu Airport—please use the meter to take me to this hotel, thank you.',
    caution: 'Tianfu (TFU) is 65 km from central Chengdu; Metro Line 18 Express is much faster and cheaper during daytime hours.',
  },
  {
    id: 'arrival-tfu-east-station',
    badge: 'High-Speed Rail',
    englishTitle: 'Take Me to Chengdu East Railway Station',
    chineseMain: '成都东站（出发层）',
    pinyin: 'Chéngdū Dōngzhàn (Chūfācéng)',
    chinesePhrase: '师傅您好，我要坐高铁，请按计价器打表送我去成都东站出发层，谢谢！',
    englishPhrase: 'Hello driver, please take me by meter to Chengdu East Railway Station departures, thank you.',
  },
]

const XIY_CARDS: readonly BilingualCardItem[] = [
  {
    id: 'arrival-xiy-hotel',
    badge: 'Hotel Drop-Off',
    englishTitle: 'Take Me to My Hotel in Xi’an',
    chineseMain: '请送我去西安这家酒店（打表计费）',
    pinyin: 'Qǐng sòng wǒ qù Xī’ān zhè jiā jiǔdiàn',
    chinesePhrase: '师傅您好，我刚到西安咸阳机场，请按计价器打表送我去这家酒店，谢谢！',
    englishPhrase: 'Hello driver, I just arrived at Xi’an Xianyang Airport. Please take me by meter to this hotel, thank you.',
  },
  {
    id: 'arrival-xiy-north-station',
    badge: 'High-Speed Rail',
    englishTitle: 'Take Me to Xi’an North Railway Station',
    chineseMain: '西安北站（出发层）',
    pinyin: 'Xī’ān Běizhàn (Chūfācéng)',
    chinesePhrase: '师傅您好，我要坐高铁，请按计价器打表送我去西安北站出发层，谢谢！',
    englishPhrase: 'Hello driver, please take me by meter to Xi’an North Railway Station departures, thank you.',
  },
]

const WKL_CARDS: readonly BilingualCardItem[] = [
  {
    id: 'arrival-wkl-240h-counter',
    badge: '240h Transit Desk',
    englishTitle: 'Where Is the 240-Hour Visa-Free Transit Counter?',
    chineseMain: '240小时过境免签办理窗口',
    pinyin: '240 xiǎoshí guòjìng miǎnqiān bànlǐ chuāngkǒu',
    chinesePhrase: '您好，我持外国护照，请问240小时过境免签办理窗口在哪里？谢谢！',
    englishPhrase: 'Hello, I hold a foreign passport. Where is the 240-hour visa-free transit permit counter? Thank you.',
  },
  {
    id: 'arrival-wkl-manual-gate',
    badge: 'Passport Gate',
    englishTitle: 'Where Is the Foreign Passport Manual Ticket Gate?',
    chineseMain: '外国护照人工检票通道',
    pinyin: 'Wàiguó hùzhào réngōng jiǎnpiào tōngdào',
    chinesePhrase: '您好，我持外国护照乘高铁，请问人工检票通道在哪里？谢谢！',
    englishPhrase: 'Hello, I am boarding the high-speed train with a foreign passport. Where is the manual passport gate? Thank you.',
  },
]

export const FIRST_DAY_AIRPORT_HUBS: readonly ArrivalAirportHub[] = [
  {
    id: 'pek',
    codes: 'PEK / PKX',
    city: 'Beijing',
    name: 'Beijing Capital (PEK) & Daxing (PKX)',
    region: 'Beijing Municipality · 240h Approved',
    fastestRailOption: 'PEK: Capital Airport Express (T2/T3 → Dongzhimen / Beixinqiao) · PKX: Daxing Airport Express (→ Caoqiao Line 10/19)',
    railFareAndTime: 'PEK ¥25 (25–30 min) · PKX ¥35 (19 min)',
    taxiRangeAndTime: 'PEK ¥110–150 (40–60 min) · PKX ¥180–230 (55–75 min)',
    lateNightNote: 'PEK Airport Express last train departs ~22:30–23:10; PKX last express departs ~23:00. After cutoff, use airport night shuttle buses, official indoor taxi queues, or DiDi via Alipay.',
    immigrationTip: 'Follow overhead “24/240-Hour Temporary Entry Permit” signs BEFORE standard foreign passport lanes; keep hotel booking & onward ticket printed or offline.',
    metroQrNote: 'Open Alipay → Transport → Beijing Metro (Beijing Rail Transit) QR code to tap straight through airport express turnstiles with zero cash.',
    stayGuidePath: '/stays/beijing-where-to-stay/',
    stayGuideLabel: 'Beijing Where to Stay Guide',
    officialSourceLabel: 'Beijing Capital International Airport (BCIA)',
    officialSourceUrl: 'https://en.bcia.com.cn/',
    daytimeOptions: [
      { mode: 'Airport Express Rail', status: 'Available', fare: '¥25 (PEK) / ¥35 (PKX)', duration: '19–30 min', note: 'Best choice during operating hours (~06:00–22:30). Connects straight to Beijing Metro.' },
      { mode: 'Official Metered Taxi', status: 'Available', fare: '¥110–150 (PEK) · ¥180–230 (PKX)', duration: '40–75 min', note: 'Follow indoor Taxi signs; door-to-door for 2+ travelers with rolling suitcases.' },
      { mode: 'DiDi (via Alipay)', status: 'Available', fare: '¥100–210', duration: '40–75 min', note: 'Follow parking-garage E-Hailing signs; fixed English destination entry.' },
    ],
    lateNightOptions: [
      { mode: 'Airport Express / Metro', status: 'Closed', fare: '—', duration: 'Cutoff ~22:30–23:10', note: 'Express trains and connecting city metro lines stop running before midnight.' },
      { mode: 'Airport Night Shuttle Bus', status: 'Night Service', fare: '¥30–40', duration: '60–80 min', note: 'Official airport night buses run after midnight toward Xidan / Beijing Railway Station; check terminal board.' },
      { mode: 'Official Metered Taxi', status: 'Available', fare: '¥135–185 (PEK) · ¥215–270 (PKX)', duration: '35–55 min', note: '20% night surcharge applies (23:00–05:00); faster due to clear highways. Ignore arrivals-hall touts.' },
      { mode: 'DiDi / Pre-Booked Transfer', status: 'Pre-Book', fare: 'Check live quote', duration: '35–55 min', note: 'Use Alipay DiDi pickup zone or pre-book an airport transfer for stress-free late arrivals.' },
    ],
    driverCards: PEK_CARDS,
    card: PEK_CARDS[0]!,
  },
  {
    id: 'pvg',
    codes: 'PVG / SHA',
    city: 'Shanghai',
    name: 'Shanghai Pudong (PVG) & Hongqiao (SHA)',
    region: 'Shanghai Municipality · 240h Approved',
    fastestRailOption: 'PVG: Metro Line 2 direct to Jing’an / East Nanjing Rd, Maglev (300 km/h → Longyang Rd), or Airport Link Line (40 min direct to Hongqiao HSR)',
    railFareAndTime: 'Line 2 ¥7 (60 min) · Maglev ¥50 (8 min + transfer) · Airport Link ¥26 (40 min)',
    taxiRangeAndTime: 'PVG ¥180–240 (50–70 min) · SHA ¥60–90 (25–40 min)',
    lateNightNote: 'PVG Metro Line 2 last downtown train runs ~22:30; Shanghai Airport Night Bus (守航夜宵线) runs from 23:00 until 45 min after the last landing toward People’s Square & Jing’an, or use official T1/T2 taxi ranks.',
    immigrationTip: 'Pudong T1/T2 both operate dedicated 240-hour transit permit counters; if connecting straight to Suzhou/Hangzhou trains, take the Airport Link Line to Hongqiao HSR.',
    metroQrNote: 'Activate Shanghai Public Transport QR inside Alipay → Transport (works on Metro Line 2, Airport Link Line, and city buses; Maglev takes separate ticket/QR).',
    stayGuidePath: '/stays/shanghai-where-to-stay/',
    stayGuideLabel: 'Shanghai Where to Stay Guide',
    officialSourceLabel: 'Shanghai Airport Authority (PVG Ground Transport)',
    officialSourceUrl: 'https://www.shanghaiairport.com/pudong/dmjt/index.html',
    daytimeOptions: [
      { mode: 'Metro Line 2 / Airport Link', status: 'Available', fare: '¥7 (Line 2) · ¥26 (Hongqiao Link)', duration: '40–60 min', note: 'Best value directly to Lujiazui, East Nanjing Rd, Jing’an, or Hongqiao HSR.' },
      { mode: 'Pudong Maglev + Line 2', status: 'Available', fare: '¥50 (¥40 w/ flight ticket)', duration: '8 min + transfer', note: 'Runs ~07:02–21:42 to Longyang Rd; best for light luggage.' },
      { mode: 'Official Metered Taxi / DiDi', status: 'Available', fare: '¥180–240 (PVG) · ¥60–90 (SHA)', duration: '50–70 min', note: 'Door-to-door from official T1/T2 taxi stands or P1/P2 DiDi garages.' },
    ],
    lateNightOptions: [
      { mode: 'Metro Line 2 & Maglev', status: 'Closed', fare: '—', duration: 'Cutoff ~21:42–22:30', note: 'Maglev ends ~21:42; Metro Line 2 from PVG ends ~22:30.' },
      { mode: 'Night Bus (守航夜宵线)', status: 'Night Service', fare: '¥20–34 (official fare)', duration: '60–90 min', note: 'Departs PVG T1/T2 from 23:00 until after the final flight; stops at Longyang Rd, Century Ave, People’s Square, Jing’an, and Hongqiao.' },
      { mode: 'Official Metered Taxi', status: 'Available', fare: '¥220–290 (incl. night rate)', duration: '45–65 min', note: '30% night tariff applies (23:00–05:00). Follow official T1/T2 Taxi signs and show one single-destination card.' },
      { mode: 'DiDi / Pre-Booked Transfer', status: 'Pre-Book', fare: 'Check live quote', duration: '45–65 min', note: 'Reliable for families or 2+ large suitcases landing after midnight.' },
    ],
    driverCards: PVG_CARDS,
    card: PVG_CARDS[0]!,
  },
  {
    id: 'can',
    codes: 'CAN',
    city: 'Guangzhou',
    name: 'Guangzhou Baiyun International (CAN)',
    region: 'Guangdong Province · 240h Approved',
    fastestRailOption: 'Metro Line 3 North Extension directly from Airport South (T1) or Airport North (T2) to Tiyu Xilu & Zhujiang New Town',
    railFareAndTime: 'Metro Line 3 ¥7–8 (40–48 min)',
    taxiRangeAndTime: '¥120–160 (45–60 min)',
    lateNightNote: 'Metro Line 3 last southbound train departs ~23:15 from Airport North (T2). Late arrivals should use Airport Express Night Buses, official T1/T2 taxi stands, or DiDi pickup garages.',
    immigrationTip: 'Baiyun T2 handles most international carriers and runs dedicated 240h transit desks; Guangdong permits province-wide stays plus cross-province travel.',
    metroQrNote: 'Activate Guangzhou Metro Pass in Alipay → Transport before walking down to the T1/T2 underground station concourse.',
    stayGuidePath: '/cities/',
    stayGuideLabel: 'Explore China City Guides',
    officialSourceLabel: 'Guangzhou Baiyun International Airport',
    officialSourceUrl: 'https://www.baiyunairport.com/',
    daytimeOptions: [
      { mode: 'Metro Line 3', status: 'Available', fare: '¥7–8', duration: '40–48 min', note: 'Direct underground rail from Airport South (T1) and Airport North (T2) to Tianhe.' },
      { mode: 'Official Metered Taxi / DiDi', status: 'Available', fare: '¥120–160', duration: '45–60 min', note: 'Best if heading to Yuexiu, Shamian Island, or carrying heavy bags.' },
    ],
    lateNightOptions: [
      { mode: 'Metro Line 3', status: 'Closed', fare: '—', duration: 'Cutoff ~23:15', note: 'Southbound metro service ends around 23:15 from T2.' },
      { mode: 'Airport Express Night Bus', status: 'Night Service', fare: '¥25–35', duration: '60–75 min', note: 'Selected airport express lines run until the final landing; check GTC counters.' },
      { mode: 'Official Metered Taxi / DiDi', status: 'Available', fare: '¥145–195', duration: '40–55 min', note: 'Follow official T1/T2 Taxi signs or designated DiDi pickup bay.' },
    ],
    driverCards: CAN_CARDS,
    card: CAN_CARDS[0]!,
  },
  {
    id: 'tfu',
    codes: 'TFU',
    city: 'Chengdu',
    name: 'Chengdu Tianfu International (TFU)',
    region: 'Sichuan (11 Designated Cities) · 240h Approved',
    fastestRailOption: 'Metro Line 18 Express (快车) from Terminal 1 & 2 Station direct to Chengdu South Railway Station → Line 1/7 transfer',
    railFareAndTime: 'Line 18 Express ¥11 (35–42 min to South Station)',
    taxiRangeAndTime: '¥190–250 (60–75 min · 65 km highway)',
    lateNightNote: 'Line 18 runs until ~23:30; Airport Express Bus Line 1 runs 24/7 directly to Chunxi Road / IFS downtown for ¥15–25.',
    immigrationTip: 'Double-check TFU (Tianfu, 65 km SE) vs. CTU (Shuangliu, 16 km SW) on every boarding pass—almost all international flights use TFU.',
    metroQrNote: 'Activate Chengdu Tianfu Tong Metro QR inside Alipay → Transport to scan straight through Line 18 gates.',
    stayGuidePath: '/stays/chengdu-where-to-stay/',
    stayGuideLabel: 'Chengdu Where to Stay Guide',
    officialSourceLabel: 'Chengdu Tianfu International Airport',
    officialSourceUrl: 'https://www.cdairport.com/',
    daytimeOptions: [
      { mode: 'Metro Line 18 Express', status: 'Available', fare: '¥11', duration: '35–42 min to South Station', note: 'Fastest link across the 65 km highway corridor; connect to Line 1 for Chunxi Rd.' },
      { mode: 'Airport Bus Line 1', status: 'Available', fare: '¥15–25', duration: '70–90 min', note: 'Direct nonstop bus to Chunxi Road / IFS downtown without metro transfers.' },
      { mode: 'Official Metered Taxi / DiDi', status: 'Available', fare: '¥190–250', duration: '60–75 min', note: 'Door-to-door convenience for groups splitting the 65 km highway fare.' },
    ],
    lateNightOptions: [
      { mode: 'Metro Line 18', status: 'Closed', fare: '—', duration: 'Cutoff ~23:30', note: 'Last express and local trains depart around 23:30.' },
      { mode: 'Airport Bus Line 1 (24/7)', status: 'Night Service', fare: '¥25 (night fare)', duration: '65–80 min', note: 'Runs 24 hours directly to downtown Chunxi Road / IFS (tickets via WeChat/Alipay or counter).' },
      { mode: 'Official Metered Taxi / DiDi', status: 'Available', fare: '¥230–300', duration: '55–70 min', note: 'Available 24/7 from the GTC taxi queue and indoor DiDi bay.' },
    ],
    driverCards: TFU_CARDS,
    card: TFU_CARDS[0]!,
  },
  {
    id: 'xiy',
    codes: 'XIY',
    city: 'Xi’an',
    name: 'Xi’an Xianyang International (XIY)',
    region: 'Shaanxi Province · 240h Approved',
    fastestRailOption: 'Metro Line 14 direct from Airport West (T1/T2/T3) to Xi’an North HSR Station → transfer to Metro Line 2 for Bell Tower / South Gate',
    railFareAndTime: 'Line 14 + Line 2 ¥8 (50–60 min total)',
    taxiRangeAndTime: '¥110–150 (45–60 min)',
    lateNightNote: 'Metro Line 14 ends around 22:20; Airport Shuttle Buses and official taxi ranks operate until the last flight lands.',
    immigrationTip: 'Metro Line 14 connects XIY directly to Xi’an North High-Speed Rail Station in 33 minutes if continuing straight toward Beijing or Chengdu.',
    metroQrNote: 'Activate Xi’an Metro Pass in Alipay → Transport; tap both at entry and exit turnstiles.',
    stayGuidePath: '/stays/xian-where-to-stay/',
    stayGuideLabel: 'Xi’an Where to Stay Guide',
    officialSourceLabel: 'Xi’an Xianyang International Airport',
    officialSourceUrl: 'https://www.xxia.com/',
    daytimeOptions: [
      { mode: 'Metro Line 14 + Line 2', status: 'Available', fare: '¥8', duration: '50–60 min', note: '33 min to Xi’an North HSR, then direct Line 2 south to Bell Tower & Yongningmen.' },
      { mode: 'Official Metered Taxi / DiDi', status: 'Available', fare: '¥110–150', duration: '45–60 min', note: 'Best door-to-door option to City Wall / South Gate hotels.' },
    ],
    lateNightOptions: [
      { mode: 'Metro Line 14', status: 'Closed', fare: '—', duration: 'Cutoff ~22:20', note: 'Metro Line 14 closes earlier than Beijing or Shanghai lines.' },
      { mode: 'Airport Shuttle Bus', status: 'Night Service', fare: '¥25', duration: '60–75 min', note: 'Bell Tower / City Wall night shuttle runs for late arrivals; confirm at GTC bus desk.' },
      { mode: 'Official Metered Taxi / DiDi', status: 'Available', fare: '¥130–175', duration: '40–55 min', note: '24/7 metered taxis at arrivals ranks; show your single-destination hotel card.' },
    ],
    driverCards: XIY_CARDS,
    card: XIY_CARDS[0]!,
  },
  {
    id: 'wkl',
    codes: 'WKL (HSR)',
    city: 'Hong Kong → Shenzhen / Guangzhou',
    name: 'Hong Kong West Kowloon High-Speed Rail Port',
    region: 'Guangdong Entry via Co-Located CIQ · 240h Approved',
    fastestRailOption: 'Direct Fuxing bullet trains to Shenzhen Futian (14 min), Shenzhen North (18 min), and Guangzhou South (47 min)',
    railFareAndTime: 'HK$75–240 (14–47 min · booked via 12306 or Trip.com)',
    taxiRangeAndTime: 'Rail port only — exit at Shenzhen North or Guangzhou South for metro/DiDi',
    lateNightNote: 'Arrive at West Kowloon Station at least 60–75 minutes before train departure to complete BOTH Hong Kong exit and Mainland China entry inside the station.',
    immigrationTip: 'Both Hong Kong exit and Mainland China immigration (including 240-hour transit permit processing) happen BEFORE you board your train at West Kowloon.',
    metroQrNote: 'Pass Mainland railway ticket gates by scanning your physical foreign passport on the manual/passport reader lane—no paper ticket required.',
    stayGuidePath: '/guides/china-high-speed-rail/',
    stayGuideLabel: 'High-Speed Rail Boarding Guide',
    officialSourceLabel: 'MTR High Speed Rail (Hong Kong West Kowloon)',
    officialSourceUrl: 'https://www.highspeed.mtr.com.hk/en/main/index.html',
    daytimeOptions: [
      { mode: 'Direct High-Speed Rail (G-Series)', status: 'Available', fare: 'HK$75–240', duration: '14–47 min', note: 'Clear HK exit & Mainland China immigration inside West Kowloon before boarding.' },
    ],
    lateNightOptions: [
      { mode: 'Cross-Border High-Speed Rail', status: 'Closed', fare: '—', duration: 'Last trains ~22:30–23:00', note: 'No overnight trains run from West Kowloon; use 24-hour Huanggang/Lok Ma Chau road crossing if crossing after 23:00.' },
    ],
    driverCards: WKL_CARDS,
    card: WKL_CARDS[0]!,
  },
] as const

export interface FirstHourStep {
  step: string
  title: string
  timing: string
  detail: string
  actionLabel: string
  actionTo: string
}

export const FIRST_60_MINUTES_STEPS: readonly FirstHourStep[] = [
  {
    step: '01',
    title: 'Switch On Your Pre-Installed China eSIM (Or Grab Airport Wi-Fi)',
    timing: 'Minutes 0–10 · At the Gate',
    detail: 'Turn on data roaming for your travel eSIM before reaching baggage claim so maps, Alipay, and hotel screenshots load promptly. If your eSIM does not connect, scan your passport at the airport’s free Wi-Fi kiosk (no Chinese phone number needed) to retrieve a temporary printed login code.',
    actionLabel: 'Compare China eSIM Options',
    actionTo: '/guides/china-esim-comparison/',
  },
  {
    step: '02',
    title: 'Clear Immigration & Keep Your Temporary Entry / Arrival Record',
    timing: 'Minutes 10–30 · Border Control',
    detail: 'Using 240-hour visa-free transit? Follow overhead “Temporary Entry Permit” signs BEFORE joining regular foreign lanes and keep your confirmed onward ticket ready. Using 30-day unilateral visa-free? Join standard foreign passport lanes directly.',
    actionLabel: 'Check 240h vs. 30-Day Entry Rules',
    actionTo: '/tools/240-hour-visa-free-checker/',
  },
  {
    step: '03',
    title: 'Activate Your City Metro QR Code Inside Alipay (Zero Cash Needed)',
    timing: 'Minutes 30–45 · Arrivals Hall',
    detail: 'Open Alipay → Transport → select your landing city (Beijing, Shanghai, Guangzhou, Chengdu, or Xi’an) and enable the local Metro QR code linked to your international Visa/Mastercard. Skip ticket machines and cash queues.',
    actionLabel: 'Alipay & WeChat Pay Walkthrough',
    actionTo: '/guides/alipay-wechat-pay-setup/',
  },
  {
    step: '04',
    title: 'Show Your Offline Chinese Hotel Card at Official Taxi / DiDi Zones',
    timing: 'Minutes 45–60 · Ground Transport',
    detail: 'Never follow unsolicited drivers in arrivals halls. Walk to marked official taxi queues or DiDi ride-hailing bays (accessible directly inside Alipay → DiDi Travel) and show your saved Chinese hotel address card.',
    actionLabel: 'Create Offline Hotel Card (PNG)',
    actionTo: '/tools/chinese-phrase-cards/',
  },
] as const

export const CHINA_EMERGENCY_NUMBERS = [
  { number: '110', label: 'Police', note: 'English operators available via major city dispatch; ask hotel staff to assist if needed. Also contact 110 + your embassy immediately for a lost passport report.' },
  { number: '120', label: 'Ambulance / Medical', note: 'Emergency ambulance dispatch nationwide; international clinics operate in Beijing, Shanghai, Guangzhou, and Chengdu.' },
  { number: '12367', label: 'NIA Immigration Hotline (24/7)', note: 'Official National Immigration Administration multilingual English hotline for 240h transit, lost passport exit permits, and visa questions.' },
  { number: '119', label: 'Fire Emergency', note: 'National fire and rescue service.' },
] as const

export const FIRST_DAY_FAQS: readonly FaqSchemaItem[] = [
  {
    question: 'Can I get airport Wi-Fi in China without a Chinese phone number?',
    answer:
      'Yes. Major international terminals including Beijing PEK/PKX, Shanghai PVG, Guangzhou CAN, Chengdu TFU, and Xi’an XIY provide free self-service Wi-Fi kiosks where you scan your foreign passport to print or display a temporary login code—no local SIM required. However, airport Wi-Fi does not bypass Mainland firewall blocks, so an international-routed China eSIM remains essential for Google, Gmail, and WhatsApp.',
  },
  {
    question: 'Do I need Chinese Yuan (RMB) cash when I land at the airport?',
    answer:
      'Usually no, as long as your Alipay or WeChat Pay app is verified with a foreign Visa or Mastercard before landing. Airport express trains, city metros, official taxis, DiDi, and airport convenience stores all accept Alipay/WeChat QR codes. Carrying ¥200–300 in small notes (withdrawn via a Bank of China or ICBC airport ATM) is simply a backup if your home bank temporarily flags a card transaction.',
  },
  {
    question: 'What if I land after midnight and the airport metro has closed?',
    answer:
      'Most airport metro lines stop between 22:20 and 23:30. Switch the planner above to “Late Night / After Midnight” to compare official night airport buses (such as Shanghai Pudong’s 守航夜宵线 and Chengdu Tianfu’s 24-hour Bus Line 1), official metered taxi ranks, and indoor DiDi pickup bays. Always keep your hotel’s Chinese name and street address saved as an offline image.',
  },
  {
    question: 'How do I check in at my Chinese hotel as a foreign guest?',
    answer:
      'Present your physical passport at reception—hotels that can complete foreign-guest registration file your temporary residence registration electronically during check-in, so you do not need to visit a local police station separately.',
  },
  {
    question: 'Who do I call if I have an urgent visa, lost passport, or medical question after landing?',
    answer:
      'Call China’s official National Immigration Administration (NIA) 24/7 multilingual service hotline at 12367 (dial +86-10-12367 from an international roaming SIM) for visa or lost-passport exit procedures, 110 for police (needed for a lost-passport police receipt), and 120 for emergency medical ambulance dispatch.',
  },
] as const
