import { describe, expect, it, vi } from 'vitest'
import { disposeDioramaResources, type Object3DLike } from '~/utils/diorama/dispose'
import { shouldAutoHydrateDiorama } from '~/utils/diorama/hydration'
import { computePopoverPlacement, projectNdcToStage } from '~/utils/diorama/projection'

describe('Diorama hydration policy', () => {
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

describe('Diorama hotspot projection and clamping', () => {
  it('projects centered NDC coordinates accurately to stage pixels', () => {
    const point = projectNdcToStage(0, 0, 0.5, 1000, 562.5)
    expect(point).toEqual({
      x: 500,
      y: 281.3,
      visible: true,
      clamped: false,
    })
  })

  it('hides points behind the camera or outside clipping range', () => {
    expect(projectNdcToStage(0, 0, 1.05, 800, 450).visible).toBe(false)
    expect(projectNdcToStage(0, 0, -1.1, 800, 450).visible).toBe(false)
    expect(projectNdcToStage(2.2, 0, 0.3, 800, 450).visible).toBe(false)
  })

  it('clamps near-edge coordinates safely inside a 375px mobile stage', () => {
    const mobileWidth = 375
    const mobileHeight = 211
    const edgePoint = projectNdcToStage(0.99, -0.99, 0.2, mobileWidth, mobileHeight, 26)

    expect(edgePoint.visible).toBe(true)
    expect(edgePoint.clamped).toBe(true)
    expect(edgePoint.x).toBeLessThanOrEqual(mobileWidth - 26)
    expect(edgePoint.y).toBeLessThanOrEqual(mobileHeight - 26)

    const placement = computePopoverPlacement(edgePoint.x, edgePoint.y, mobileWidth, mobileHeight)
    expect(placement).toEqual({ horizontal: 'left', vertical: 'top' })
  })
})

describe('Diorama GPU resource disposal', () => {
  it('disposes every unique geometry, single/array material, texture, controls, KTX2 loader, and renderer', () => {
    const sharedGeo = { dispose: vi.fn() }
    const meshGeo = { dispose: vi.fn() }

    const sharedTexture = { dispose: vi.fn() }
    const normalTexture = { dispose: vi.fn() }
    const envTexture = { dispose: vi.fn() }

    const singleMat = {
      dispose: vi.fn(),
      map: sharedTexture,
      normalMap: normalTexture,
    }
    const multiMatA = {
      dispose: vi.fn(),
      map: sharedTexture,
    }
    const multiMatB = {
      dispose: vi.fn(),
    }

    const children: Object3DLike[] = [
      { geometry: sharedGeo, material: singleMat, traverse: () => {} },
      { geometry: sharedGeo, material: [multiMatA, multiMatB], traverse: () => {} },
      { geometry: meshGeo, material: singleMat, traverse: () => {} },
    ]

    const sceneClear = vi.fn()
    const scene = {
      environment: envTexture,
      clear: sceneClear,
      traverse: (cb: (obj: Object3DLike) => void) => {
        for (const child of children) {
          cb(child)
        }
      },
    }

    const controls = { dispose: vi.fn() }
    const ktx2Loader = { dispose: vi.fn() }
    const remove = vi.fn()
    const domElement = { remove }
    const renderLists = { dispose: vi.fn() }
    const renderer = {
      dispose: vi.fn(),
      renderLists,
      domElement,
    }

    const summary = disposeDioramaResources({
      scene,
      controls,
      ktx2Loader,
      renderer,
    })

    expect(summary).toEqual({
      geometries: 2,
      materials: 3,
      textures: 3,
      controlsDisposed: true,
      ktx2LoaderDisposed: true,
      rendererDisposed: true,
      canvasRemoved: true,
    })

    expect(sharedGeo.dispose).toHaveBeenCalledOnce()
    expect(meshGeo.dispose).toHaveBeenCalledOnce()
    expect(singleMat.dispose).toHaveBeenCalledOnce()
    expect(multiMatA.dispose).toHaveBeenCalledOnce()
    expect(multiMatB.dispose).toHaveBeenCalledOnce()
    expect(sharedTexture.dispose).toHaveBeenCalledOnce()
    expect(normalTexture.dispose).toHaveBeenCalledOnce()
    expect(envTexture.dispose).toHaveBeenCalledOnce()
    expect(sceneClear).toHaveBeenCalledOnce()
    expect(controls.dispose).toHaveBeenCalledOnce()
    expect(ktx2Loader.dispose).toHaveBeenCalledOnce()
    expect(renderLists.dispose).toHaveBeenCalledOnce()
    expect(renderer.dispose).toHaveBeenCalledOnce()
    expect(remove).toHaveBeenCalledOnce()
  })
})
