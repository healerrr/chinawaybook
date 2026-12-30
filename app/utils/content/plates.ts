import rawPlates from '~/data/plates.json'

export type EditorialPlateId =
  | 'china-macro'
  | 'forbidden-city'
  | 'terracotta-army'
  | 'zhangjiajie'
  | 'li-river'
  | 'chengdu-panda-base'
  | 'suzhou-gardens'
  | 'great-wall-mutianyu'

export interface EditorialPlateNote {
  id: string
  index: string
  badge: string
  label: string
  region: string
  summary: string
  practicalTip: string
}

export interface EditorialPlate {
  id: EditorialPlateId
  plateNumber: string
  title: string
  caption: string
  targetRoute: string
  src: string
  width: number
  height: number
  alt: string
  credit?: string
  license?: string
  sourceUrl?: string
  diagramSrc?: string
  diagramAlt?: string
  diagramCaption?: string
  notes: EditorialPlateNote[]
}

interface EditorialPlatesManifest {
  version: string
  budgets: {
    maxPlateBytes: number
  }
  plates: EditorialPlate[]
}

const manifest = rawPlates as EditorialPlatesManifest

export const PLATE_BUDGETS = manifest.budgets

export function getAllEditorialPlates(): EditorialPlate[] {
  return manifest.plates
}

export function getEditorialPlate(id: EditorialPlateId): EditorialPlate {
  const entry = manifest.plates.find(item => item.id === id)
  if (!entry) {
    throw new Error(`Unknown editorial plate id: "${id}"`)
  }
  return entry
}
