import type { LngLatTuple, MapOverlayRoute } from './types'

export const OPENFREEMAP_LIBERTY_STYLE_URL = 'https://tiles.openfreemap.org/styles/liberty'
export const AWS_TERRARIUM_TILES = ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png']

export const MUSEUM_MAP_PALETTE = {
  canvas: '#F7F5F0',
  land: '#F4F1E8',
  horizon: '#ECE7DC',
  water: '#C7DCE3',
  waterway: '#9BB9C5',
  park: '#DFE8DA',
  wood: '#D3E0CE',
  grass: '#E4ECDF',
  sand: '#ECE4D2',
  residential: '#EFECE3',
  buildingFlat: '#E7E2D7',
  buildingOutline: '#D2CBBF',
  roadMain: '#FAF8F3',
  roadCasing: '#D8D2C6',
  railLine: '#9FA9AE',
  boundary: '#B9B3A7',
  ink: '#1C2329',
  muted: '#5A6570',
  teal: '#2D5B6B',
  cinnabar: '#B83B2A',
  gold: '#C8953B',
  hillHighlight: '#FFFDF7',
  hillShadow: '#9B9183',
  hillAccent: '#7C7367',
} as const

export interface MuseumStyleOptions {
  terrainExaggeration: number
  show3DBuildings: boolean
}

interface RawMapLayer {
  id: string
  type: string
  source?: string
  'source-layer'?: string
  minzoom?: number
  maxzoom?: number
  filter?: unknown
  layout?: Record<string, unknown>
  paint?: Record<string, unknown>
}

interface RawMapStyle {
  version: number
  name?: string
  sources: Record<string, Record<string, unknown>>
  layers: RawMapLayer[]
  terrain?: Record<string, unknown>
  sky?: Record<string, unknown>
  [key: string]: unknown
}

const ENGLISH_LABEL_EXPRESSION = [
  'coalesce',
  ['get', 'name:en'],
  ['get', 'name_en'],
  ['get', 'name:latin'],
  ['get', 'name'],
]

const HIDDEN_LAYER_IDS = new Set([
  'poi_r20',
  'poi_r7',
  'road_one_way_arrow',
  'road_one_way_arrow_opposite',
  'highway-shield-us-interstate',
  'road_shield_us',
  'boundary_disputed',
])

/**
 * Pure transformer that converts OpenFreeMap's Liberty style JSON into our
 * Museum Exhibition 3D Atlas palette with English-first labels, AWS Terrarium 3D DEM
 * terrain + hillshade, warm limestone 3D buildings, and atmospheric ivory sky.
 */
export function transformToMuseumStyle(
  rawStyle: RawMapStyle,
  options: MuseumStyleOptions,
): RawMapStyle {
  const cloned: RawMapStyle = JSON.parse(JSON.stringify(rawStyle))

  // Separate raster-dem sources for terrain and hillshade (MapLibre best practice)
  cloned.sources['museum-terrain-dem'] = {
    type: 'raster-dem',
    tiles: AWS_TERRARIUM_TILES,
    tileSize: 256,
    maxzoom: 14,
    encoding: 'terrarium',
  }

  cloned.sources['museum-hillshade-dem'] = {
    type: 'raster-dem',
    tiles: AWS_TERRARIUM_TILES,
    tileSize: 256,
    maxzoom: 14,
    encoding: 'terrarium',
  }

  const transformedLayers: RawMapLayer[] = []
  let hillshadeInserted = false

  const hillshadeLayer: RawMapLayer = {
    id: 'museum-hillshade',
    type: 'hillshade',
    source: 'museum-hillshade-dem',
    minzoom: 3,
    paint: {
      'hillshade-method': 'standard',
      'hillshade-illumination-direction': 315,
      'hillshade-illumination-anchor': 'map',
      'hillshade-exaggeration': options.terrainExaggeration >= 1.5 ? 0.48 : 0.36,
      'hillshade-highlight-color': MUSEUM_MAP_PALETTE.hillHighlight,
      'hillshade-shadow-color': MUSEUM_MAP_PALETTE.hillShadow,
      'hillshade-accent-color': MUSEUM_MAP_PALETTE.hillAccent,
    },
  }

  for (const layer of cloned.layers) {
    if (HIDDEN_LAYER_IDS.has(layer.id)) {
      continue
    }

    const paint = (layer.paint = layer.paint || {})
    const layout = (layer.layout = layer.layout || {})

    // Insert hillshade right before water so terrain relief sculpts land without tinting oceans/rivers
    if (!hillshadeInserted && layer.id === 'water') {
      transformedLayers.push(hillshadeLayer)
      hillshadeInserted = true
    }

    if (layer.id === 'background') {
      paint['background-color'] = MUSEUM_MAP_PALETTE.land
    } else if (layer.id === 'natural_earth') {
      paint['raster-opacity'] = ['interpolate', ['linear'], ['zoom'], 1, 0.32, 6, 0.08, 7, 0]
      paint['raster-saturation'] = -0.35
      paint['raster-brightness-min'] = 0.14
    } else if (layer.id === 'water') {
      paint['fill-color'] = MUSEUM_MAP_PALETTE.water
      paint['fill-outline-color'] = MUSEUM_MAP_PALETTE.waterway
    } else if (layer.id.startsWith('waterway_') && layer.type === 'line') {
      paint['line-color'] = MUSEUM_MAP_PALETTE.waterway
    } else if (layer.id === 'park') {
      paint['fill-color'] = MUSEUM_MAP_PALETTE.park
      paint['fill-opacity'] = 0.72
      paint['fill-outline-color'] = '#C2D0BC'
    } else if (layer.id === 'park_outline') {
      paint['line-color'] = '#B8C7B2'
      paint['line-opacity'] = 0.45
    } else if (layer.id === 'landcover_wood') {
      paint['fill-color'] = MUSEUM_MAP_PALETTE.wood
      paint['fill-opacity'] = 0.48
    } else if (layer.id === 'landcover_grass' || layer.id === 'landcover_wetland') {
      paint['fill-color'] = MUSEUM_MAP_PALETTE.grass
      paint['fill-opacity'] = 0.45
    } else if (layer.id === 'landcover_sand') {
      paint['fill-color'] = MUSEUM_MAP_PALETTE.sand
      paint['fill-opacity'] = 0.55
    } else if (layer.id.startsWith('landuse_')) {
      paint['fill-color'] = MUSEUM_MAP_PALETTE.residential
      paint['fill-opacity'] = 0.45
    } else if (layer.id === 'building') {
      paint['fill-color'] = MUSEUM_MAP_PALETTE.buildingFlat
      paint['fill-outline-color'] = MUSEUM_MAP_PALETTE.buildingOutline
    } else if (layer.id === 'building-3d') {
      if (!options.show3DBuildings) {
        continue
      }
      layer.minzoom = 13.5
      paint['fill-extrusion-color'] = [
        'interpolate',
        ['linear'],
        ['coalesce', ['get', 'render_height'], 6],
        0,
        '#EFECE4',
        12,
        '#E4DDD1',
        35,
        '#D7CEC0',
        80,
        '#CBC1B2',
      ]
      paint['fill-extrusion-height'] = ['coalesce', ['get', 'render_height'], 6]
      paint['fill-extrusion-base'] = ['coalesce', ['get', 'render_min_height'], 0]
      paint['fill-extrusion-opacity'] = 0.9
      paint['fill-extrusion-vertical-gradient'] = true
    } else if (layer.id.startsWith('boundary_')) {
      paint['line-color'] = MUSEUM_MAP_PALETTE.boundary
      paint['line-opacity'] = layer.id === 'boundary_2'
        ? ['interpolate', ['linear'], ['zoom'], 2, 0.35, 6, 0.5]
        : 0.25
    } else if (layer.type === 'line' && (layer.id.startsWith('road_') || layer.id.startsWith('bridge_') || layer.id.startsWith('tunnel_'))) {
      if (layer.id.includes('rail')) {
        paint['line-color'] = MUSEUM_MAP_PALETTE.railLine
        paint['line-opacity'] = 0.55
      } else if (layer.id.includes('casing')) {
        paint['line-color'] = MUSEUM_MAP_PALETTE.roadCasing
      } else if (layer.id.includes('motorway') || layer.id.includes('trunk')) {
        paint['line-color'] = '#E9DEC8'
      } else {
        paint['line-color'] = MUSEUM_MAP_PALETTE.roadMain
      }
    }

    // Normalize all text labels to clean English-first typography in museum ink
    if (layer.type === 'symbol' && layout['text-field']) {
      if (
        layer.id.startsWith('label_')
        || layer.id.startsWith('water_')
        || layer.id === 'waterway_line_label'
        || layer.id.startsWith('poi_')
        || layer.id.startsWith('highway-name-')
        || layer.id === 'airport'
      ) {
        layout['text-field'] = ENGLISH_LABEL_EXPRESSION
      }

      if (layer.id.startsWith('water') || layer.id === 'waterway_line_label') {
        paint['text-color'] = MUSEUM_MAP_PALETTE.teal
        paint['text-halo-color'] = '#EEF5F7'
        paint['text-halo-width'] = 1.4
      } else if (layer.id === 'label_city_capital' || layer.id === 'label_country_1') {
        paint['text-color'] = MUSEUM_MAP_PALETTE.ink
        paint['text-halo-color'] = MUSEUM_MAP_PALETTE.canvas
        paint['text-halo-width'] = 1.6
      } else {
        paint['text-color'] = MUSEUM_MAP_PALETTE.muted
        paint['text-halo-color'] = MUSEUM_MAP_PALETTE.canvas
        paint['text-halo-width'] = 1.3
      }
    }

    transformedLayers.push(layer)
  }

  if (!hillshadeInserted) {
    transformedLayers.splice(1, 0, hillshadeLayer)
  }

  cloned.layers = transformedLayers

  if (options.terrainExaggeration > 0) {
    cloned.terrain = {
      source: 'museum-terrain-dem',
      exaggeration: options.terrainExaggeration,
    }
  }

  cloned.sky = {
    'sky-color': MUSEUM_MAP_PALETTE.canvas,
    'horizon-color': MUSEUM_MAP_PALETTE.horizon,
    'fog-color': MUSEUM_MAP_PALETTE.canvas,
    'sky-horizon-blend': 0.85,
    'horizon-fog-blend': 0.9,
    'fog-ground-blend': 0.88,
  }

  return cloned
}

/**
 * Sample a smooth quadratic Bezier curve between consecutive lng/lat pairs for
 * editorial rail corridors while keeping geographic river/trail traces exact.
 */
export function buildRouteCoordinates(route: MapOverlayRoute): LngLatTuple[] {
  if (!route.curved || route.coordinates.length < 2) {
    return route.coordinates
  }

  const sampled: LngLatTuple[] = []
  const offsetFactor = route.curveOffset ?? 0.14
  const stepsPerLeg = 28

  for (let i = 0; i < route.coordinates.length - 1; i++) {
    const [x0, y0] = route.coordinates[i]!
    const [x1, y1] = route.coordinates[i + 1]!
    const dx = x1 - x0
    const dy = y1 - y0
    const mx = (x0 + x1) / 2 - dy * offsetFactor
    const my = (y0 + y1) / 2 + dx * offsetFactor

    const startStep = i === 0 ? 0 : 1
    for (let s = startStep; s <= stepsPerLeg; s++) {
      const t = s / stepsPerLeg
      const inv = 1 - t
      const lng = inv * inv * x0 + 2 * inv * t * mx + t * t * x1
      const lat = inv * inv * y0 + 2 * inv * t * my + t * t * y1
      sampled.push([Number(lng.toFixed(5)), Number(lat.toFixed(5))])
    }
  }

  return sampled
}
