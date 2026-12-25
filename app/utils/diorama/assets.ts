import rawManifest from '~/data/diorama-assets.json'
import type { MapCameraPose, MapHotspot, MapOverlayRoute, MapSceneConfig } from '~/utils/map/types'

export type DioramaAssetId =
  | 'china-macro'
  | 'forbidden-city'
  | 'terracotta-army'
  | 'zhangjiajie'
  | 'li-river'

export interface DioramaAssetEntry {
  id: DioramaAssetId
  title: string
  caption: string
  targetRoute: string
  posterPath: string
  posterAlt: string
  posterSizeBytes: number
  terrainExaggeration: number
  show3DBuildings: boolean
  minZoom: number
  maxZoom: number
  budgetPass: boolean
  initialCamera: MapCameraPose
  overlays: MapOverlayRoute[]
  hotspots: MapHotspot[]
}

export interface DioramaAssetManifest {
  version: string
  engine: 'maplibre-gl'
  budgets: {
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

export function toMapSceneConfig(entry: DioramaAssetEntry): MapSceneConfig {
  return {
    id: entry.id,
    initialCamera: entry.initialCamera,
    terrainExaggeration: entry.terrainExaggeration,
    show3DBuildings: entry.show3DBuildings,
    minZoom: entry.minZoom,
    maxZoom: entry.maxZoom,
    overlays: entry.overlays,
    hotspots: entry.hotspots,
  }
}
