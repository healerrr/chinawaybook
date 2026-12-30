import { getBilingualCardsForSlug, type BilingualCardItem } from '~/utils/content/taxi-cards'
import type { FaqSchemaItem } from '~/utils/seo'

export type PhraseCardCategoryId = 'custom-hotel' | 'airport-taxi' | 'rail-metro' | 'dietary-allergy' | 'emergency'

export interface PhraseCardPreset extends BilingualCardItem {
  category: Exclude<PhraseCardCategoryId, 'custom-hotel'>
}

export interface CustomHotelCardInput {
  hotelEnglishName: string
  hotelChineseAddress: string
  extraNote?: string
}

export interface RenderedPhraseCardPng {
  dataUrl: string
  width: number
  height: number
  mainLineCount: number
}

export const SAMPLE_CUSTOM_HOTEL_INPUT: Readonly<CustomHotelCardInput> = {
  hotelEnglishName: 'The Courtyard Hotel Dongcheng (Sample)',
  hotelChineseAddress: '北京市东城区东四北大街128号',
  extraNote: '正门大堂下车',
}

export const PHRASE_CARD_CATEGORIES: ReadonlyArray<{
  id: PhraseCardCategoryId
  label: string
  shortLabel: string
}> = [
  { id: 'custom-hotel', label: 'Custom Hotel / Address (PNG)', shortLabel: 'Custom Hotel' },
  { id: 'airport-taxi', label: 'Airport & Taxi Pickup', shortLabel: 'Airport & Taxi' },
  { id: 'rail-metro', label: 'High-Speed Rail & Metro', shortLabel: 'Rail & Metro' },
  { id: 'dietary-allergy', label: 'Severe Allergies & Celiac', shortLabel: 'Allergies & Food' },
  { id: 'emergency', label: 'Emergency & Pharmacy', shortLabel: 'Emergency' },
] as const

const DIETARY_CARDS: PhraseCardPreset[] = getBilingualCardsForSlug('china-food-dietary-qr-ordering').map(card => ({
  ...card,
  category: 'dietary-allergy',
}))

export const CURATED_PHRASE_CARDS: readonly PhraseCardPreset[] = [
  {
    id: 'taxi-meter-receipt',
    category: 'airport-taxi',
    badge: 'Taxi Meter',
    englishTitle: 'Please Use the Meter & Issue a Printed Receipt (Fapiao)',
    chineseMain: '请按计价器打表，下车请给我发票',
    pinyin: 'Qǐng àn jìjiàqì dǎbiǎo, xiàchē qǐng gěi wǒ fāpiào',
    chinesePhrase: '师傅您好，请走正规打表计费，到达后请打印一张乘车发票给我，谢谢！',
    englishPhrase: 'Hello driver, please run the standard meter and print a taxi receipt when we arrive. Thank you!',
  },
  {
    id: 'taxi-stop-here',
    category: 'airport-taxi',
    badge: 'Drop-Off',
    englishTitle: 'Please Drop Me Off Safely Right Here (Pay via Alipay)',
    chineseMain: '前面安全的地方停一下就可以，我用支付宝付款',
    pinyin: 'Qiánmiàn ānquán de dìfāng tíng yíxià jiù kěyǐ, wǒ yòng Zhīfùbǎo fùkuǎn',
    chinesePhrase: '师傅您好，前面方便安全的地方停一下车就可以。请问可以扫您的支付宝收款码付款吗？谢谢！',
    englishPhrase: 'You can stop anywhere safe just ahead. May I scan your Alipay QR code to pay? Thank you!',
  },
  {
    id: 'airport-wifi-kiosk',
    category: 'airport-taxi',
    badge: 'Airport Arrival',
    englishTitle: 'Where Is the Passport Free Wi-Fi Kiosk or Official Taxi Queue?',
    chineseMain: '请问护照免费Wi-Fi取号机和正规出租车候车区在哪里？',
    pinyin: 'Qǐngwèn hùzhào miǎnfèi Wi-Fi qǔhàojī hé zhèngguī chūzūchē hòuchēqū zài nǎlǐ?',
    chinesePhrase: '您好，我没有中国手机号。请问机场的护照免费Wi-Fi取号机，以及正规出租车/网约车上车点往哪里走？谢谢！',
    englishPhrase: 'Hello, I do not have a Chinese phone number. Could you point me to the passport Wi-Fi kiosk and the official taxi / ride-hailing pickup area?',
  },
  {
    id: 'rail-manual-passport',
    category: 'rail-metro',
    badge: 'High-Speed Rail',
    englishTitle: 'Foreign Passport Ticket Gate & Correct Platform',
    chineseMain: '我持外国护照进站，请问人工通道和检票口在哪里？',
    pinyin: 'Wǒ chí wàiguó hùzhào jìnzhàn, qǐngwèn réngōng tōngdào hé jiǎnpiàokǒu zài nǎlǐ?',
    chinesePhrase: '您好，我用外国护照买了电子火车票（没有纸质票）。请问哪个检票口可以刷外国护照或走人工通道？谢谢！',
    englishPhrase: 'Hello, I bought an electronic train ticket with my foreign passport (no paper ticket). Which gate accepts foreign passports or has a manual lane?',
  },
  {
    id: 'rail-left-luggage',
    category: 'rail-metro',
    badge: 'Station Luggage',
    englishTitle: 'Where Is the Official Station Luggage Storage Locker?',
    chineseMain: '请问火车站的行李寄存处或存包柜在哪里？',
    pinyin: 'Qǐngwèn huǒchēzhàn de xíngli jìcúnchù huò cúnbāoguì zài nǎlǐ?',
    chinesePhrase: '您好，我想在这里寄存几个小时大件行李。请问官方行李寄存处或存包柜往哪个方向走？谢谢！',
    englishPhrase: 'Hello, I would like to store my suitcase for a few hours. Which way to the official station luggage storage or lockers?',
  },
  ...DIETARY_CARDS,
  {
    id: 'emergency-hospital',
    category: 'emergency',
    badge: 'Medical Help',
    englishTitle: 'I Need a Hospital with an International / English Clinic',
    chineseMain: '我身体不适，请带我去附近正规大医院（最好有国际门诊）',
    pinyin: 'Wǒ shēntǐ búshì, qǐng dài wǒ qù fùjìn zhèngguī dàyīyuàn (zuìhǎo yǒu guójì ménzhěn)',
    chinesePhrase: '您好，我身体非常不舒服，需要看医生。请帮我联系或送我去附近有英语服务/国际门诊的三甲医院，谢谢！',
    englishPhrase: 'Hello, I feel unwell and need medical care. Please help contact or take me to the nearest major hospital (ideally with an international/English clinic).',
    caution: 'For life-threatening emergencies anywhere in Mainland China, dial 120 (ambulance) or 110 (police) immediately.',
  },
  {
    id: 'emergency-pharmacy',
    category: 'emergency',
    badge: 'Pharmacy',
    englishTitle: 'Where Is the Nearest 24-Hour Pharmacy?',
    chineseMain: '请问附近最近的药店（或24小时药房）在哪里？',
    pinyin: 'Qǐngwèn fùjìn zuìjìn de yàodiàn (huò 24 xiǎoshí yàofáng) zài nǎlǐ?',
    chinesePhrase: '您好，我需要买非处方药。请问附近最近的连锁药店或24小时药房怎么走？谢谢！',
    englishPhrase: 'Hello, I need over-the-counter medicine. How do I get to the nearest chain pharmacy or 24-hour drugstore?',
  },
] as const

export function buildCustomHotelCard(input: CustomHotelCardInput): BilingualCardItem {
  const cleanEn = input.hotelEnglishName.trim() || 'My Hotel in China'
  const cleanZh = input.hotelChineseAddress.trim() || '请在此粘贴酒店中文名称与街道地址'
  const cleanNote = (input.extraNote || '').trim()

  return {
    id: 'custom-hotel-address',
    badge: 'Offline Hotel Card',
    englishTitle: cleanEn,
    chineseMain: cleanZh,
    pinyin: 'Qǐng dǎbiǎo sòng wǒ qù zhè jiā jiǔdiàn (Please take me to this address by meter)',
    chinesePhrase: cleanNote
      ? `师傅您好，请按计价器打表送我去这个地址：${cleanZh}。补充说明：${cleanNote}。谢谢！`
      : `师傅您好，请按计价器打表送我去这个地址：${cleanZh}。谢谢！`,
    englishPhrase: cleanNote
      ? `Please take me by meter to ${cleanEn}. Note: ${cleanNote}.`
      : `Please take me by meter to ${cleanEn}.`,
    caution: 'Tip: Paste the exact Chinese address from your Trip.com / Booking.com confirmation email before saving as PNG.',
  }
}

/**
 * Word-aware (for Latin/ASCII tokens) and character-aware (for CJK) line wrapper.
 * Accepts a generic measureWidth callback so wrapping logic is 100% unit-testable
 * alongside Canvas 2D rendering.
 */
export function wrapMeasuredText(
  text: string,
  maxWidth: number,
  measureWidth: (candidate: string) => number,
): string[] {
  const lines: string[] = []
  const paragraphs = text.split('\n')

  for (const para of paragraphs) {
    const trimmedPara = para.trim()
    if (!trimmedPara) {
      continue
    }

    // Tokenize into ASCII words/numbers (kept together when possible), spaces, or individual CJK/punctuation chars
    const tokens = trimmedPara.match(/[A-Za-z0-9]+(?:[’'\-./:][A-Za-z0-9]+)*|\s+|./gu) ?? []
    let current = ''

    const flushCurrent = () => {
      if (current.trim().length > 0) {
        lines.push(current.trimEnd())
      }
      current = ''
    }

    for (const token of tokens) {
      const isWhitespace = /^\s+$/.test(token)
      if (isWhitespace && !current) {
        continue
      }

      const candidate = current + token
      if (measureWidth(candidate) <= maxWidth) {
        current = candidate
        continue
      }

      if (current.length > 0) {
        flushCurrent()
      }

      if (isWhitespace) {
        continue
      }

      // Token fits cleanly on a fresh line
      if (measureWidth(token) <= maxWidth) {
        current = token
        continue
      }

      // Ultra-long unbroken token (e.g. long URL or street code): split character-by-character safely
      for (const ch of Array.from(token)) {
        const nextChunk = current + ch
        if (measureWidth(nextChunk) > maxWidth && current.length > 0) {
          flushCurrent()
          current = ch
        } else {
          current = nextChunk
        }
      }
    }

    flushCurrent()
  }

  return lines
}

export function selectMainChineseFontSize(text: string): { fontSize: number, lineHeight: number } {
  const len = Array.from(text.trim()).length
  if (len <= 20) {
    return { fontSize: 62, lineHeight: 82 }
  }
  if (len <= 40) {
    return { fontSize: 50, lineHeight: 68 }
  }
  if (len <= 70) {
    return { fontSize: 42, lineHeight: 58 }
  }
  return { fontSize: 36, lineHeight: 50 }
}

/**
 * Pure Canvas 2D high-contrast archival offline PNG card exporter (1080px wide, min 1440px tall).
 * Auto-scales long hotel addresses and expands canvas height if needed so nothing truncates.
 */
export function renderPhraseCardToPngResult(card: BilingualCardItem): RenderedPhraseCardPng | null {
  if (typeof document === 'undefined') {
    return null
  }
  const measureCanvas = document.createElement('canvas')
  const measureCtx = measureCanvas.getContext('2d')
  if (!measureCtx) {
    return null
  }

  const width = 1080
  const contentWidth = 888
  const boxTextWidth = 824

  measureCtx.font = '500 28px "Source Sans 3", system-ui, sans-serif'
  const titleLines = wrapMeasuredText(card.englishTitle, contentWidth, s => measureCtx.measureText(s).width).slice(0, 3)

  const { fontSize: mainFontSize, lineHeight: mainLineHeight } = selectMainChineseFontSize(card.chineseMain)
  measureCtx.font = `700 ${mainFontSize}px "PingFang SC", "Microsoft YaHei", "Noto Sans SC", system-ui, sans-serif`
  const mainLines = wrapMeasuredText(card.chineseMain, contentWidth, s => measureCtx.measureText(s).width)

  measureCtx.font = '500 26px "IBM Plex Mono", Consolas, monospace'
  const pinyinLines = wrapMeasuredText(card.pinyin, contentWidth, s => measureCtx.measureText(s).width).slice(0, 4)

  const phraseFontSize = Array.from(card.chinesePhrase).length > 85 ? 32 : 38
  const phraseLineHeight = phraseFontSize === 32 ? 46 : 54
  measureCtx.font = `600 ${phraseFontSize}px "PingFang SC", "Microsoft YaHei", "Noto Sans SC", system-ui, sans-serif`
  const phraseLines = wrapMeasuredText(card.chinesePhrase, boxTextWidth, s => measureCtx.measureText(s).width)

  measureCtx.font = '400 24px "Source Sans 3", system-ui, sans-serif'
  const enLines = wrapMeasuredText(`English: ${card.englishPhrase}`, boxTextWidth, s => measureCtx.measureText(s).width).slice(0, 5)

  measureCtx.font = '500 22px "Source Sans 3", system-ui, sans-serif'
  const cautionLines = card.caution
    ? wrapMeasuredText(`Note: ${card.caution}`, contentWidth, s => measureCtx.measureText(s).width).slice(0, 4)
    : []

  const boxHeight = 44 + phraseLines.length * phraseLineHeight + 28 + enLines.length * 34 + 36
  const computedBottomY =
    176
    + titleLines.length * 38
    + 16
    + (mainFontSize + 24)
    + mainLines.length * mainLineHeight
    + 12
    + pinyinLines.length * 36
    + 28
    + boxHeight
    + 34
    + cautionLines.length * 32
    + 40

  const footerLineY = Math.max(1316, computedBottomY)
  const height = Math.max(1440, footerLineY + 124)

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) {
    return null
  }

  // Archival cotton paper backdrop (#F6F3EC) + inner crisp paper sheet (#FDFCF9)
  ctx.fillStyle = '#F6F3EC'
  ctx.fillRect(0, 0, width, height)

  ctx.fillStyle = '#FDFCF9'
  ctx.fillRect(48, 48, width - 96, height - 96)
  ctx.strokeStyle = '#181A1B'
  ctx.lineWidth = 3
  ctx.strokeRect(48, 48, width - 96, height - 96)

  // Top seal accent stripe
  ctx.fillStyle = '#9E2F26'
  ctx.fillRect(48, 48, width - 96, 14)

  // Eyebrow header
  ctx.fillStyle = '#9E2F26'
  ctx.font = '600 24px "IBM Plex Mono", Consolas, monospace'
  ctx.fillText(`SHOW THIS SCREEN · ${card.badge.toUpperCase()}`, 96, 128)

  ctx.fillStyle = '#575B5A'
  ctx.font = '500 28px "Source Sans 3", system-ui, sans-serif'
  let y = 176
  for (const line of titleLines) {
    ctx.fillText(line, 96, y)
    y += 38
  }

  // Hairline divider
  y += 16
  ctx.strokeStyle = '#DDD7CA'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(96, y)
  ctx.lineTo(984, y)
  ctx.stroke()

  // Main oversized Chinese text (auto-scaled, zero truncation)
  y += mainFontSize + 24
  ctx.fillStyle = '#181A1B'
  ctx.font = `700 ${mainFontSize}px "PingFang SC", "Microsoft YaHei", "Noto Sans SC", system-ui, sans-serif`
  for (const line of mainLines) {
    ctx.fillText(line, 96, y)
    y += mainLineHeight
  }

  // Pinyin
  y += 12
  ctx.fillStyle = '#264540'
  ctx.font = '500 26px "IBM Plex Mono", Consolas, monospace'
  for (const line of pinyinLines) {
    ctx.fillText(line, 96, y)
    y += 36
  }

  // Framed full Chinese instruction callout box
  y += 28
  ctx.fillStyle = '#F6F3EC'
  ctx.fillRect(96, y, contentWidth, boxHeight)
  ctx.strokeStyle = '#DDD7CA'
  ctx.lineWidth = 2
  ctx.strokeRect(96, y, contentWidth, boxHeight)

  let boxY = y + 58
  ctx.fillStyle = '#181A1B'
  ctx.font = `600 ${phraseFontSize}px "PingFang SC", "Microsoft YaHei", "Noto Sans SC", system-ui, sans-serif`
  for (const line of phraseLines) {
    ctx.fillText(line, 128, boxY)
    boxY += phraseLineHeight
  }

  boxY += 16
  ctx.fillStyle = '#575B5A'
  ctx.font = '400 24px "Source Sans 3", system-ui, sans-serif'
  for (const line of enLines) {
    ctx.fillText(line, 128, boxY)
    boxY += 34
  }

  y += boxHeight + 34

  // Optional caution footer inside card
  if (cautionLines.length > 0) {
    ctx.fillStyle = '#9E2F26'
    ctx.font = '500 22px "Source Sans 3", system-ui, sans-serif'
    for (const line of cautionLines) {
      ctx.fillText(line, 96, y)
      y += 32
    }
  }

  // Bottom archival colophon
  ctx.strokeStyle = '#DDD7CA'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(96, footerLineY)
  ctx.lineTo(984, footerLineY)
  ctx.stroke()

  ctx.fillStyle = '#575B5A'
  ctx.font = '500 20px "IBM Plex Mono", Consolas, monospace'
  ctx.fillText('CHINAWAYBOOK.COM · OFFLINE TRAVEL CARD', 96, footerLineY + 40)
  ctx.fillStyle = '#264540'
  ctx.fillText('NO SIGNAL REQUIRED', 748, footerLineY + 40)

  return {
    dataUrl: canvas.toDataURL('image/png'),
    width,
    height,
    mainLineCount: mainLines.length,
  }
}

export function renderPhraseCardToPngDataUrl(card: BilingualCardItem): string | null {
  return renderPhraseCardToPngResult(card)?.dataUrl ?? null
}

export const PHRASE_CARDS_FAQS: readonly FaqSchemaItem[] = [
  {
    question: 'How do I save these offline Chinese cards on iPhone Safari or Android Chrome?',
    answer:
      'Tap Export Offline PNG on any card to generate a high-resolution 1080×1440 PNG locally in your browser. On Android Chrome and desktop browsers, the PNG downloads directly to your Downloads folder. On iPhone Safari, tap Download when prompted—or long-press the generated PNG preview on this page and select “Save to Photos” (or use the Share button) so it stays accessible in your Photos app without mobile signal.',
  },
  {
    question: 'Where do I find my Chinese hotel’s exact Chinese address before flying?',
    answer:
      'Open your Trip.com, Booking.com, or hotel confirmation email and look for the “Local Address” or “Show to Driver” section written in Chinese characters (ending in 路, 街, 号, or 酒店). Paste that exact string into the Custom Hotel Card builder above and export the PNG before boarding.',
  },
  {
    question: 'Is the Custom Hotel Card sent to any server?',
    answer:
      'No. Your hotel name, Chinese address, and exported PNG are rendered 100% locally in your browser using HTML5 Canvas 2D—nothing is uploaded or stored on any external server.',
  },
  {
    question: 'Can I rely solely on the Peanut Allergy or Celiac card in every street stall?',
    answer:
      'No card guarantees a zero-cross-contact kitchen. Both our Peanut/Tree-Nut Allergy card and Celiac Strict Gluten-Free card explicitly instruct staff to confirm every ingredient, oil, and separately cleaned cookware/utensils—and to tell you directly if they cannot be sure so you can decline safely.',
  },
] as const
