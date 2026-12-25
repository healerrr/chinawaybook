export type LngLatTuple = [number, number]

export interface MapCameraPose {
  center: LngLatTuple
  zoom: number
  pitch: number
  bearing: number
}

export interface MapHotspot {
  id: string
  index: number
  badge: string
  label: string
  region: string
  summary: string
  practicalTip: string
  coordinates: LngLatTuple
  camera?: MapCameraPose
}

export interface MapOverlayRoute {
  id: string
  label: string
  variant: 'rail' | 'exit' | 'axis' | 'waterway' | 'trail'
  curved?: boolean
  curveOffset?: number
  coordinates: LngLatTuple[]
}

export interface MapCameraKeyframe {
  id: string
  label: string
  dayRange?: string
  summary: string
  hotspotId?: string
  camera: MapCameraPose
}

export interface MapSceneConfig {
  id: string
  initialCamera: MapCameraPose
  terrainExaggeration: number
  show3DBuildings: boolean
  minZoom?: number
  maxZoom?: number
  overlays?: MapOverlayRoute[]
  hotspots: MapHotspot[]
}

export interface MapMountOptions {
  container: HTMLElement
  scene: MapSceneConfig
  initialActiveHotspotId?: string | null
  onSelectHotspot: (hotspotId: string) => void
  onReady?: () => void
  onError?: (message: string) => void
}

export interface MapController {
  focusHotspot: (hotspotId: string) => void
  flyToPose: (pose: MapCameraPose) => void
  setActiveHotspot: (hotspotId: string | null) => void
  resetView: () => void
  toggleTilt: () => boolean
  resize: () => void
  dispose: () => void
}
