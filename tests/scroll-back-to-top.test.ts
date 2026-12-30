import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  BACK_TO_TOP_THRESHOLD_PX,
  computeBackToTopState,
  resolveScrollBehavior,
} from '~/utils/scroll'

describe('BackToTopButton scroll utilities & editorial compliance', () => {
  it('stays hidden near the top and appears once scroll passes the threshold', () => {
    expect(computeBackToTopState(0, 3000, 900)).toEqual({
      visible: false,
      progress: 0,
    })

    expect(computeBackToTopState(BACK_TO_TOP_THRESHOLD_PX - 1, 3000, 900).visible).toBe(false)

    const atThreshold = computeBackToTopState(BACK_TO_TOP_THRESHOLD_PX, 3000, 900)
    expect(atThreshold.visible).toBe(true)
    expect(atThreshold.progress).toBeCloseTo(420 / 2100, 4)

    const atBottom = computeBackToTopState(2100, 3000, 900)
    expect(atBottom.visible).toBe(true)
    expect(atBottom.progress).toBe(1)
  })

  it('clamps out-of-range scroll values and handles non-scrollable short pages safely', () => {
    expect(computeBackToTopState(-40, 2000, 800)).toEqual({
      visible: false,
      progress: 0,
    })
    expect(computeBackToTopState(5000, 2000, 800)).toEqual({
      visible: true,
      progress: 1,
    })
    expect(computeBackToTopState(100, 700, 900)).toEqual({
      visible: false,
      progress: 0,
    })
  })

  it('respects prefers-reduced-motion when selecting scroll behavior', () => {
    expect(resolveScrollBehavior(false)).toBe('smooth')
    expect(resolveScrollBehavior(true)).toBe('auto')
  })

  it('mounts BackToTopButton globally and obeys editorial anti-AI-slop rules', () => {
    const layoutSource = readFileSync(resolve(process.cwd(), 'app/layouts/default.vue'), 'utf8')
    expect(layoutSource).toContain('<BackToTopButton />')

    const buttonSource = readFileSync(resolve(process.cwd(), 'app/components/BackToTopButton.vue'), 'utf8')
    expect(buttonSource).not.toMatch(/shadow-(sm|md|lg|xl|2xl)/)
    expect(buttonSource).not.toMatch(/rounded-(xl|2xl|3xl|full)/)
    expect(buttonSource).not.toContain('backdrop-blur')
    expect(buttonSource).not.toContain('-translate-y-')
    expect(buttonSource).toContain('aria-label="Back to top"')
    expect(buttonSource).toContain('z-30')
  })
})
