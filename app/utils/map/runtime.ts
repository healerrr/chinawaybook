import {
  MUSEUM_MAP_PALETTE,
  OPENFREEMAP_LIBERTY_STYLE_URL,
  buildRouteCoordinates,
  transformToMuseumStyle,
} from './museum-style'
import type { MapCameraPose, MapController, MapHotspot, MapMountOptions, MapOverlayRoute } from './types'

let cachedRawLibertyStyle: Record<string, unknown> | null = null
let pendingStylePromise: Promise<Record<string, unknown>> | null = null

async function loadRawLibertyStyle(): Promise<Record<string, unknown>> {
  if (cachedRawLibertyStyle) {
    return cachedRawLibertyStyle
  }
  if (!pendingStylePromise) {
    pendingStylePromise = fetch(OPENFREEMAP_LIBERTY_STYLE_URL)
      .then(async (res) => {
        if (!res.ok) {
          throw new Error(`Unable to load OpenFreeMap vector style (HTTP ${res.status})`)
        }
        const json = (await res.json()) as Record<string, unknown>
        cachedRawLibertyStyle = json
        return json
      })
      .finally(() => {
        pendingStylePromise = null
      })
  }
  return pendingStylePromise
}

function createHotspotPinElement(
  hotspot: MapHotspot,
  isActive: boolean,
  onSelect: (id: string) => void,
): HTMLButtonElement {
  const btn = document.createElement('button')
  btn.type = 'button'
  btn.dataset.hotspotId = hotspot.id
  btn.setAttribute('aria-label', `Inspect hotspot ${hotspot.index}: ${hotspot.label}`)
  btn.setAttribute('aria-pressed', String(isActive))
  applyPinStyles(btn, isActive)

  const badge = document.createElement('span')
  badge.className = 'flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-white/20 text-[11px] font-bold'
  badge.textContent = String(hotspot.index)

  const text = document.createElement('span')
  text.className = 'hidden pr-1 whitespace-nowrap sm:inline'
  text.textContent = hotspot.label

  btn.appendChild(badge)
  btn.appendChild(text)

  btn.addEventListener('click', (event) => {
    event.stopPropagation()
    onSelect(hotspot.id)
  })

  return btn
}

function applyPinStyles(btn: HTMLButtonElement, isActive: boolean): void {
  btn.setAttribute('aria-pressed', String(isActive))
  btn.className = [
    'pointer-events-auto flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-white px-2 py-1 text-xs font-bold shadow-md transition-colors',
    isActive
      ? 'bg-teal text-white ring-2 ring-teal/30'
      : 'bg-cinnabar text-white hover:bg-cinnabar-hover',
  ].join(' ')
  btn.style.zIndex = isActive ? '20' : '10'
}

function addOverlayRoutes(
  map: import('maplibre-gl').Map,
  overlays: MapOverlayRoute[],
): void {
  if (overlays.length === 0) return

  const features = overlays.map((route) => ({
    type: 'Feature' as const,
    properties: {
      id: route.id,
      label: route.label,
      variant: route.variant,
    },
    geometry: {
      type: 'LineString' as const,
      coordinates: buildRouteCoordinates(route),
    },
  }))

  map.addSource('museum-editorial-routes', {
    type: 'geojson',
    data: {
      type: 'FeatureCollection',
      features,
    },
  })

  // Soft gallery ivory casing so editorial routes read clearly over any terrain/building
  map.addLayer({
    id: 'museum-routes-casing',
    type: 'line',
    source: 'museum-editorial-routes',
    layout: {
      'line-cap': 'round',
      'line-join': 'round',
    },
    paint: {
      'line-color': MUSEUM_MAP_PALETTE.canvas,
      'line-width': [
        'match',
        ['get', 'variant'],
        'rail', 7,
        'waterway', 6.5,
        'axis', 6.5,
        5.5,
      ],
      'line-opacity': 0.85,
    },
  })

  // Solid primary lines (rail, waterway, axis, trail)
  map.addLayer({
    id: 'museum-routes-solid',
    type: 'line',
    source: 'museum-editorial-routes',
    filter: ['!=', ['get', 'variant'], 'exit'],
    layout: {
      'line-cap': 'round',
      'line-join': 'round',
    },
    paint: {
      'line-color': [
        'match',
        ['get', 'variant'],
        'axis', MUSEUM_MAP_PALETTE.cinnabar,
        'trail', '#4A6E5D',
        MUSEUM_MAP_PALETTE.teal,
      ],
      'line-width': [
        'match',
        ['get', 'variant'],
        'rail', 3.6,
        'waterway', 3.5,
        'axis', 3.4,
        2.8,
      ],
      'line-opacity': 0.94,
    },
  })

  // Dashed cinnabar exit / connector legs (e.g., Guilin -> Hong Kong 240h exit)
  map.addLayer({
    id: 'museum-routes-dashed',
    type: 'line',
    source: 'museum-editorial-routes',
    filter: ['==', ['get', 'variant'], 'exit'],
    layout: {
      'line-cap': 'round',
      'line-join': 'round',
    },
    paint: {
      'line-color': MUSEUM_MAP_PALETTE.cinnabar,
      'line-width': 3.2,
      'line-dasharray': [2.2, 1.8],
      'line-opacity': 0.94,
    },
  })
}

export async function mountMapEngine(options: MapMountOptions): Promise<MapController> {
  const { container, scene, onSelectHotspot, onReady, onError } = options

  // Strictly dynamic import so maplibre-gl and its CSS are never in the initial entry chunk
  const [maplibregl] = await Promise.all([
    import('maplibre-gl'),
    import('maplibre-gl/dist/maplibre-gl.css'),
  ])

  maplibregl.setWorkerUrl('/maplibre/maplibre-gl-worker.mjs')

  const rawStyle = await loadRawLibertyStyle()
  const museumStyle = transformToMuseumStyle(rawStyle as never, {
    terrainExaggeration: scene.terrainExaggeration,
    show3DBuildings: scene.show3DBuildings,
  })

  let disposed = false
  let activeId: string | null = options.initialActiveHotspotId ?? null
  let is3DTilt = scene.initialCamera.pitch > 10

  const map = new maplibregl.Map({
    container,
    style: museumStyle as never,
    center: scene.initialCamera.center,
    zoom: scene.initialCamera.zoom,
    pitch: scene.initialCamera.pitch,
    bearing: scene.initialCamera.bearing,
    minZoom: scene.minZoom ?? 2.8,
    maxZoom: scene.maxZoom ?? 18.2,
    maxPitch: 72,
    attributionControl: false,
  })

  map.addControl(
    new maplibregl.AttributionControl({
      compact: true,
      customAttribution: '© OpenFreeMap · © OpenStreetMap · AWS Terrain Tiles',
    }),
    'bottom-right',
  )

  // Collapse compact attribution by default so mobile 16:9 maps remain unobstructed
  const collapseAttribution = () => {
    const attrib = container.querySelector('.maplibregl-ctrl-attrib')
    if (attrib) {
      attrib.classList.remove('maplibregl-compact-show')
      attrib.removeAttribute('open')
    }
  }
  collapseAttribution()

  map.addControl(
    new maplibregl.NavigationControl({
      showCompass: true,
      showZoom: true,
      visualizePitch: true,
    }),
    'top-right',
  )

  const markers: Array<{ id: string; marker: import('maplibre-gl').Marker; button: HTMLButtonElement }> = []

  const mountMarkers = () => {
    for (const hotspot of scene.hotspots) {
      const button = createHotspotPinElement(hotspot, activeId === hotspot.id, (id) => {
        onSelectHotspot(id)
      })
      const marker = new maplibregl.Marker({
        element: button,
        anchor: 'center',
      })
        .setLngLat(hotspot.coordinates)
        .addTo(map)
      markers.push({ id: hotspot.id, marker, button })
    }
  }

  let readyFired = false
  const signalReady = () => {
    if (disposed || readyFired) return
    readyFired = true
    onReady?.()
  }

  map.on('load', () => {
    if (disposed) return
    try {
      collapseAttribution()
      if (scene.overlays && scene.overlays.length > 0) {
        addOverlayRoutes(map, scene.overlays)
      }
      mountMarkers()
      signalReady()
    } catch (err) {
      onError?.(err instanceof Error ? err.message : 'Unable to initialize 3D map overlays.')
    }
  })

  map.on('error', (event: { error?: { message?: string } }) => {
    // Ignore transient single tile cancellation errors once map is interactive
    if (readyFired || disposed) return
    const msg = event.error?.message || 'WebGL map failed to initialize on this device.'
    if (/webgl/i.test(msg)) {
      onError?.(msg)
    }
  })

  const resizeObserver = typeof ResizeObserver !== 'undefined'
    ? new ResizeObserver(() => {
        if (!disposed) {
          map.resize()
        }
      })
    : null
  resizeObserver?.observe(container)

  const setActiveHotspot = (hotspotId: string | null) => {
    activeId = hotspotId
    for (const item of markers) {
      applyPinStyles(item.button, item.id === activeId)
    }
  }

  const flyToPose = (pose: MapCameraPose) => {
    if (disposed) return
    is3DTilt = pose.pitch > 10
    map.flyTo({
      center: pose.center,
      zoom: pose.zoom,
      pitch: pose.pitch,
      bearing: pose.bearing,
      duration: 1150,
      essential: true,
    })
  }

  const focusHotspot = (hotspotId: string) => {
    if (disposed) return
    setActiveHotspot(hotspotId)
    const hotspot = scene.hotspots.find(item => item.id === hotspotId)
    if (!hotspot) return

    if (hotspot.camera) {
      flyToPose(hotspot.camera)
    } else {
      flyToPose({
        center: hotspot.coordinates,
        zoom: Math.min(scene.maxZoom ?? 17, Math.max(scene.initialCamera.zoom + 1.4, 7)),
        pitch: Math.max(scene.initialCamera.pitch, 52),
        bearing: scene.initialCamera.bearing,
      })
    }
  }

  const resetView = () => {
    if (disposed) return
    setActiveHotspot(null)
    flyToPose(scene.initialCamera)
  }

  const toggleTilt = (): boolean => {
    if (disposed) return is3DTilt
    is3DTilt = !is3DTilt
    map.easeTo({
      pitch: is3DTilt ? Math.max(scene.initialCamera.pitch, 50) : 0,
      bearing: is3DTilt ? scene.initialCamera.bearing : 0,
      duration: 650,
    })
    return is3DTilt
  }

  const dispose = () => {
    if (disposed) return
    disposed = true
    resizeObserver?.disconnect()
    for (const item of markers) {
      item.marker.remove()
    }
    markers.length = 0
    map.remove()
  }

  return {
    focusHotspot,
    flyToPose,
    setActiveHotspot,
    resetView,
    toggleTilt,
    resize: () => {
      if (!disposed) map.resize()
    },
    dispose,
  }
}
