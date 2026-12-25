import { describe, expect, it } from 'vitest'
import { shouldAutoHydrateDiorama } from '~/utils/diorama/hydration'
import {
  AWS_TERRARIUM_TILES,
  MUSEUM_MAP_PALETTE,
  buildRouteCoordinates,
  transformToMuseumStyle,
} from '~/utils/map/museum-style'

describe('3D Map hydration policy', () => {
  it('auto-hydrates on desktop viewports with fine pointer and normal data/motion settings', () => {
    expect(
      shouldAutoHydrateDiorama({
        viewportWidth: 1440,
        coarsePointer: false,
        saveData: false,
        reducedMotion: false,
      }),
    ).toBe(true)
  })

  it('requires explicit click on mobile viewports, coarse touch devices, Save-Data, or reduced motion', () => {
    expect(
      shouldAutoHydrateDiorama({
        viewportWidth: 375,
        coarsePointer: true,
        saveData: false,
        reducedMotion: false,
      }),
    ).toBe(false)

    expect(
      shouldAutoHydrateDiorama({
        viewportWidth: 767,
        coarsePointer: false,
        saveData: false,
        reducedMotion: false,
      }),
    ).toBe(false)

    expect(
      shouldAutoHydrateDiorama({
        viewportWidth: 1024,
        coarsePointer: true,
        saveData: false,
        reducedMotion: false,
      }),
    ).toBe(false)

    expect(
      shouldAutoHydrateDiorama({
        viewportWidth: 1440,
        coarsePointer: false,
        saveData: true,
        reducedMotion: false,
      }),
    ).toBe(false)

    expect(
      shouldAutoHydrateDiorama({
        viewportWidth: 1440,
        coarsePointer: false,
        saveData: false,
        reducedMotion: true,
      }),
    ).toBe(false)
  })
})

describe('Museum Atlas MapLibre style transformer', () => {
  const sampleLibertyStyle = {
    version: 8,
    sources: {
      openmaptiles: { type: 'vector', url: 'https://tiles.openfreemap.org/planet' },
    },
    layers: [
      { id: 'background', type: 'background', paint: { 'background-color': '#ffffff' } },
      { id: 'park', type: 'fill', paint: { 'fill-color': '#00ff00' } },
      { id: 'water', type: 'fill', paint: { 'fill-color': '#0000ff' } },
      { id: 'building-3d', type: 'fill-extrusion', minzoom: 14, paint: { 'fill-extrusion-color': '#ccc' } },
      { id: 'poi_r20', type: 'symbol', layout: { 'text-field': ['get', 'name'] }, paint: {} },
      { id: 'boundary_disputed', type: 'line', paint: {} },
      {
        id: 'label_city_capital',
        type: 'symbol',
        layout: { 'text-field': ['concat', ['get', 'name:latin'], '\n', ['get', 'name:nonlatin']] },
        paint: { 'text-color': '#000' },
      },
    ],
  }

  it('applies museum exhibition palette, AWS Terrarium 3D DEM terrain + hillshade, English labels, and atmospheric sky', () => {
    const style = transformToMuseumStyle(sampleLibertyStyle, {
      terrainExaggeration: 1.8,
      show3DBuildings: true,
    })

    expect(style.sources['museum-terrain-dem']?.tiles).toEqual(AWS_TERRARIUM_TILES)
    expect(style.sources['museum-hillshade-dem']?.encoding).toBe('terrarium')
    expect(style.terrain).toEqual({ source: 'museum-terrain-dem', exaggeration: 1.8 })
    expect(style.sky?.['sky-color']).toBe(MUSEUM_MAP_PALETTE.canvas)

    const layerIds = style.layers.map(l => l.id)
    expect(layerIds).toContain('museum-hillshade')
    expect(layerIds.indexOf('museum-hillshade')).toBeLessThan(layerIds.indexOf('water'))
    expect(layerIds).not.toContain('poi_r20')
    expect(layerIds).not.toContain('boundary_disputed')
    expect(layerIds).toContain('building-3d')

    const bg = style.layers.find(l => l.id === 'background')
    const water = style.layers.find(l => l.id === 'water')
    const capital = style.layers.find(l => l.id === 'label_city_capital')
    expect(bg?.paint?.['background-color']).toBe(MUSEUM_MAP_PALETTE.land)
    expect(water?.paint?.['fill-color']).toBe(MUSEUM_MAP_PALETTE.water)
    expect(capital?.layout?.['text-field']).toEqual([
      'coalesce',
      ['get', 'name:en'],
      ['get', 'name_en'],
      ['get', 'name:latin'],
      ['get', 'name'],
    ])
  })

  it('omits 3D building extrusion layer when show3DBuildings is false', () => {
    const style = transformToMuseumStyle(sampleLibertyStyle, {
      terrainExaggeration: 1.6,
      show3DBuildings: false,
    })
    expect(style.layers.some(l => l.id === 'building-3d')).toBe(false)
  })
})

describe('Editorial GeoJSON route geometry', () => {
  it('samples smooth curved rail corridors while preserving exact uncurved trail coordinates', () => {
    const curved = buildRouteCoordinates({
      id: 'hsr',
      label: 'Rail',
      variant: 'rail',
      curved: true,
      curveOffset: 0.14,
      coordinates: [
        [116.397, 39.9163],
        [109.2785, 34.3847],
      ],
    })
    expect(curved.length).toBeGreaterThan(20)
    expect(curved[0]).toEqual([116.397, 39.9163])
    expect(curved[curved.length - 1]).toEqual([109.2785, 34.3847])

    const straight = buildRouteCoordinates({
      id: 'axis',
      label: 'Axis',
      variant: 'axis',
      coordinates: [
        [116.397, 39.9126],
        [116.397, 39.9255],
      ],
    })
    expect(straight).toEqual([
      [116.397, 39.9126],
      [116.397, 39.9255],
    ])
  })
})
