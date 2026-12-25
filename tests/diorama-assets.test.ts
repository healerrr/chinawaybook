import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  DIORAMA_BUDGETS,
  getAllDioramaAssets,
  getDioramaAsset,
  resolveDioramaAssetUrl,
  toMapSceneConfig,
  type DioramaAssetId,
} from '~/utils/diorama/assets'

const ROOT_DIR = path.resolve(import.meta.dirname, '..')
const PUBLIC_DIR = path.join(ROOT_DIR, 'public')
const REQUIRED_IDS: DioramaAssetId[] = [
  'china-macro',
  'forbidden-city',
  'terracotta-army',
  'zhangjiajie',
  'li-river',
]

function readMagicHeader(filePath: string, length: number): Buffer {
  const fd = fs.openSync(filePath, 'r')
  try {
    const buf = Buffer.alloc(length)
    fs.readSync(fd, buf, 0, length, 0)
    return buf
  } finally {
    fs.closeSync(fd)
  }
}

describe('MapLibre 3D scene manifest and poster budgets', () => {
  it('registers all 5 core museum 3D map scenes with valid camera & terrain parameters', () => {
    const assets = getAllDioramaAssets()
    expect(assets).toHaveLength(5)
    expect(assets.map(a => a.id)).toEqual(REQUIRED_IDS)

    for (const id of REQUIRED_IDS) {
      const item = getDioramaAsset(id)
      const scene = toMapSceneConfig(item)
      expect(item.id).toBe(id)
      expect(item.budgetPass).toBe(true)
      expect(scene.terrainExaggeration).toBeGreaterThanOrEqual(0.5)
      expect(scene.terrainExaggeration).toBeLessThanOrEqual(2.5)
      expect(scene.initialCamera.zoom).toBeGreaterThanOrEqual(3)
      expect(scene.initialCamera.zoom).toBeLessThanOrEqual(18)
      expect(scene.initialCamera.pitch).toBeGreaterThanOrEqual(0)
      expect(scene.initialCamera.pitch).toBeLessThanOrEqual(70)
      expect(scene.overlays?.length).toBeGreaterThanOrEqual(1)
    }
  })

  it('keeps every 16:9 WebP facade poster valid and strictly under 150 KB', () => {
    for (const asset of getAllDioramaAssets()) {
      const fullPath = path.join(PUBLIC_DIR, asset.posterPath.replace(/^\/+/, ''))
      expect(fs.existsSync(fullPath), `${asset.posterPath} should exist`).toBe(true)

      const stat = fs.statSync(fullPath)
      expect(stat.size).toBeGreaterThan(1024)
      expect(stat.size).toBeLessThanOrEqual(DIORAMA_BUDGETS.maxPosterBytes)

      // Validate RIFF....WEBP header
      const header = readMagicHeader(fullPath, 12)
      expect(header.subarray(0, 4).toString('ascii')).toBe('RIFF')
      expect(header.subarray(8, 12).toString('ascii')).toBe('WEBP')
    }
  })

  it('defines accurate WGS-84 China coordinates and complete English copy on all hotspots', () => {
    for (const asset of getAllDioramaAssets()) {
      expect(asset.hotspots.length).toBeGreaterThanOrEqual(4)
      expect(asset.posterAlt.length).toBeGreaterThan(40)

      const [cLng, cLat] = asset.initialCamera.center
      expect(cLng).toBeGreaterThanOrEqual(73)
      expect(cLng).toBeLessThanOrEqual(136)
      expect(cLat).toBeGreaterThanOrEqual(18)
      expect(cLat).toBeLessThanOrEqual(54)

      for (const hotspot of asset.hotspots) {
        const [lng, lat] = hotspot.coordinates
        expect(lng).toBeGreaterThanOrEqual(73)
        expect(lng).toBeLessThanOrEqual(136)
        expect(lat).toBeGreaterThanOrEqual(18)
        expect(lat).toBeLessThanOrEqual(54)
        expect(hotspot.label.trim().length).toBeGreaterThan(3)
        expect(hotspot.summary.trim().length).toBeGreaterThan(30)
        expect(hotspot.practicalTip.trim().length).toBeGreaterThan(20)
      }
    }
  })

  it('resolves local public paths and external CDN URLs cleanly', () => {
    expect(resolveDioramaAssetUrl('/posters/china-macro.webp')).toBe('/posters/china-macro.webp')
    expect(resolveDioramaAssetUrl('posters/china-macro.webp')).toBe('/posters/china-macro.webp')
    expect(resolveDioramaAssetUrl('/posters/china-macro.webp', 'https://assets.china3dguide.com/')).toBe(
      'https://assets.china3dguide.com/posters/china-macro.webp',
    )
    expect(resolveDioramaAssetUrl('https://cdn.example.com/custom.webp', 'https://assets.china3dguide.com')).toBe(
      'https://cdn.example.com/custom.webp',
    )
  })
})
