export interface Disposable {
  dispose: () => void
}

export interface MaterialLike extends Disposable {
  [key: string]: unknown
}

export interface Object3DLike {
  geometry?: Disposable
  material?: MaterialLike | MaterialLike[]
  traverse: (callback: (obj: Object3DLike) => void) => void
}

export interface SceneLike extends Object3DLike {
  background?: unknown
  environment?: unknown
  clear?: () => void
}

export interface RendererLike extends Disposable {
  domElement?: { remove?: () => void }
  renderLists?: Disposable
}

export interface DioramaDisposalTarget {
  scene?: SceneLike | null
  controls?: Disposable | null
  ktx2Loader?: Disposable | null
  renderer?: RendererLike | null
}

export interface DisposalSummary {
  geometries: number
  materials: number
  textures: number
  controlsDisposed: boolean
  ktx2LoaderDisposed: boolean
  rendererDisposed: boolean
  canvasRemoved: boolean
}

const TEXTURE_SLOTS = [
  'map',
  'normalMap',
  'roughnessMap',
  'metalnessMap',
  'aoMap',
  'emissiveMap',
  'alphaMap',
  'bumpMap',
  'displacementMap',
  'envMap',
  'lightMap',
  'clearcoatMap',
  'clearcoatNormalMap',
  'clearcoatRoughnessMap',
  'sheenColorMap',
  'sheenRoughnessMap',
  'specularMap',
  'specularColorMap',
  'specularIntensityMap',
  'thicknessMap',
  'transmissionMap',
  'iridescenceMap',
  'iridescenceThicknessMap',
  'anisotropyMap',
  'matcap',
  'gradientMap',
] as const

function isDisposable(value: unknown): value is Disposable {
  return typeof value === 'object' && value !== null && typeof (value as Disposable).dispose === 'function'
}

export function disposeDioramaResources(target: DioramaDisposalTarget): DisposalSummary {
  const disposedGeometries = new Set<object>()
  const disposedMaterials = new Set<object>()
  const disposedTextures = new Set<object>()

  const disposeMaterial = (material: MaterialLike) => {
    for (const slot of TEXTURE_SLOTS) {
      const candidate = material[slot]
      if (isDisposable(candidate) && !disposedTextures.has(candidate)) {
        disposedTextures.add(candidate)
        candidate.dispose()
      }
    }

    if (!disposedMaterials.has(material)) {
      disposedMaterials.add(material)
      material.dispose()
    }
  }

  if (target.scene) {
    target.scene.traverse((obj) => {
      if (obj.geometry && isDisposable(obj.geometry) && !disposedGeometries.has(obj.geometry)) {
        disposedGeometries.add(obj.geometry)
        obj.geometry.dispose()
      }

      if (Array.isArray(obj.material)) {
        for (const mat of obj.material) {
          if (mat && isDisposable(mat)) {
            disposeMaterial(mat)
          }
        }
      } else if (obj.material && isDisposable(obj.material)) {
        disposeMaterial(obj.material)
      }
    })

    if (isDisposable(target.scene.background) && !disposedTextures.has(target.scene.background)) {
      disposedTextures.add(target.scene.background)
      target.scene.background.dispose()
    }

    if (isDisposable(target.scene.environment) && !disposedTextures.has(target.scene.environment)) {
      disposedTextures.add(target.scene.environment)
      target.scene.environment.dispose()
    }

    target.scene.clear?.()
  }

  let controlsDisposed = false
  if (target.controls && isDisposable(target.controls)) {
    target.controls.dispose()
    controlsDisposed = true
  }

  let ktx2LoaderDisposed = false
  if (target.ktx2Loader && isDisposable(target.ktx2Loader)) {
    target.ktx2Loader.dispose()
    ktx2LoaderDisposed = true
  }

  let rendererDisposed = false
  let canvasRemoved = false
  if (target.renderer) {
    target.renderer.renderLists?.dispose()
    target.renderer.dispose()
    rendererDisposed = true

    const canvas = target.renderer.domElement
    if (typeof canvas?.remove === 'function') {
      canvas.remove()
      canvasRemoved = true
    }
  }

  return {
    geometries: disposedGeometries.size,
    materials: disposedMaterials.size,
    textures: disposedTextures.size,
    controlsDisposed,
    ktx2LoaderDisposed,
    rendererDisposed,
    canvasRemoved,
  }
}
