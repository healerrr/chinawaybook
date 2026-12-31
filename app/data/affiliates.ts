export type AffiliatePartnerId = 'trip_com' | 'airalo' | 'holafly'

export type AffiliateCategory = 'hotels' | 'trains' | 'flights' | 'esim'

export interface AffiliatePartnerConfig {
  id: AffiliatePartnerId
  name: string
  tagline: string
  baseUrl: string
  subIdParam: string
  defaultParams: Record<string, string>
  disclosureNote: string
}

export interface AffiliatePlacement {
  id: AffiliatePlacementId
  partner: AffiliatePartnerId
  category: AffiliateCategory
  sid: string
  path: string
  query?: Record<string, string>
  title: string
  description: string
  ctaLabel: string
  badge?: string
}

export interface ResolvedAffiliatePlacement extends AffiliatePlacement {
  partnerInfo: AffiliatePartnerConfig
  url: string
}

export interface AffiliateClickPayload {
  event: 'affiliate_click'
  partner: AffiliatePartnerId
  page_slug: string
  placement: string
}

export type AffiliatePlacementId =
  | 'home-esim-airalo'
  | 'visa-step1-airalo-esim'
  | 'visa-step2-trip-trains'
  | 'visa-step3-trip-hotels'
  | 'itinerary-trains-trip'
  | 'itinerary-hotels-trip'
  | 'landmark-forbidden-city-hotels'
  | 'landmark-terracotta-trains'
  | 'landmark-terracotta-hotels'
  | 'landmark-zhangjiajie-hotels'
  | 'landmark-liriver-hotels'
  | 'landmark-chengdu-hotels'
  | 'landmark-suzhou-hotels'
  | 'landmark-great-wall-hotels'
  | 'guide-esim-airalo'
  | 'guide-esim-holafly'
  | 'guide-trains-trip'
  | 'guide-payments-esim'
  | 'budget-result-trains-trip'
  | 'budget-result-hotels-trip'
  | 'stay-beijing-trip'
  | 'stay-xian-trip'
  | 'stay-zhangjiajie-trip'
  | 'stay-guilin-trip'
  | 'stay-shanghai-trip'
  | 'stay-chengdu-trip'

export const AFFILIATE_PARTNERS: Record<AffiliatePartnerId, AffiliatePartnerConfig> = {
  trip_com: {
    id: 'trip_com',
    name: 'Trip.com',
    tagline: 'Foreign-passport friendly China rail tickets, hotels, and domestic flights',
    baseUrl: 'https://www.trip.com',
    subIdParam: 'sid',
    defaultParams: {
      locale: 'en-US',
      curr: 'USD',
    },
    disclosureNote: 'Affiliate partner — booking via this link supports ChinaWaybook at no extra cost.',
  },
  airalo: {
    id: 'airalo',
    name: 'Airalo',
    tagline: 'Prepaid China & regional eSIM data plans with built-in international routing',
    baseUrl: 'https://www.airalo.com',
    subIdParam: 'sub_id',
    defaultParams: {
      utm_source: 'chinawaybook',
      utm_medium: 'affiliate',
    },
    disclosureNote: 'Affiliate partner — helps fund independent field reporting at no extra cost to you.',
  },
  holafly: {
    id: 'holafly',
    name: 'Holafly',
    tagline: 'Unlimited-data China eSIM plans with pre-departure QR setup',
    baseUrl: 'https://esim.holafly.com',
    subIdParam: 'subid',
    defaultParams: {
      utm_source: 'chinawaybook',
      utm_medium: 'affiliate',
    },
    disclosureNote: 'Affiliate partner — supports independent travel guides at no added cost.',
  },
}

export const AFFILIATE_PLACEMENTS: Record<AffiliatePlacementId, AffiliatePlacement> = {
  'home-esim-airalo': {
    id: 'home-esim-airalo',
    partner: 'airalo',
    category: 'esim',
    sid: 'c3d_home_esim_airalo',
    path: '/china-esim',
    title: 'Land Connected with a Pre-Installed China eSIM',
    description:
      'Activate data before boarding so maps, Alipay, WeChat Pay, and translation work the moment you clear immigration.',
    ctaLabel: 'Check Airalo China eSIMs',
    badge: 'Pre-Departure Essential',
  },
  'visa-step1-airalo-esim': {
    id: 'visa-step1-airalo-esim',
    partner: 'airalo',
    category: 'esim',
    sid: 'c3d_visa_step1_esim',
    path: '/china-esim',
    title: 'Step 1: Set Up Mobile Data Before Landing',
    description:
      'Choose a flexible 7-day or 15-day China eSIM plan with international routing for uninterrupted navigation.',
    ctaLabel: 'Compare Airalo Plans',
    badge: 'Step 1 · Connectivity',
  },
  'visa-step2-trip-trains': {
    id: 'visa-step2-trip-trains',
    partner: 'trip_com',
    category: 'trains',
    sid: 'c3d_visa_step2_trains',
    path: '/trains/china/',
    title: 'Step 2: Reserve High-Speed Rail with a Foreign Passport',
    description:
      'Search English timetables, seat classes, and online e-ticket booking for intercity bullet trains across China.',
    ctaLabel: 'Search China Bullet Trains',
    badge: 'Step 2 · Transport',
  },
  'visa-step3-trip-hotels': {
    id: 'visa-step3-trip-hotels',
    partner: 'trip_com',
    category: 'hotels',
    sid: 'c3d_visa_step3_hotels',
    path: '/hotels/',
    title: 'Step 3: Book First-Night Arrival Hotels in China',
    description:
      'Filter verified foreign-guest-friendly hotels near major arrival airports and metro interchanges with free cancellation.',
    ctaLabel: 'Browse China Arrival Hotels',
    badge: 'Step 3 · First Night',
  },
  'itinerary-trains-trip': {
    id: 'itinerary-trains-trip',
    partner: 'trip_com',
    category: 'trains',
    sid: 'c3d_itinerary_10d_trains',
    path: '/trains/china/',
    title: 'Reserve Your Corridor Bullet Trains in English',
    description:
      'Book Beijing, Xi’an, Chengdu, Zhangjiajie, Guilin, and Shanghai high-speed trains up to 15 days ahead using your foreign passport.',
    ctaLabel: 'Search China Rail Tickets',
    badge: 'Corridor Rail · 12306 Partner',
  },
  'itinerary-hotels-trip': {
    id: 'itinerary-hotels-trip',
    partner: 'trip_com',
    category: 'hotels',
    sid: 'c3d_itinerary_10d_hotels',
    path: '/hotels/',
    query: { city: 'beijing' },
    title: 'Compare Foreign-Friendly Hotels Along Your Route',
    description:
      'Lock in refundable 4-star and boutique rooms near major metro interchanges, heritage gates, and karst valleys with clear English policies.',
    ctaLabel: 'Browse Corridor Hotels',
    badge: 'Route Stays · Refundable',
  },
  'landmark-forbidden-city-hotels': {
    id: 'landmark-forbidden-city-hotels',
    partner: 'trip_com',
    category: 'hotels',
    sid: 'c3d_landmark_forbidden_city_hotels',
    path: '/hotels/beijing-hotels-list-1/',
    title: 'Stay Within Walking Distance of the Forbidden City',
    description:
      'Choose Dongcheng, Wangfujing, or Qianmen hotels so you reach the South Meridian Gate early without cross-city rush hour.',
    ctaLabel: 'View Palace Area Hotels',
    badge: 'Beijing · Central Axis',
  },
  'landmark-terracotta-trains': {
    id: 'landmark-terracotta-trains',
    partner: 'trip_com',
    category: 'trains',
    sid: 'c3d_landmark_terracotta_trains',
    path: '/trains/china/',
    query: { departure: 'beijing', arrival: 'xian' },
    title: 'Book the 4.5-Hour Beijing to Xi’an Bullet Train',
    description:
      'Ride direct G-series Fuxing trains from Beijing West to Xi’an North with passport-linked electronic boarding.',
    ctaLabel: 'Check Beijing–Xi’an Trains',
    badge: 'Direct Bullet Train',
  },
  'landmark-terracotta-hotels': {
    id: 'landmark-terracotta-hotels',
    partner: 'trip_com',
    category: 'hotels',
    sid: 'c3d_landmark_terracotta_hotels',
    path: '/hotels/xian-hotels-list-10/',
    title: 'Stay Near Xi’an South Gate or Metro Line 2',
    description:
      'Base yourself near Yongningmen or Bell Tower for easy transfers to Xi’an North HSR Station and Lintong District shuttles.',
    ctaLabel: 'Compare Xi’an Hotels',
    badge: 'Xi’an · Basecamp',
  },
  'landmark-zhangjiajie-hotels': {
    id: 'landmark-zhangjiajie-hotels',
    partner: 'trip_com',
    category: 'hotels',
    sid: 'c3d_landmark_zhangjiajie_hotels',
    path: '/hotels/',
    query: { city: 'zhangjiajie' },
    title: 'Book Wulingyuan East Gate Hotels for 07:30 Park Entry',
    description:
      'Staying within 10 minutes of the Wulingyuan Mark Gate lets you beat tour buses to the Bailong Elevator and Avatar Pillar.',
    ctaLabel: 'Browse Wulingyuan Stays',
    badge: 'East Gate Advantage',
  },
  'landmark-liriver-hotels': {
    id: 'landmark-liriver-hotels',
    partner: 'trip_com',
    category: 'hotels',
    sid: 'c3d_landmark_liriver_hotels',
    path: '/hotels/',
    query: { city: 'yangshuo' },
    title: 'Compare Guilin Pier & Yangshuo Yulong River Hotels',
    description:
      'Pair one night in Guilin before the morning Zhujiang Pier cruise with serene karst-view boutique hotels in Yangshuo.',
    ctaLabel: 'View Guilin & Yangshuo Stays',
    badge: 'Karst Valley Stays',
  },
  'landmark-chengdu-hotels': {
    id: 'landmark-chengdu-hotels',
    partner: 'trip_com',
    category: 'hotels',
    sid: 'c3d_landmark_chengdu_hotels',
    path: '/hotels/chengdu-hotels-list-28/',
    title: 'Stay Near Metro Line 3 or Taikoo Li for 07:30 Panda Base Entry',
    description:
      'Compare foreign-passport-verified Chengdu hotels near Chunxi Road, Wenshu Monastery, and Kuanzhai Alley for easy morning transit.',
    ctaLabel: 'Browse Chengdu Hotels',
    badge: 'Chengdu · Panda Base',
  },
  'landmark-suzhou-hotels': {
    id: 'landmark-suzhou-hotels',
    partner: 'trip_com',
    category: 'hotels',
    sid: 'c3d_landmark_suzhou_hotels',
    path: '/hotels/',
    query: { city: 'suzhou' },
    title: 'Compare Suzhou Pingjiang Canal Stays or Shanghai Rail Tickets',
    description:
      'Stay overnight in a whitewashed Suzhou courtyard beside Humble Administrator’s Garden to enter cleanly at 07:30 before Shanghai day-trippers.',
    ctaLabel: 'View Suzhou Courtyard Stays',
    badge: 'Jiangnan · Old Town',
  },
  'landmark-great-wall-hotels': {
    id: 'landmark-great-wall-hotels',
    partner: 'trip_com',
    category: 'hotels',
    sid: 'c3d_landmark_great_wall_hotels',
    path: '/hotels/beijing-hotels-list-1/',
    title: 'Compare Dongcheng & Mutianyu Foothill Boutique Stays',
    description:
      'Stay near Dongzhimen for the 07:30 direct Great Wall shuttle—or overnight inside a quiet Huairou village courtyard steps from Mutianyu.',
    ctaLabel: 'Browse Beijing & Mutianyu Stays',
    badge: 'Great Wall Basecamp',
  },
  'guide-esim-airalo': {
    id: 'guide-esim-airalo',
    partner: 'airalo',
    category: 'esim',
    sid: 'c3d_guide_esim_airalo',
    path: '/china-esim',
    title: 'Airalo China & Asialink eSIMs',
    description: 'Best value for light-to-moderate data users needing reliable 5G/4G coverage across mainland cities.',
    ctaLabel: 'View Airalo Pricing',
    badge: 'Best Value',
  },
  'guide-esim-holafly': {
    id: 'guide-esim-holafly',
    partner: 'holafly',
    category: 'esim',
    sid: 'c3d_guide_esim_holafly',
    path: '/esim-china/',
    title: 'Holafly Unlimited China eSIM',
    description: 'Unlimited data by exact trip length—ideal for heavy map use, video calls, and multi-city rail days.',
    ctaLabel: 'View Holafly Unlimited',
    badge: 'Unlimited Data',
  },
  'guide-trains-trip': {
    id: 'guide-trains-trip',
    partner: 'trip_com',
    category: 'trains',
    sid: 'c3d_guide_trains_trip',
    path: '/trains/china/',
    title: 'Book China High-Speed Trains in English',
    description: 'Check live Fuxing & Hexie schedules, reserve 15 days ahead, and link tickets directly to your passport.',
    ctaLabel: 'Check Train Schedules',
    badge: 'Official Partner Flow',
  },
  'guide-payments-esim': {
    id: 'guide-payments-esim',
    partner: 'airalo',
    category: 'esim',
    sid: 'c3d_guide_payments_esim',
    path: '/china-esim',
    title: 'Keep Alipay & WeChat Pay Working with Pre-Installed Data',
    description:
      'QR code payments require a reliable mobile connection at cafes, metro turnstiles, and taxis—land connected from minute one.',
    ctaLabel: 'Get a China eSIM First',
    badge: 'Payment Prerequisite',
  },
  'budget-result-trains-trip': {
    id: 'budget-result-trains-trip',
    partner: 'trip_com',
    category: 'trains',
    sid: 'c3d_budget_result_trains',
    path: '/trains/china/',
    title: 'Check Live High-Speed Rail Fares for Your Selected Route',
    description:
      'Compare exact 2nd, 1st, and Business Class Fuxing bullet-train prices in English and book passport-linked e-tickets 15 days ahead.',
    ctaLabel: 'Check Live Rail Fares',
    badge: 'Decision Step · Rail',
  },
  'budget-result-hotels-trip': {
    id: 'budget-result-hotels-trip',
    partner: 'trip_com',
    category: 'hotels',
    sid: 'c3d_budget_result_hotels',
    path: '/hotels/',
    query: { city: 'beijing' },
    title: 'Compare Verified Foreign-Friendly Hotels in Your Tier',
    description:
      'Benchmark actual nightly rates against this estimate with refundable foreign-guest-friendly hotels near major metro interchanges.',
    ctaLabel: 'Compare Live Hotel Rates',
    badge: 'Decision Step · Stays',
  },
  'stay-beijing-trip': {
    id: 'stay-beijing-trip',
    partner: 'trip_com',
    category: 'hotels',
    sid: 'c3d_stay_beijing_trip',
    path: '/hotels/beijing-hotels-list-1/',
    title: 'Compare Verified Beijing Neighborhood Hotels',
    description: 'Curated stays near Dongcheng, Wangfujing, and Qianmen with easy metro access to the Forbidden City.',
    ctaLabel: 'Check Beijing Rates',
    badge: 'Beijing Stays',
  },
  'stay-xian-trip': {
    id: 'stay-xian-trip',
    partner: 'trip_com',
    category: 'hotels',
    sid: 'c3d_stay_xian_trip',
    path: '/hotels/xian-hotels-list-10/',
    title: 'Compare Verified Xi’an Neighborhood Hotels',
    description: 'Stay inside the South Gate City Wall or near Metro Line 2 for direct Terracotta Army & rail transfers.',
    ctaLabel: 'Check Xi’an Rates',
    badge: 'Xi’an Stays',
  },
  'stay-zhangjiajie-trip': {
    id: 'stay-zhangjiajie-trip',
    partner: 'trip_com',
    category: 'hotels',
    sid: 'c3d_stay_zhangjiajie_trip',
    path: '/hotels/',
    query: { city: 'zhangjiajie' },
    title: 'Compare Wulingyuan East Gate & Downtown Zhangjiajie Stays',
    description: 'Filter foreign-guest-friendly boutique hotels within walking distance of Wulingyuan Mark Gate or Tianmen Cableway.',
    ctaLabel: 'Check Zhangjiajie Rates',
    badge: 'Zhangjiajie Stays',
  },
  'stay-guilin-trip': {
    id: 'stay-guilin-trip',
    partner: 'trip_com',
    category: 'hotels',
    sid: 'c3d_stay_guilin_trip',
    path: '/hotels/',
    query: { city: 'yangshuo' },
    title: 'Compare Guilin Riverside & Yangshuo Yulong Valley Hotels',
    description: 'Pair one night near Guilin’s morning Zhujiang Pier shuttle with quiet karst-facing retreats along the Yulong River.',
    ctaLabel: 'Check Guilin & Yangshuo Rates',
    badge: 'Guilin & Yangshuo',
  },
  'stay-shanghai-trip': {
    id: 'stay-shanghai-trip',
    partner: 'trip_com',
    category: 'hotels',
    sid: 'c3d_stay_shanghai_trip',
    path: '/hotels/shanghai-hotels-list-2/',
    title: 'Compare Former French Concession, Jing’an & Bund Hotels',
    description: 'Filter foreign-passport-friendly Shanghai stays along Metro Line 2 and Line 10 for direct PVG and Hongqiao HSR access.',
    ctaLabel: 'Check Shanghai Rates',
    badge: 'Shanghai Stays',
  },
  'stay-chengdu-trip': {
    id: 'stay-chengdu-trip',
    partner: 'trip_com',
    category: 'hotels',
    sid: 'c3d_stay_chengdu_trip',
    path: '/hotels/chengdu-hotels-list-28/',
    title: 'Compare Taikoo Li, Kuanzhai Alley & Wenshu Monastery Hotels',
    description: 'Browse verified foreign-guest-friendly Chengdu stays along Metro Lines 2 and 3 for direct Chengdu East HSR and Panda Base connections.',
    ctaLabel: 'Check Chengdu Rates',
    badge: 'Chengdu Stays',
  },
}

export interface AffiliatePlacementOverrides {
  sid?: string
  tripAllianceId?: string
  pathOverride?: string
  queryOverride?: Record<string, string>
  titleOverride?: string
  descriptionOverride?: string
  ctaLabelOverride?: string
  badgeOverride?: string
}

export interface BudgetCityAffiliateTarget {
  id: 'beijing' | 'xian' | 'zhangjiajie' | 'guilin' | 'chengdu' | 'shanghai'
  name: string
  railSlug: string
  hotelPath: string
  hotelQuery?: Record<string, string>
  stayGuidePath: string
  stayAreaSummary: string
}

export const BUDGET_CITY_AFFILIATE_MAP: Record<BudgetCityAffiliateTarget['id'], BudgetCityAffiliateTarget> = {
  beijing: {
    id: 'beijing',
    name: 'Beijing',
    railSlug: 'beijing',
    hotelPath: '/hotels/beijing-hotels-list-1/',
    stayGuidePath: '/stays/beijing-where-to-stay/',
    stayAreaSummary: 'Dongcheng, Wangfujing & Qianmen near Forbidden City metro hubs',
  },
  xian: {
    id: 'xian',
    name: 'Xi’an',
    railSlug: 'xian',
    hotelPath: '/hotels/xian-hotels-list-10/',
    stayGuidePath: '/stays/xian-where-to-stay/',
    stayAreaSummary: 'South Gate City Wall & Metro Line 2 for Xi’an North HSR access',
  },
  zhangjiajie: {
    id: 'zhangjiajie',
    name: 'Zhangjiajie',
    railSlug: 'zhangjiajie',
    hotelPath: '/hotels/',
    hotelQuery: { city: 'zhangjiajie' },
    stayGuidePath: '/stays/zhangjiajie-where-to-stay/',
    stayAreaSummary: 'Wulingyuan East Gate (10 min to Bailong lift) & Tianmen Cableway base',
  },
  guilin: {
    id: 'guilin',
    name: 'Guilin & Yangshuo',
    railSlug: 'guilin',
    hotelPath: '/hotels/',
    hotelQuery: { city: 'yangshuo' },
    stayGuidePath: '/stays/guilin-yangshuo-where-to-stay/',
    stayAreaSummary: 'Guilin pier night + Yangshuo Yulong River karst valley stays',
  },
  chengdu: {
    id: 'chengdu',
    name: 'Chengdu',
    railSlug: 'chengdu',
    hotelPath: '/hotels/chengdu-hotels-list-28/',
    stayGuidePath: '/stays/chengdu-where-to-stay/',
    stayAreaSummary: 'Taikoo Li, Wenshu Monastery & Metro Line 3 for Panda Base + HSR',
  },
  shanghai: {
    id: 'shanghai',
    name: 'Shanghai',
    railSlug: 'shanghai',
    hotelPath: '/hotels/shanghai-hotels-list-2/',
    stayGuidePath: '/stays/shanghai-where-to-stay/',
    stayAreaSummary: 'Former French Concession, Jing’an & Bund along Metro Line 2 / 10',
  },
}

export interface CityHotelAffiliateTarget {
  cityLabel: string | null
  hotelPath: string
  hotelQuery: Record<string, string>
  title: string
  description: string
  ctaLabel: string
  badge: string
}

const CANONICAL_TRIP_CITY_PATHS: Record<string, { label: string, path: string, query: Record<string, string>, areas: string }> = {
  beijing: {
    label: 'Beijing',
    path: '/hotels/beijing-hotels-list-1/',
    query: {},
    areas: 'Dongcheng, Wangfujing, Qianmen, and PEK/PKX Airport Express corridors',
  },
  shanghai: {
    label: 'Shanghai',
    path: '/hotels/shanghai-hotels-list-2/',
    query: {},
    areas: 'Former French Concession, Jing’an, The Bund, and Metro Line 2 / PVG & Hongqiao hubs',
  },
  guangzhou: {
    label: 'Guangzhou',
    path: '/hotels/',
    query: { city: 'guangzhou' },
    areas: 'Tianhe, Zhujiang New Town, Yuexiu, and Metro Line 3 Baiyun (CAN) Airport access',
  },
  shenzhen: {
    label: 'Shenzhen',
    path: '/hotels/',
    query: { city: 'shenzhen' },
    areas: 'Futian CBD, Luohu, and Shenzhen North HSR hubs right past West Kowloon CIQ',
  },
  chengdu: {
    label: 'Chengdu',
    path: '/hotels/chengdu-hotels-list-28/',
    query: {},
    areas: 'Taikoo Li, Chunxi Road, Wenshu Monastery, and Line 18 Tianfu (TFU) Airport express',
  },
  xian: {
    label: 'Xi’an',
    path: '/hotels/xian-hotels-list-10/',
    query: {},
    areas: 'South Gate City Wall, Bell Tower, and Metro Line 2 / Xi’an North HSR connections',
  },
  zhangjiajie: {
    label: 'Zhangjiajie',
    path: '/hotels/',
    query: { city: 'zhangjiajie' },
    areas: 'Wulingyuan East Gate and Tianmen Mountain Cableway base',
  },
  guilin: {
    label: 'Guilin & Yangshuo',
    path: '/hotels/',
    query: { city: 'guilin' },
    areas: 'Guilin Two Rivers & Four Lakes and morning Zhujiang Pier shuttle zones',
  },
  suzhou: {
    label: 'Suzhou',
    path: '/hotels/',
    query: { city: 'suzhou' },
    areas: 'Pingjiang Road canals and Humble Administrator’s Garden heritage precinct',
  },
  hangzhou: {
    label: 'Hangzhou',
    path: '/hotels/',
    query: { city: 'hangzhou' },
    areas: 'West Lake East Shore, Hubin, and Hangzhou East HSR metro hubs',
  },
  chongqing: {
    label: 'Chongqing',
    path: '/hotels/',
    query: { city: 'chongqing' },
    areas: 'Jiefangbei, Hongyadong, and Metro Line 10 Jiangbei (CKG) Airport connections',
  },
  datong: {
    label: 'Datong',
    path: '/hotels/',
    query: { city: 'datong' },
    areas: 'Datong Ancient City (Huayan Temple) and Pingcheng Datong South HSR',
  },
  pingyao: {
    label: 'Pingyao',
    path: '/hotels/',
    query: { city: 'pingyao' },
    areas: 'Pingyao walled courtyard quarter and South Gate shuttle access',
  },
  harbin: {
    label: 'Harbin',
    path: '/hotels/',
    query: { city: 'harbin' },
    areas: 'Daoli Zhongyang Street, St. Sophia Cathedral, and Metro Line 2 hubs',
  },
  qingdao: {
    label: 'Qingdao',
    path: '/hotels/',
    query: { city: 'qingdao' },
    areas: 'Shinan Old Town, Badaguan coastline, and May Fourth Square metro hubs',
  },
  jingdezhen: {
    label: 'Jingdezhen',
    path: '/hotels/',
    query: { city: 'jingdezhen' },
    areas: 'Taoxichuan Ceramic Art Avenue and Sanbao International Ceramic Village',
  },
  shaoxing: {
    label: 'Shaoxing',
    path: '/hotels/',
    query: { city: 'shaoxing' },
    areas: 'Yuecheng Cangqiao canals, Lu Xun quarter, and Metro Line 1 hubs',
  },
  nanjing: {
    label: 'Nanjing',
    path: '/hotels/',
    query: { city: 'nanjing' },
    areas: 'Xinjiekou Metro Line 1/2 interchange and Laomendong Ming Wall lanes',
  },
  luoyang: {
    label: 'Luoyang',
    path: '/hotels/',
    query: { city: 'luoyang' },
    areas: 'Luolong Metro Line 2 near Longmen HSR and Lijing Gate old town',
  },
  huangshan: {
    label: 'Huangshan & Huizhou',
    path: '/hotels/',
    query: { city: 'huangshan' },
    areas: 'Mount Huangshan summit lodges, Tangkou South Gate, and Hongcun/Xidi villages',
  },
  fenghuang: {
    label: 'Fenghuang',
    path: '/hotels/',
    query: { city: 'fenghuang' },
    areas: 'quiet downstream Tuojiang stilt-house riverbanks near Snow Bridge',
  },
  zhenyuan: {
    label: 'Zhenyuan & Kaili',
    path: '/hotels/',
    query: { city: 'zhenyuan' },
    areas: 'Wuyang River north bank near Zhusheng Bridge and Kaili South HSR',
  },
  leshan: {
    label: 'Leshan',
    path: '/hotels/',
    query: { city: 'leshan' },
    areas: 'Zhanggongqiao food quarter and Min Riverfront facing the Giant Buddha',
  },
  dali: {
    label: 'Dali',
    path: '/hotels/',
    query: { city: 'dali' },
    areas: 'Dali Old Town northern lanes, Longkan Pier, and Xizhou Bai courtyards',
  },
  lijiang: {
    label: 'Lijiang',
    path: '/hotels/',
    query: { city: 'lijiang' },
    areas: 'Baisha snow-mountain courtyards and quiet Shuhe Ancient Town lanes',
  },
  quanzhou: {
    label: 'Quanzhou',
    path: '/hotels/',
    query: { city: 'quanzhou' },
    areas: 'Licheng West Street, Zhongshan Road arcades, and Kaiyuan Temple lanes',
  },
  xiamen: {
    label: 'Xiamen',
    path: '/hotels/',
    query: { city: 'xiamen' },
    areas: 'Siming Zhongshan Road, Shapowei harbor, and car-free Gulangyu villas',
  },
  chaozhou: {
    label: 'Chaozhou',
    path: '/hotels/',
    query: { city: 'chaozhou' },
    areas: 'Paifang Street old town edges, West Lake, and Han River East Bank',
  },
  dunhuang: {
    label: 'Dunhuang',
    path: '/hotels/',
    query: { city: 'dunhuang' },
    areas: 'central Shazhou Danghe riverfront and Mingsha foothill oasis courtyards',
  },
  kunming: {
    label: 'Kunming',
    path: '/hotels/',
    query: { city: 'kunming' },
    areas: 'Green Lake (Cuihu), Nanping Street, and Metro Line 6 / Kunming South HSR hubs',
  },
}

const AIRPORT_OR_PORT_ALIAS_TO_CITY: Record<string, string> = {
  pek: 'beijing',
  pkx: 'beijing',
  pvg: 'shanghai',
  sha: 'shanghai',
  can: 'guangzhou',
  tfu: 'chengdu',
  ctu: 'chengdu',
  xiy: 'xian',
  wkl: 'shenzhen',
  'wkln-rail': 'shenzhen',
  szx: 'shenzhen',
  kwl: 'guilin',
  dyg: 'zhangjiajie',
  hgh: 'hangzhou',
  ckg: 'chongqing',
  kmg: 'kunming',
}

function normalizeCitySlug(raw: string): string {
  return raw
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’']/g, '')
    .toLowerCase()
    .trim()
}

/**
 * Resolves a city-matched Trip.com hotel landing target from an airport ID, port code,
 * or city name—falling back to generic China hotels (never hardcoded Beijing) when unset.
 */
export function resolveCityHotelAffiliate(
  cityOrPortInput?: string | null,
  options?: { stepPrefix?: string },
): CityHotelAffiliateTarget {
  const prefix = options?.stepPrefix ? `${options.stepPrefix} ` : ''
  const raw = (cityOrPortInput || '').trim()
  if (!raw) {
    return {
      cityLabel: null,
      hotelPath: '/hotels/',
      hotelQuery: {},
      title: `${prefix}Book First-Night Arrival Hotels in China`,
      description:
        'Filter verified foreign-guest-friendly hotels near major China arrival airports and metro interchanges with free cancellation.',
      ctaLabel: 'Browse China Arrival Hotels',
      badge: prefix ? 'Step 3 · First Night' : 'First-Night Stays',
    }
  }

  const normalized = normalizeCitySlug(raw)
  const aliasKey = AIRPORT_OR_PORT_ALIAS_TO_CITY[normalized]
    || (normalized.includes('hong kong') || normalized.includes('west kowloon') ? 'shenzhen' : normalized.replace(/[^a-z0-9]+/g, ''))

  const canonical = CANONICAL_TRIP_CITY_PATHS[aliasKey]
  if (canonical) {
    return {
      cityLabel: canonical.label,
      hotelPath: canonical.path,
      hotelQuery: { ...canonical.query },
      title: `${prefix}Book First-Night Hotels in ${canonical.label}`,
      description: `Compare verified foreign-guest-friendly ${canonical.label} hotels near ${canonical.areas} with free cancellation.`,
      ctaLabel: `Browse ${canonical.label} Hotels`,
      badge: `${canonical.label} · First Night`,
    }
  }

  const querySlug = normalized.replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
  return {
    cityLabel: raw,
    hotelPath: '/hotels/',
    hotelQuery: querySlug ? { city: querySlug } : {},
    title: `${prefix}Book First-Night Hotels in ${raw}`,
    description: `Compare verified foreign-guest-friendly hotels in ${raw} near airport transit links and central metro hubs with free cancellation.`,
    ctaLabel: `Browse ${raw} Hotels`,
    badge: `${raw} · First Night`,
  }
}

export function buildAffiliateUrl(
  placementId: AffiliatePlacementId,
  overrides?: AffiliatePlacementOverrides,
): string {
  const placement = AFFILIATE_PLACEMENTS[placementId]
  const partner = AFFILIATE_PARTNERS[placement.partner]
  const targetPath = overrides?.pathOverride || placement.path
  const url = new URL(targetPath, partner.baseUrl)

  for (const [key, value] of Object.entries(partner.defaultParams)) {
    url.searchParams.set(key, value)
  }

  const allianceId = overrides?.tripAllianceId?.trim()
  if (placement.partner === 'trip_com' && allianceId) {
    url.searchParams.set('Allianceid', allianceId)
  }

  const effectiveQuery = overrides?.queryOverride !== undefined ? overrides.queryOverride : placement.query
  if (effectiveQuery) {
    for (const [key, value] of Object.entries(effectiveQuery)) {
      url.searchParams.set(key, value)
    }
  }

  url.searchParams.set(partner.subIdParam, overrides?.sid || placement.sid)
  return url.toString()
}

export function getAffiliatePlacement(
  placementId: AffiliatePlacementId,
  overrides?: AffiliatePlacementOverrides,
): ResolvedAffiliatePlacement {
  const placement = AFFILIATE_PLACEMENTS[placementId]
  const partnerInfo = AFFILIATE_PARTNERS[placement.partner]

  return {
    ...placement,
    path: overrides?.pathOverride || placement.path,
    query: overrides?.queryOverride !== undefined ? overrides.queryOverride : placement.query,
    title: overrides?.titleOverride || placement.title,
    description: overrides?.descriptionOverride || placement.description,
    ctaLabel: overrides?.ctaLabelOverride || placement.ctaLabel,
    badge: overrides?.badgeOverride || placement.badge,
    partnerInfo,
    url: buildAffiliateUrl(placementId, overrides),
  }
}

interface AnalyticsWindow extends Window {
  gtag?: (command: 'event', eventName: string, params: Record<string, string>) => void
  dataLayer?: Array<Record<string, unknown>>
}

export function trackAffiliateClick(
  partner: AffiliatePartnerId,
  pageSlug: string,
  placement: string,
): AffiliateClickPayload {
  const payload: AffiliateClickPayload = {
    event: 'affiliate_click',
    partner,
    page_slug: pageSlug,
    placement,
  }

  if (typeof window !== 'undefined') {
    const analyticsWindow = window as AnalyticsWindow
    if (typeof analyticsWindow.gtag === 'function') {
      analyticsWindow.gtag('event', 'affiliate_click', {
        partner,
        page_slug: pageSlug,
        placement,
      })
    } else if (Array.isArray(analyticsWindow.dataLayer)) {
      analyticsWindow.dataLayer.push({ ...payload })
    }
  }

  return payload
}
