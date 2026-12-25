import rawManifest from '~/data/diorama-assets.json'
import type { DioramaCameraPose, DioramaHotspot } from './types'

export type DioramaAssetId =
  | 'china-macro'
  | 'forbidden-city'
  | 'terracotta-army'
  | 'zhangjiajie'
  | 'li-river'

export interface DioramaCompressionMeta {
  geometry: string
  textures: string
  maxTextureSize: number
}

export interface DioramaAssetEntry {
  id: DioramaAssetId
  title: string
  caption: string
  targetRoute: string
  modelPath: string
  posterPath: string
  posterAlt: string
  rawSizeBytes: number
  compressedSizeBytes: number
  posterSizeBytes: number
  triangleCount: number
  compression: DioramaCompressionMeta
  budgetPass: boolean
  initialCamera: DioramaCameraPose
  hotspots: DioramaHotspot[]
}

export interface DioramaAssetManifest {
  version: string
  budgets: {
    maxModelBytes: number
    maxPosterBytes: number
  }
  dioramas: DioramaAssetEntry[]
}

const manifest = rawManifest as DioramaAssetManifest

export const DIORAMA_BUDGETS = manifest.budgets

export function resolveDioramaAssetUrl(assetPath: string, assetsBaseUrl = ''): string {
  const trimmedPath = assetPath.trim()
  if (/^https?:\/\//i.test(trimmedPath)) {
    return trimmedPath
  }

  const normalizedPath = trimmedPath.startsWith('/') ? trimmedPath : `/${trimmedPath}`
  const normalizedBase = assetsBaseUrl.trim().replace(/\/+$/, '')

  return normalizedBase ? `${normalizedBase}${normalizedPath}` : normalizedPath
}

export function getAllDioramaAssets(): DioramaAssetEntry[] {
  return manifest.dioramas
}

export function getDioramaAsset(id: DioramaAssetId): DioramaAssetEntry {
  const entry = manifest.dioramas.find(item => item.id === id)
  if (!entry) {
    throw new Error(`Unknown diorama asset id: "${id}"`)
  }
  return entry
}
