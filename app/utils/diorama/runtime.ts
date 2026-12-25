import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { disposeDioramaResources } from './dispose'
import { createProceduralChinaDiorama } from './procedural-terrain'
import { projectNdcToStage } from './projection'
import type {
  DioramaCameraPose,
  DioramaController,
  DioramaMountOptions,
  ProjectedHotspot,
} from './types'

const DEFAULT_CAMERA: DioramaCameraPose = {
  position: [6.8, 6.2, 8.4],
  target: [0.2, 0.45, 0.15],
}

export async function mountDioramaEngine(options: DioramaMountOptions): Promise<DioramaController> {
  const { container, hotspots, modelUrl, basisPath = '/basis/' } = options
  const initialPose = options.initialCamera || DEFAULT_CAMERA

  let disposed = false
  let rafId: number | null = null
  let resizeObserver: ResizeObserver | null = null
  let ktx2Loader: { dispose: () => void } | null = null

  const width = Math.max(container.clientWidth, 1)
  const height = Math.max(container.clientHeight, 1)

  const scene = new THREE.Scene()
  scene.background = new THREE.Color('#F7F5F0')

  const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 80)
  camera.position.set(...initialPose.position)

  let renderer: THREE.WebGLRenderer
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    })
  } catch {
    const message = 'WebGL is unavailable on this browser; showing static exhibition view.'
    options.onError?.(message)
    throw new Error(message)
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.setSize(width, height, false)
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap

  renderer.domElement.style.width = '100%'
  renderer.domElement.style.height = '100%'
  renderer.domElement.style.display = 'block'
  renderer.domElement.setAttribute('aria-label', 'Interactive 3D China diorama canvas')

  container.appendChild(renderer.domElement)

  // Bright matte museum gallery lighting (no dark neon)
  const hemiLight = new THREE.HemisphereLight('#FFFFFF', '#E6DFD2', 1.4)
  hemiLight.position.set(0, 12, 0)
  scene.add(hemiLight)

  const keyLight = new THREE.DirectionalLight('#FFFBF2', 1.35)
  keyLight.position.set(7.5, 11.5, 6.5)
  keyLight.castShadow = true
  keyLight.shadow.mapSize.set(1024, 1024)
  keyLight.shadow.camera.near = 1
  keyLight.shadow.camera.far = 30
  keyLight.shadow.camera.left = -8
  keyLight.shadow.camera.right = 8
  keyLight.shadow.camera.top = 8
  keyLight.shadow.camera.bottom = -8
  keyLight.shadow.bias = -0.0006
  scene.add(keyLight)

  const rimLight = new THREE.DirectionalLight('#D5E4EA', 0.45)
  rimLight.position.set(-8, 6, -7)
  scene.add(rimLight)

  const controls = new OrbitControls(camera, renderer.domElement)
  controls.target.set(...initialPose.target)
  controls.enableDamping = true
  controls.dampingFactor = 0.065
  controls.enablePan = false
  controls.minDistance = 4.2
  controls.maxDistance = 16.5
  controls.minPolarAngle = 0.28
  controls.maxPolarAngle = Math.PI * 0.455
  controls.update()

  // Camera transition state
  let transitionTargetPos: THREE.Vector3 | null = null
  let transitionTargetLook: THREE.Vector3 | null = null

  const cancelTransition = () => {
    transitionTargetPos = null
    transitionTargetLook = null
  }
  controls.addEventListener('start', cancelTransition)

  // Load external compressed GLB (Meshopt + KTX2/WebP) if provided, else render procedural diorama
  if (modelUrl) {
    try {
      const [{ GLTFLoader }, { KTX2Loader }, meshoptModule] = await Promise.all([
        import('three/examples/jsm/loaders/GLTFLoader.js'),
        import('three/examples/jsm/loaders/KTX2Loader.js'),
        import('three/examples/jsm/libs/meshopt_decoder.module.js'),
      ])

      if (disposed) {
        disposeDioramaResources({ scene, controls, renderer })
        return createDisposedController()
      }

      if (meshoptModule.MeshoptDecoder?.ready) {
        await meshoptModule.MeshoptDecoder.ready
      }

      const ktx2 = new KTX2Loader()
      ktx2.setTranscoderPath(basisPath)
      ktx2.detectSupport(renderer)
      ktx2Loader = ktx2

      const gltfLoader = new GLTFLoader()
      gltfLoader.setKTX2Loader(ktx2)
      gltfLoader.setMeshoptDecoder(meshoptModule.MeshoptDecoder)

      const gltf = await gltfLoader.loadAsync(modelUrl)
      if (disposed) {
        disposeDioramaResources({ scene: gltf.scene })
        disposeDioramaResources({ scene, controls, ktx2Loader, renderer })
        ktx2Loader = null
        return createDisposedController()
      }

      gltf.scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.castShadow = true
          obj.receiveShadow = true
        }
      })

      scene.add(gltf.scene)
    } catch {
      const message = 'Unable to load the 3D diorama model right now; showing static exhibition poster.'
      if (!disposed) {
        disposed = true
        controls.removeEventListener('start', cancelTransition)
        disposeDioramaResources({ scene, controls, ktx2Loader, renderer })
        ktx2Loader = null
      }
      throw new Error(message)
    }
  } else {
    scene.add(createProceduralChinaDiorama(THREE))
  }

  const onContextLost = (event: Event) => {
    event.preventDefault()
    options.onError?.('WebGL context was interrupted; restored static poster view.')
  }
  renderer.domElement.addEventListener('webglcontextlost', onContextLost, false)

  const handleResize = () => {
    if (disposed) return
    const nextWidth = Math.max(container.clientWidth, 1)
    const nextHeight = Math.max(container.clientHeight, 1)
    camera.aspect = nextWidth / nextHeight
    camera.updateProjectionMatrix()
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(nextWidth, nextHeight, false)
  }

  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(handleResize)
    resizeObserver.observe(container)
  }

  const scratchVec = new THREE.Vector3()
  let lastProjectedSignature = ''

  const updateHotspotProjections = () => {
    const stageWidth = container.clientWidth
    const stageHeight = container.clientHeight
    if (stageWidth <= 0 || stageHeight <= 0) return

    const projected: ProjectedHotspot[] = []
    let signature = ''

    for (const hotspot of hotspots) {
      scratchVec.set(hotspot.position[0], hotspot.position[1], hotspot.position[2])
      scratchVec.project(camera)

      const point = projectNdcToStage(
        scratchVec.x,
        scratchVec.y,
        scratchVec.z,
        stageWidth,
        stageHeight,
        26,
      )

      projected.push({
        id: hotspot.id,
        x: point.x,
        y: point.y,
        visible: point.visible,
        clamped: point.clamped,
      })
      signature += `${hotspot.id}:${point.x},${point.y},${point.visible ? 1 : 0}|`
    }

    if (signature !== lastProjectedSignature) {
      lastProjectedSignature = signature
      options.onProject(projected)
    }
  }

  const animate = () => {
    if (disposed) return
    rafId = window.requestAnimationFrame(animate)

    if (transitionTargetPos && transitionTargetLook) {
      camera.position.lerp(transitionTargetPos, 0.09)
      controls.target.lerp(transitionTargetLook, 0.09)
      if (
        camera.position.distanceTo(transitionTargetPos) < 0.04
        && controls.target.distanceTo(transitionTargetLook) < 0.04
      ) {
        camera.position.copy(transitionTargetPos)
        controls.target.copy(transitionTargetLook)
        cancelTransition()
      }
    }

    controls.update()
    renderer.render(scene, camera)
    updateHotspotProjections()
  }

  // Initial synchronous render + projection before notifying ready
  renderer.render(scene, camera)
  updateHotspotProjections()
  options.onReady?.()
  rafId = window.requestAnimationFrame(animate)

  const flyToPose = (pose: DioramaCameraPose) => {
    if (disposed) return
    transitionTargetPos = new THREE.Vector3(...pose.position)
    transitionTargetLook = new THREE.Vector3(...pose.target)
  }

  const focusHotspot = (hotspotId: string) => {
    if (disposed) return
    const hotspot = hotspots.find(item => item.id === hotspotId)
    if (!hotspot) return

    const target = hotspot.camera?.target || hotspot.position
    const position = hotspot.camera?.position || [
      hotspot.position[0] + 2.8,
      hotspot.position[1] + 2.6,
      hotspot.position[2] + 3.4,
    ]

    flyToPose({ position, target })
  }

  const resetView = () => {
    if (disposed) return
    flyToPose(initialPose)
  }

  const dispose = () => {
    if (disposed) return
    disposed = true

    if (rafId !== null) {
      window.cancelAnimationFrame(rafId)
      rafId = null
    }

    resizeObserver?.disconnect()
    resizeObserver = null

    controls.removeEventListener('start', cancelTransition)
    renderer.domElement.removeEventListener('webglcontextlost', onContextLost, false)

    disposeDioramaResources({
      scene,
      controls,
      ktx2Loader,
      renderer,
    })

    ktx2Loader = null
  }

  return {
    focusHotspot,
    flyToPose,
    resetView,
    resize: handleResize,
    dispose,
    getMemorySnapshot: () => ({
      geometries: renderer.info.memory.geometries,
      textures: renderer.info.memory.textures,
    }),
  }
}

function createDisposedController(): DioramaController {
  return {
    focusHotspot: () => {},
    flyToPose: () => {},
    resetView: () => {},
    resize: () => {},
    dispose: () => {},
    getMemorySnapshot: () => ({ geometries: 0, textures: 0 }),
  }
}
