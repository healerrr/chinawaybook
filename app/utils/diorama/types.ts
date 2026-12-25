export type Vec3Tuple = [number, number, number]

export interface DioramaCameraPose {
  position: Vec3Tuple
  target: Vec3Tuple
}

export interface DioramaHotspot {
  id: string
  index: number
  badge: string
  label: string
  region: string
  summary: string
  practicalTip: string
  position: Vec3Tuple
  camera?: DioramaCameraPose
}

export interface ProjectedHotspot {
  id: string
  x: number
  y: number
  visible: boolean
  clamped: boolean
}

export interface DioramaMountOptions {
  container: HTMLElement
  hotspots: DioramaHotspot[]
  modelUrl?: string
  basisPath?: string
  initialCamera?: DioramaCameraPose
  onProject: (projected: ProjectedHotspot[]) => void
  onReady?: () => void
  onError?: (message: string) => void
}

export interface DioramaController {
  focusHotspot: (hotspotId: string) => void
  resetView: () => void
  resize: () => void
  dispose: () => void
  getMemorySnapshot: () => { geometries: number; textures: number }
}
