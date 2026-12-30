import type { BilingualCardItem } from '~/utils/content/taxi-cards'
import type { FaqSchemaItem } from '~/utils/seo'

export type ArrivalAirportId = 'pek' | 'pvg' | 'can' | 'tfu' | 'xiy' | 'wkl'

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
  card: BilingualCardItem
}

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
    lateNightNote: 'PEK Airport Express last train departs ~22:30–23:10; PKX last express departs ~23:00. After cutoff, use official indoor taxi queues or DiDi via Alipay.',
    immigrationTip: 'Follow overhead “24/240-Hour Temporary Entry Permit” signs BEFORE standard foreign passport lanes; keep hotel booking & onward ticket printed or offline.',
    metroQrNote: 'Open Alipay → Transport → Beijing Metro (Beijing Rail Transit) QR code to tap straight through airport express turnstiles with zero cash.',
    stayGuidePath: '/stays/beijing-where-to-stay/',
    stayGuideLabel: 'Beijing Where to Stay Guide',
    card: {
      id: 'arrival-pek-downtown',
      badge: 'Beijing Arrival',
      englishTitle: 'Beijing Official Taxi / DiDi Pickup & Dongcheng Hotel',
      chineseMain: '请送我去东城区酒店（打表计费）',
      pinyin: 'Qǐng sòng wǒ qù Dōngchéngqū jiǔdiàn (dǎbiǎo jìfèi)',
      chinesePhrase: '师傅您好，我刚到北京机场，请按计价器打表送我去这家酒店，谢谢！',
      englishPhrase: 'Hello driver, I just arrived at Beijing airport. Please use the meter to take me to this hotel, thank you.',
      caution: 'Always ignore touts inside arrivals halls; follow official “Taxi” floor markings or book inside DiDi mini-program.',
    },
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
    lateNightNote: 'PVG Metro Line 2 last downtown train runs ~22:30; Airport Night Bus (守航夜宵线) runs after 23:00 to People’s Square & Jing’an, or use official T1/T2 taxi ranks.',
    immigrationTip: 'Pudong T1/T2 both operate dedicated 240-hour transit permit counters; if connecting straight to Suzhou/Hangzhou trains, take the Airport Link Line to Hongqiao HSR.',
    metroQrNote: 'Activate Shanghai Public Transport QR inside Alipay → Transport (works on Metro Line 2, Airport Link Line, and city buses; Maglev takes separate ticket/QR).',
    stayGuidePath: '/stays/shanghai-where-to-stay/',
    stayGuideLabel: 'Shanghai Where to Stay Guide',
    card: {
      id: 'arrival-pvg-downtown',
      badge: 'Shanghai Arrival',
      englishTitle: 'Shanghai Pudong (PVG) to Downtown / Hongqiao Transfer',
      chineseMain: '我去上海市区酒店 / 虹桥火车站',
      pinyin: 'Wǒ qù Shànghǎi shìqū jiǔdiàn / Hóngqiáo Huǒchēzhàn',
      chinesePhrase: '师傅您好，请打表送我去上海市区这家酒店（或上海虹桥火车站出发层），谢谢！',
      englishPhrase: 'Hello driver, please take me by meter to this downtown Shanghai hotel (or Shanghai Hongqiao Railway Station departures), thank you.',
    },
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
    lateNightNote: 'Metro Line 3 last southbound train departs ~23:15 from Airport North (T2). Late arrivals should use official T1/T2 taxi stands or DiDi pickup garages.',
    immigrationTip: 'Baiyun T2 handles most international carriers and runs dedicated 240h transit desks; Guangdong permits province-wide stays plus cross-province travel.',
    metroQrNote: 'Activate Guangzhou Metro Pass in Alipay → Transport before walking down to the T1/T2 underground station concourse.',
    stayGuidePath: '/cities/',
    stayGuideLabel: 'Explore China City Guides',
    card: {
      id: 'arrival-can-downtown',
      badge: 'Guangzhou Arrival',
      englishTitle: 'Guangzhou Baiyun Airport (CAN) to Tianhe / Yuexiu',
      chineseMain: '请送我去广州市区酒店（天河/越秀）',
      pinyin: 'Qǐng sòng wǒ qù Guǎngzhōu shìqū jiǔdiàn',
      chinesePhrase: '师傅您好，请按计价器打表送我去广州市区这家酒店，谢谢！',
      englishPhrase: 'Hello driver, please take me by meter to this hotel in central Guangzhou, thank you.',
    },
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
    card: {
      id: 'arrival-tfu-downtown',
      badge: 'Chengdu Arrival',
      englishTitle: 'Chengdu Tianfu (TFU) to Chunxi Road / Taikoo Li',
      chineseMain: '请送我去春熙路 / 太古里附近酒店',
      pinyin: 'Qǐng sòng wǒ qù Chūnxīlù / Tàigǔlǐ fùjìn jiǔdiàn',
      chinesePhrase: '师傅您好，我从天府机场出发，请走正规打表送我去春熙路/太古里这家酒店，谢谢！',
      englishPhrase: 'Hello driver, departing from Tianfu Airport—please use the meter to take me to this hotel near Chunxi Road / Taikoo Li.',
      caution: 'Tianfu (TFU) is 65 km from central Chengdu; Line 18 Express is far faster and cheaper than daytime taxis.',
    },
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
    card: {
      id: 'arrival-xiy-southgate',
      badge: 'Xi’an Arrival',
      englishTitle: 'Xi’an Airport (XIY) to South Gate (Yongningmen) / Bell Tower',
      chineseMain: '请送我去西安永宁门（南门）附近酒店',
      pinyin: 'Qǐng sòng wǒ qù Xī’ān Yǒngníngmén (Nánmén) fùjìn jiǔdiàn',
      chinesePhrase: '师傅您好，请按计价器打表送我去西安永宁门（南门）或钟楼附近这家酒店，谢谢！',
      englishPhrase: 'Hello driver, please take me by meter to this hotel near Xi’an South Gate (Yongningmen) or Bell Tower, thank you.',
    },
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
    card: {
      id: 'arrival-wkl-gate',
      badge: 'West Kowloon Rail',
      englishTitle: 'Foreign Passport Manual Gate & 240h Transit Counter',
      chineseMain: '外国护照人工通道 / 240小时过境免签窗口',
      pinyin: 'Wàiguó hùzhào réngōng tōngdào / 240 xiǎoshí guòjìng miǎnqiān chuāngkǒu',
      chinesePhrase: '您好，我持外国护照，请问240小时过境免签办理窗口或人工检票通道在哪里？谢谢！',
      englishPhrase: 'Hello, I hold a foreign passport. Where is the 240-hour visa-free transit counter or manual passport ticket lane?',
    },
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
    detail: 'Turn on data roaming for your travel eSIM before reaching baggage claim so maps, Alipay, and hotel screenshots load immediately. If your eSIM fails, scan your passport at the airport’s free Wi-Fi kiosk (no Chinese phone number needed) to retrieve a temporary SMS/printed code.',
    actionLabel: 'Compare China eSIM Options',
    actionTo: '/guides/china-esim-comparison/',
  },
  {
    step: '02',
    title: 'Clear Immigration & Keep Your Temporary Entry / Arrival Record',
    timing: 'Minutes 10–30 · Border Control',
    detail: 'Using 240-hour visa-free transit? Follow overhead “Temporary Entry Permit” signs BEFORE joining regular foreign lanes and keep your confirmed onward ticket ready. Using 30-day unilateral visa-free? Join standard foreign passport lanes directly.',
    actionLabel: 'Verify 240h vs. 30-Day Entry Rules',
    actionTo: '/tools/240-hour-visa-free-checker/',
  },
  {
    step: '03',
    title: 'Activate Your City Metro QR Code Inside Alipay (Zero Cash Needed)',
    timing: 'Minutes 30–45 · Arrivals Hall',
    detail: 'Open Alipay → Transport → select your landing city (Beijing, Shanghai, Guangzhou, Chengdu, or Xi’an) and enable the local Metro QR code linked to your foreign Visa/Mastercard. Skip ticket machines and cash queues.',
    actionLabel: 'Alipay & WeChat Pay Walkthrough',
    actionTo: '/guides/alipay-wechat-pay-setup/',
  },
  {
    step: '04',
    title: 'Show Your Offline Chinese Hotel Card at Official Taxi / DiDi Zones',
    timing: 'Minutes 45–60 · Ground Transport',
    detail: 'Never follow unsolicited drivers in arrivals halls. Walk to marked official taxi queues or DiDi ride-hailing bays (accessible directly inside Alipay → DiDi Travel) and show your saved Chinese hotel address card.',
    actionLabel: 'Create Offline PNG Hotel Card',
    actionTo: '/tools/chinese-phrase-cards/',
  },
] as const

export const CHINA_EMERGENCY_NUMBERS = [
  { number: '110', label: 'Police', note: 'English operators available via major city dispatch; ask hotel staff to assist if needed.' },
  { number: '120', label: 'Ambulance / Medical', note: 'Emergency ambulance dispatch nationwide.' },
  { number: '12367', label: 'NIA Immigration Hotline (24/7)', note: 'Official National Immigration Administration multilingual English hotline for 240h transit & visa questions.' },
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
      'Most airport metro lines stop between 22:20 and 23:30. After cutoff, ignore touts inside arrivals and follow overhead signs to the official metered taxi queue or the designated indoor DiDi pickup bay (booked inside Alipay’s English DiDi mini-program). Keep your hotel’s Chinese name and street address saved as an offline image.',
  },
  {
    question: 'How do I check in at my Chinese hotel as a foreign guest?',
    answer:
      'Present your physical passport at reception—hotels legally register foreign guests with local public security authorities automatically during check-in (you do not need to visit a police station separately when staying at a licensed hotel).',
  },
  {
    question: 'Who do I call if I have an urgent visa or 240-hour transit question after landing?',
    answer:
      'Call China’s official National Immigration Administration (NIA) 24/7 multilingual service hotline at 12367 (dial +86-10-12367 from an international roaming SIM) and select the English prompt for authoritative policy guidance.',
  },
] as const
