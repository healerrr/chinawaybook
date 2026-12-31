import rawHeroCovers from '~/data/hero-covers.json'

export interface HeroCoverPlate {
  id: string
  plateNumber: string
  location: string
  ctaLabel: string
  to: string
  src: string
  width: number
  height: number
  alt: string
  caption: string
  credit: string
  license: string
  sourceUrl: string
}

interface HeroCoversManifest {
  version: string
  budgets: {
    maxCoverBytes: number
  }
  covers: HeroCoverPlate[]
}

const manifest = rawHeroCovers as HeroCoversManifest

export const HERO_COVER_BUDGETS = manifest.budgets

export function getHeroCoverPlates(): HeroCoverPlate[] {
  return manifest.covers
}
