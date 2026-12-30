import rawPhotos from '~/data/photos.json'
import type { GuideSlug } from '~/utils/content/guides'
import type { ItinerarySlug } from '~/utils/content/itineraries'
import type { StaySlug } from '~/utils/content/stays'

export type EditorialPhotoId =
  | 'shanghai-bund'
  | 'beijing-hutong'
  | 'xian-pagoda'
  | 'chengdu-jinli'
  | 'yangshuo-yulong'
  | 'zhangjiajie-tianmen'
  | 'shaolin-pagoda-forest'
  | 'wudang-purple-cloud'
  | 'fuxing-high-speed-rail'
  | 'china-xiaolongbao'
  | 'beijing-daxing-airport'
  | 'beijing-qianmen-street'
  | 'west-lake-dusk'
  | 'huangshan-mist'

export interface EditorialPhoto {
  id: EditorialPhotoId
  figureNumber: string
  location: string
  src: string
  width: number
  height: number
  alt: string
  caption: string
  credit: string
  license: string
  sourceUrl: string
}

interface EditorialPhotosManifest {
  version: string
  budgets: {
    maxPhotoBytes: number
  }
  photos: EditorialPhoto[]
}

const manifest = rawPhotos as EditorialPhotosManifest

export const PHOTO_BUDGETS = manifest.budgets

export function getAllEditorialPhotos(): EditorialPhoto[] {
  return manifest.photos
}

export function getEditorialPhoto(id: EditorialPhotoId): EditorialPhoto {
  const found = manifest.photos.find(photo => photo.id === id)
  if (!found) {
    throw new Error(`Unknown editorial photo id: "${id}"`)
  }
  return found
}

const STAY_PHOTO_MAP: Record<StaySlug, EditorialPhotoId> = {
  'beijing-where-to-stay': 'beijing-hutong',
  'shanghai-where-to-stay': 'shanghai-bund',
  'xian-where-to-stay': 'xian-pagoda',
  'chengdu-where-to-stay': 'chengdu-jinli',
  'guilin-yangshuo-where-to-stay': 'yangshuo-yulong',
  'zhangjiajie-where-to-stay': 'zhangjiajie-tianmen',
}

export function getEditorialPhotoForStay(slug: StaySlug): EditorialPhoto {
  return getEditorialPhoto(STAY_PHOTO_MAP[slug])
}

const GUIDE_PHOTO_MAP: Record<GuideSlug, EditorialPhotoId> = {
  'china-high-speed-rail': 'fuxing-high-speed-rail',
  'china-food-dietary-qr-ordering': 'china-xiaolongbao',
  'alipay-wechat-pay-setup': 'beijing-qianmen-street',
  'china-travel-apps-checklist': 'beijing-daxing-airport',
  'best-time-to-visit-china': 'west-lake-dusk',
  'china-esim-comparison': 'shanghai-bund',
}

export function getEditorialPhotoForGuide(slug: GuideSlug): EditorialPhoto {
  return getEditorialPhoto(GUIDE_PHOTO_MAP[slug])
}

const ITINERARY_PHOTO_MAP: Partial<Record<ItinerarySlug, EditorialPhotoId>> = {
  '7-day-beijing-xian-shanghai': 'shanghai-bund',
  '14-day-grand-china': 'fuxing-high-speed-rail',
}

export function getEditorialPhotoForItinerary(slug: ItinerarySlug): EditorialPhoto | null {
  const id = ITINERARY_PHOTO_MAP[slug]
  return id ? getEditorialPhoto(id) : null
}
