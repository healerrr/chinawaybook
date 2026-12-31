import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { getAllDailyCities } from '~/utils/content/daily-cities'
import { getAllGuides } from '~/utils/content/guides'
import { getHeroCoverPlates, HERO_COVER_BUDGETS } from '~/utils/content/hero-covers'
import {
  getAllEditorialPhotos,
  getEditorialPhotoForGuide,
  getEditorialPhotoForStay,
  PHOTO_BUDGETS,
} from '~/utils/content/photos'
import { getAllEditorialPlates, PLATE_BUDGETS } from '~/utils/content/plates'
import { getAllStays } from '~/utils/content/stays'

const publicDir = path.resolve(process.cwd(), 'public')

describe('Documentary photography & open-license attribution invariants', () => {
  it('all 8 core editorial plates carry real photographer credits, open licenses, and <= 150 KB assets', () => {
    const plates = getAllEditorialPlates()
    expect(plates).toHaveLength(8)

    for (const plate of plates) {
      expect(plate.credit?.trim().length).toBeGreaterThan(1)
      expect(plate.license).toMatch(/^(CC0|CC BY|Public domain)/i)
      expect(plate.sourceUrl).toMatch(/^https:\/\/commons\.wikimedia\.org\//)

      const abs = path.join(publicDir, plate.src.replace(/^\/+/, ''))
      expect(fs.existsSync(abs), `Missing plate file: ${plate.src}`).toBe(true)
      expect(fs.statSync(abs).size).toBeLessThanOrEqual(PLATE_BUDGETS.maxPlateBytes)
    }

    // Confirm all 5 architectural schematic diagrams remain available inline as diagramSrc
    const platesWithDiagrams = plates.filter(p => Boolean(p.diagramSrc))
    expect(platesWithDiagrams).toHaveLength(5)
  })

  it('all 14 documentary feature photos exist on disk, stay under 150 KB, and carry attribution metadata', () => {
    const photos = getAllEditorialPhotos()
    expect(photos.length).toBeGreaterThanOrEqual(14)

    for (const photo of photos) {
      expect(photo.alt.trim().length).toBeGreaterThan(20)
      expect(photo.caption).toContain('FIG.')
      expect(photo.credit.trim().length).toBeGreaterThan(1)
      expect(photo.license).toMatch(/^(CC0|CC BY|Public domain)/i)
      expect(photo.sourceUrl).toMatch(/^https:\/\/commons\.wikimedia\.org\//)
      expect(photo.width).toBeGreaterThanOrEqual(960)
      expect(photo.height).toBeGreaterThanOrEqual(540)

      const abs = path.join(publicDir, photo.src.replace(/^\/+/, ''))
      expect(fs.existsSync(abs), `Missing photo file: ${photo.src}`).toBe(true)
      expect(fs.statSync(abs).size).toBeLessThanOrEqual(PHOTO_BUDGETS.maxPhotoBytes)
    }
  })

  it('maps every city stay and field guide to a valid documentary photograph', () => {
    const stayPhotoIds = new Set(getAllStays().map(stay => getEditorialPhotoForStay(stay.slug).id))
    expect(stayPhotoIds.size).toBe(6)

    for (const guide of getAllGuides()) {
      const photo = getEditorialPhotoForGuide(guide.slug)
      expect(photo.src.startsWith('/photos/')).toBe(true)
    }
  })

  it('gives all 20 daily regional cities unique, licensed documentary photos under 150 KB', () => {
    const cities = getAllDailyCities()
    expect(cities).toHaveLength(20)
    const seenSrcs = new Set<string>()

    for (const city of cities) {
      expect(city.photo.src).toBe(`/photos/cities/${city.id}.webp`)
      expect(seenSrcs.has(city.photo.src)).toBe(false)
      seenSrcs.add(city.photo.src)

      expect(city.photo.alt.trim().length).toBeGreaterThan(25)
      expect(city.photo.caption.trim().length).toBeGreaterThan(20)
      expect(city.photo.credit.trim().length).toBeGreaterThan(1)
      expect(city.photo.license).toMatch(/^(CC0|CC BY|Public domain)/i)
      expect(city.photo.sourceUrl).toMatch(/^https:\/\/commons\.wikimedia\.org\//)
      expect(city.photo.width / city.photo.height).toBeCloseTo(16 / 9, 2)

      const abs = path.join(publicDir, city.photo.src.replace(/^\/+/, ''))
      expect(fs.existsSync(abs), `Missing city photo: ${city.photo.src}`).toBe(true)
      expect(fs.statSync(abs).size).toBeLessThanOrEqual(PHOTO_BUDGETS.maxPhotoBytes)
    }
  })

  it('gives all 5 homepage hero cover plates licensed Wikimedia photography under 150 KB', () => {
    const covers = getHeroCoverPlates()
    expect(covers).toHaveLength(5)
    expect(covers[0]?.to).toBe('/itineraries/10-day-classic-china/')
    expect(covers[4]?.to).toBe('/stays/shanghai-where-to-stay/')

    for (const cover of covers) {
      expect(cover.src.startsWith('/photos/hero/')).toBe(true)
      expect(cover.to.startsWith('/') && cover.to.endsWith('/')).toBe(true)
      expect(cover.caption).toContain('FIG.')
      expect(cover.credit.trim().length).toBeGreaterThan(1)
      expect(cover.license).toMatch(/^(CC0|CC BY|Public domain)/i)
      expect(cover.sourceUrl).toMatch(/^https:\/\/commons\.wikimedia\.org\//)
      expect(cover.width / cover.height).toBeCloseTo(16 / 9, 2)

      const abs = path.join(publicDir, cover.src.replace(/^\/+/, ''))
      expect(fs.existsSync(abs), `Missing hero cover: ${cover.src}`).toBe(true)
      expect(fs.statSync(abs).size).toBeLessThanOrEqual(HERO_COVER_BUDGETS.maxCoverBytes)
    }
  })
})
