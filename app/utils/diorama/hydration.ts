export interface HydrationEnvironment {
  viewportWidth: number
  coarsePointer: boolean
  saveData: boolean
  reducedMotion: boolean
}

export const DESKTOP_MIN_WIDTH = 768

export function shouldAutoHydrateDiorama(env: HydrationEnvironment): boolean {
  if (env.viewportWidth < DESKTOP_MIN_WIDTH) {
    return false
  }
  if (env.coarsePointer) {
    return false
  }
  if (env.saveData) {
    return false
  }
  if (env.reducedMotion) {
    return false
  }
  return true
}

interface ConnectionLike {
  saveData?: boolean
}

interface NavigatorWithConnection extends Navigator {
  connection?: ConnectionLike
}

export function detectHydrationEnvironment(): HydrationEnvironment {
  if (typeof window === 'undefined') {
    return {
      viewportWidth: 0,
      coarsePointer: true,
      saveData: false,
      reducedMotion: false,
    }
  }

  const nav = navigator as NavigatorWithConnection
  const coarsePointer = typeof window.matchMedia === 'function'
    ? window.matchMedia('(pointer: coarse)').matches
    : false
  const reducedMotion = typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false

  return {
    viewportWidth: window.innerWidth,
    coarsePointer,
    saveData: Boolean(nav.connection?.saveData),
    reducedMotion,
  }
}
