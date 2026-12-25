export interface StagePoint {
  x: number
  y: number
  visible: boolean
  clamped: boolean
}

export interface PopoverPlacement {
  horizontal: 'left' | 'right'
  vertical: 'top' | 'bottom'
}

export function projectNdcToStage(
  ndcX: number,
  ndcY: number,
  ndcZ: number,
  width: number,
  height: number,
  padding = 28,
): StagePoint {
  if (width <= 0 || height <= 0 || ndcZ < -1 || ndcZ > 1) {
    return { x: 0, y: 0, visible: false, clamped: false }
  }

  const rawX = ((ndcX + 1) * 0.5) * width
  const rawY = ((1 - ndcY) * 0.5) * height

  const offscreenMarginX = width * 0.25
  const offscreenMarginY = height * 0.25

  if (
    rawX < -offscreenMarginX
    || rawX > width + offscreenMarginX
    || rawY < -offscreenMarginY
    || rawY > height + offscreenMarginY
  ) {
    return { x: 0, y: 0, visible: false, clamped: false }
  }

  const safePadding = Math.max(8, Math.min(padding, Math.floor(Math.min(width, height) * 0.25)))
  const x = Math.min(Math.max(rawX, safePadding), width - safePadding)
  const y = Math.min(Math.max(rawY, safePadding), height - safePadding)

  return {
    x: Math.round(x * 10) / 10,
    y: Math.round(y * 10) / 10,
    visible: true,
    clamped: rawX !== x || rawY !== y,
  }
}

export function computePopoverPlacement(
  pinX: number,
  pinY: number,
  stageWidth: number,
  stageHeight: number,
): PopoverPlacement {
  return {
    horizontal: pinX > stageWidth * 0.55 ? 'left' : 'right',
    vertical: pinY > stageHeight * 0.6 ? 'top' : 'bottom',
  }
}
