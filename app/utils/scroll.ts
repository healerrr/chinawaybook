export const BACK_TO_TOP_THRESHOLD_PX = 420

export interface BackToTopMetrics {
  visible: boolean
  progress: number
}

export function computeBackToTopState(
  scrollY: number,
  scrollHeight: number,
  viewportHeight: number,
  thresholdPx: number = BACK_TO_TOP_THRESHOLD_PX,
): BackToTopMetrics {
  const safeScrollY = Number.isFinite(scrollY) ? Math.max(0, scrollY) : 0
  const safeScrollHeight = Number.isFinite(scrollHeight) ? Math.max(0, scrollHeight) : 0
  const safeViewportHeight = Number.isFinite(viewportHeight) ? Math.max(0, viewportHeight) : 0
  const maxScroll = Math.max(0, safeScrollHeight - safeViewportHeight)

  const progress = maxScroll > 0
    ? Math.min(1, Math.max(0, safeScrollY / maxScroll))
    : 0

  return {
    visible: safeScrollY >= thresholdPx,
    progress,
  }
}

export function resolveScrollBehavior(prefersReducedMotion: boolean): ScrollBehavior {
  return prefersReducedMotion ? 'auto' : 'smooth'
}
