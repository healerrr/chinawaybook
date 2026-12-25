import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  DIORAMA_BUDGETS,
  getAllDioramaAssets,
  getDioramaAsset,
  resolveDioramaAssetUrl,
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

describe('Phase 3 diorama asset manifest and mobile budgets', () => {
  it('registers all 5 core museum diorama assets', () => {
    const assets = getAllDioramaAssets()
    expect(assets).toHaveLength(5)
    expect(assets.map(a => a.id)).toEqual(REQUIRED_IDS)

    for (const id of REQUIRED_IDS) {
      const item = getDioramaAsset(id)
      expect(item.id).toBe(id)
      expect(item.budgetPass).toBe(true)
      expect(item.triangleCount).toBeGreaterThan(500)
      expect(item.compression.geometry).toBe('meshopt')
      expect(['ktx2', 'webp']).toContain(item.compression.textures)
      expect(item.compression.maxTextureSize).toBeLessThanOrEqual(1024)
    }
  })

  it('keeps every compressed .glb model valid and strictly under 2.5 MB', () => {
    for (const asset of getAllDioramaAssets()) {
      const fullPath = path.join(PUBLIC_DIR, asset.modelPath.replace(/^\/+/, ''))
      expect(fs.existsSync(fullPath), `${asset.modelPath} should exist`).toBe(true)

      const stat = fs.statSync(fullPath)
      expect(stat.size).toBeGreaterThan(1024)
      expect(stat.size).toBeLessThanOrEqual(DIORAMA_BUDGETS.maxModelBytes)
      expect(stat.size).toBe(asset.compressedSizeBytes)

      // Validate glTF 2.0 binary header ("glTF" + uint32 version 2)
      const header = readMagicHeader(fullPath, 8)
      expect(header.subarray(0, 4).toString('ascii')).toBe('glTF')
      expect(header.readUInt32LE(4)).toBe(2)
    }
  })

  it('keeps every 16:9 WebP facade poster valid and strictly under 150 KB', () => {
    for (const asset of getAllDioramaAssets()) {
      const fullPath = path.join(PUBLIC_DIR, asset.posterPath.replace(/^\/+/, ''))
      expect(fs.existsSync(fullPath), `${asset.posterPath} should exist`).toBe(true)

      const stat = fs.statSync(fullPath)
      expect(stat.size).toBeGreaterThan(1024)
      expect(stat.size).toBeLessThanOrEqual(DIORAMA_BUDGETS.maxPosterBytes)
      expect(stat.size).toBe(asset.posterSizeBytes)

      // Validate RIFF....WEBP header
      const header = readMagicHeader(fullPath, 12)
      expect(header.subarray(0, 4).toString('ascii')).toBe('RIFF')
      expect(header.subarray(8, 12).toString('ascii')).toBe('WEBP')
    }
  })

  it('defines well-bounded world hotspot coordinates and complete English copy', () => {
    for (const asset of getAllDioramaAssets()) {
      expect(asset.hotspots.length).toBeGreaterThanOrEqual(3)
      expect(asset.posterAlt.length).toBeGreaterThan(40)

      for (const hotspot of asset.hotspots) {
        const [x, y, z] = hotspot.position
        expect(Number.isFinite(x) && Math.abs(x) <= 6.2).toBe(true)
        expect(Number.isFinite(y) && y >= -0.5 && y <= 4.0).toBe(true)
        expect(Number.isFinite(z) && Math.abs(z) <= 4.4).toBe(true)
        expect(hotspot.label.trim().length).toBeGreaterThan(3)
        expect(hotspot.summary.trim().length).toBeGreaterThan(30)
        expect(hotspot.practicalTip.trim().length).toBeGreaterThan(20)
      }
    }
  })

  it('resolves local public paths and Cloudflare R2 CDN URLs cleanly', () => {
    expect(resolveDioramaAssetUrl('/models/china-macro.glb')).toBe('/models/china-macro.glb')
    expect(resolveDioramaAssetUrl('models/china-macro.glb')).toBe('/models/china-macro.glb')
    expect(resolveDioramaAssetUrl('/models/china-macro.glb', 'https://assets.china3dguide.com/')).toBe(
      'https://assets.china3dguide.com/models/china-macro.glb',
    )
    expect(resolveDioramaAssetUrl('/basis/', 'https://assets.china3dguide.com')).toBe(
      'https://assets.china3dguide.com/basis/',
    )
    expect(resolveDioramaAssetUrl('https://cdn.example.com/custom.glb', 'https://assets.china3dguide.com')).toBe(
      'https://cdn.example.com/custom.glb',
    )
  })
})
