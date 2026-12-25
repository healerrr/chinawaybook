<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { resolveDioramaAssetUrl } from '~/utils/diorama/assets'
import { detectHydrationEnvironment, shouldAutoHydrateDiorama } from '~/utils/diorama/hydration'
import type {
  DioramaCameraKeyframe,
  DioramaCameraPose,
  DioramaController,
  DioramaHotspot,
  ProjectedHotspot,
} from '~/utils/diorama/types'

const props = withDefaults(
  defineProps<{
    title: string
    caption?: string
    posterSrc: string
    posterAlt: string
    fetchPriority?: 'high' | 'auto'
    modelUrl?: string
    basisPath?: string
    initialCamera?: DioramaCameraPose
    hotspots: DioramaHotspot[]
    cameraKeyframes?: DioramaCameraKeyframe[]
  }>(),
  {
    caption: 'Interactive architectural relief model · Drag to orbit, scroll to zoom',
    fetchPriority: 'high',
    basisPath: '/basis/',
    cameraKeyframes: () => [],
  },
)

type StageState = 'poster' | 'loading' | 'active' | 'error'

const runtimeConfig = useRuntimeConfig()
const resolvedModelUrl = computed(() =>
  props.modelUrl ? resolveDioramaAssetUrl(props.modelUrl, runtimeConfig.public.assetsBaseUrl) : undefined,
)
const resolvedBasisPath = computed(() =>
  resolveDioramaAssetUrl(props.basisPath, runtimeConfig.public.assetsBaseUrl),
)

const stageEl = ref<HTMLElement | null>(null)
const canvasHostEl = ref<HTMLElement | null>(null)
const stageState = ref<StageState>('poster')
const errorMessage = ref<string>('')
const isClickOnlyDevice = ref<boolean>(false)
const activeHotspotId = ref<string | null>(null)
const activeKeyframeId = ref<string | null>(null)
const projectedPins = ref<Record<string, ProjectedHotspot>>({})

let controller: DioramaController | null = null
let intersectionObserver: IntersectionObserver | null = null
let idleHandle: number | null = null
let idleFallbackTimer: ReturnType<typeof setTimeout> | null = null
let isUnmounted = false

const activeHotspot = computed<DioramaHotspot | null>(() => {
  if (!activeHotspotId.value) return null
  return props.hotspots.find(item => item.id === activeHotspotId.value) ?? null
})

const statusLabel = computed(() => {
  switch (stageState.value) {
    case 'active':
      return 'Interactive 3D'
    case 'loading':
      return 'Loading 3D…'
    case 'error':
      return 'Static Poster'
    default:
      return 'Static Preview'
  }
})

function cancelScheduledHydration(): void {
  if (intersectionObserver) {
    intersectionObserver.disconnect()
    intersectionObserver = null
  }
  if (idleHandle !== null && typeof window !== 'undefined' && 'cancelIdleCallback' in window) {
    window.cancelIdleCallback(idleHandle)
    idleHandle = null
  }
  if (idleFallbackTimer !== null) {
    clearTimeout(idleFallbackTimer)
    idleFallbackTimer = null
  }
}

function teardownEngine(): void {
  if (controller) {
    controller.dispose()
    controller = null
  }
  projectedPins.value = {}
}

async function activate3D(initialFocusId?: string, initialPose?: DioramaCameraPose): Promise<void> {
  if (isUnmounted || stageState.value === 'loading' || stageState.value === 'active') {
    if (controller) {
      if (initialPose) {
        controller.flyToPose(initialPose)
      } else if (initialFocusId) {
        selectHotspot(initialFocusId)
      }
    }
    return
  }

  cancelScheduledHydration()

  if (!canvasHostEl.value) {
    return
  }

  stageState.value = 'loading'
  errorMessage.value = ''

  try {
    // Strictly dynamic import so Three.js is never bundled in the initial entry chunk
    const { mountDioramaEngine } = await import('~/utils/diorama/runtime')

    if (isUnmounted || !canvasHostEl.value) {
      return
    }

    const mounted = await mountDioramaEngine({
      container: canvasHostEl.value,
      hotspots: props.hotspots,
      modelUrl: resolvedModelUrl.value,
      basisPath: resolvedBasisPath.value,
      initialCamera: props.initialCamera,
      onProject: (projected) => {
        const nextMap: Record<string, ProjectedHotspot> = {}
        for (const item of projected) {
          nextMap[item.id] = item
        }
        projectedPins.value = nextMap
      },
      onReady: () => {
        if (!isUnmounted) {
          stageState.value = 'active'
        }
      },
      onError: (msg) => {
        if (!isUnmounted) {
          errorMessage.value = msg
          stageState.value = 'error'
          teardownEngine()
        }
      },
    })

    if (isUnmounted) {
      mounted.dispose()
      return
    }

    controller = mounted
    if (stageState.value === 'loading') {
      stageState.value = 'active'
    }

    if (initialPose) {
      controller.flyToPose(initialPose)
      if (initialFocusId) {
        activeHotspotId.value = initialFocusId
      }
    } else if (initialFocusId) {
      selectHotspot(initialFocusId)
    }
  } catch (err) {
    if (!isUnmounted) {
      errorMessage.value = err instanceof Error
        ? err.message
        : 'Unable to start 3D view on this device; showing static exhibition poster.'
      stageState.value = 'error'
      teardownEngine()
    }
  }
}

function returnToPoster(): void {
  cancelScheduledHydration()
  teardownEngine()
  activeHotspotId.value = null
  activeKeyframeId.value = null
  stageState.value = 'poster'
}

function resetCamera(): void {
  activeHotspotId.value = null
  activeKeyframeId.value = null
  controller?.resetView()
}

function selectHotspot(hotspotId: string): void {
  activeHotspotId.value = hotspotId
  controller?.focusHotspot(hotspotId)
}

function flyToKeyframe(keyframe: DioramaCameraKeyframe): void {
  activeKeyframeId.value = keyframe.id
  activeHotspotId.value = keyframe.hotspotId ?? null

  if (stageState.value === 'active' && controller) {
    controller.flyToPose(keyframe.camera)
  } else {
    void activate3D(keyframe.hotspotId, keyframe.camera)
  }
}

function flyToPose(pose: DioramaCameraPose, hotspotId?: string): void {
  activeHotspotId.value = hotspotId ?? null
  if (stageState.value === 'active' && controller) {
    controller.flyToPose(pose)
  } else {
    void activate3D(hotspotId, pose)
  }
}

defineExpose({
  activate3D,
  flyToPose,
  flyToKeyframe,
  resetCamera,
})

function handleDirectoryCardClick(hotspotId: string): void {
  if (stageState.value === 'active') {
    selectHotspot(hotspotId)
    stageEl.value?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  } else {
    activeHotspotId.value = hotspotId
  }
}

function handleKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape' && activeHotspotId.value) {
    activeHotspotId.value = null
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)

  const env = detectHydrationEnvironment()
  const allowAutoHydrate = shouldAutoHydrateDiorama(env)
  isClickOnlyDevice.value = !allowAutoHydrate

  if (!allowAutoHydrate || !stageEl.value) {
    return
  }

  const scheduleIdleHydration = () => {
    if (isUnmounted || stageState.value !== 'poster') return
    if ('requestIdleCallback' in window) {
      idleHandle = window.requestIdleCallback(
        () => {
          idleHandle = null
          void activate3D()
        },
        { timeout: 1500 },
      )
    } else {
      idleFallbackTimer = setTimeout(() => {
        idleFallbackTimer = null
        void activate3D()
      }, 450)
    }
  }

  if (typeof IntersectionObserver !== 'undefined') {
    intersectionObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some(entry => entry.isIntersecting)) {
          intersectionObserver?.disconnect()
          intersectionObserver = null
          scheduleIdleHydration()
        }
      },
      { rootMargin: '120px', threshold: 0.15 },
    )
    intersectionObserver.observe(stageEl.value)
  } else {
    scheduleIdleHydration()
  }
})

onBeforeUnmount(() => {
  isUnmounted = true
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', handleKeydown)
  }
  cancelScheduledHydration()
  teardownEngine()
})
</script>

<template>
  <section class="space-y-6" :aria-label="title">
    <div class="exhibition-card overflow-hidden">
      <!-- Exhibition Plinth Header -->
      <div class="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface px-4 py-3 sm:px-6">
        <div class="space-y-0.5">
          <h2 class="text-base font-bold text-ink sm:text-lg">
            {{ title }}
          </h2>
          <p class="text-xs text-muted">
            {{ caption }}
          </p>
        </div>

        <div class="flex items-center gap-2">
          <span
            class="inline-flex items-center gap-1.5 rounded-full border border-border bg-canvas px-2.5 py-1 text-xs font-semibold text-ink"
          >
            <span
              class="h-2 w-2 rounded-full"
              :class="stageState === 'active' ? 'bg-teal' : 'bg-cinnabar'"
              aria-hidden="true"
            />
            {{ statusLabel }}
          </span>

          <template v-if="stageState === 'active'">
            <button
              type="button"
              class="rounded-md border border-border-strong bg-surface px-2.5 py-1 text-xs font-semibold text-ink transition-colors hover:bg-surface-subtle"
              @click="resetCamera"
            >
              Reset View
            </button>
            <button
              type="button"
              class="rounded-md border border-border bg-canvas px-2.5 py-1 text-xs font-semibold text-muted transition-colors hover:text-ink"
              @click="returnToPoster"
            >
              Poster
            </button>
          </template>
        </div>
      </div>

      <!-- 16:9 Facade & Interactive 3D Viewport -->
      <div
        ref="stageEl"
        class="relative aspect-[16/9] w-full overflow-hidden bg-surface-subtle select-none"
      >
        <!-- LCP Facade Poster (always rendered in initial SSR HTML) -->
        <img
          :src="posterSrc"
          :alt="posterAlt"
          :fetchpriority="fetchPriority"
          width="1280"
          height="720"
          decoding="async"
          class="h-full w-full object-cover transition-opacity duration-500"
          :class="stageState === 'active' ? 'pointer-events-none opacity-0' : 'opacity-100'"
        >

        <!-- Lazy WebGL Canvas Mount Target -->
        <div
          ref="canvasHostEl"
          class="absolute inset-0 transition-opacity duration-500"
          :class="stageState === 'active' ? 'opacity-100' : 'pointer-events-none opacity-0'"
        />

        <!-- Facade Action Overlay (Explore in 3D) -->
        <div
          v-if="stageState !== 'active'"
          class="pointer-events-none absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 bg-gradient-to-t from-ink/55 via-ink/20 to-transparent p-4 sm:p-6"
        >
          <div class="pointer-events-auto flex flex-wrap items-center gap-3">
            <button
              type="button"
              :disabled="stageState === 'loading'"
              class="inline-flex items-center gap-2 rounded-md bg-cinnabar px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-cinnabar-hover disabled:cursor-wait disabled:opacity-80"
              @click="activate3D()"
            >
              <span aria-hidden="true">{{ stageState === 'loading' ? '◌' : '◈' }}</span>
              <span>{{ stageState === 'loading' ? 'Loading 3D Diorama…' : 'Explore in 3D' }}</span>
            </button>

            <p v-if="isClickOnlyDevice && stageState === 'poster'" class="rounded bg-surface/90 px-2.5 py-1 text-xs font-semibold text-ink">
              Tap to load interactive 3D
            </p>
          </div>

          <p
            v-if="stageState === 'error' && errorMessage"
            role="status"
            class="pointer-events-auto max-w-md rounded-md border border-border bg-surface/95 px-3 py-1.5 text-xs font-medium text-ink shadow-xs"
          >
            {{ errorMessage }}
          </p>
        </div>

        <!-- Projected DOM Hotspots Layer (Active 3D Only) -->
        <div
          v-if="stageState === 'active'"
          class="pointer-events-none absolute inset-0 overflow-hidden"
          aria-label="3D Landmark Hotspots"
        >
          <template v-for="hotspot in hotspots" :key="hotspot.id">
            <button
              v-if="projectedPins[hotspot.id]?.visible"
              type="button"
              class="pointer-events-auto absolute top-0 left-0 flex items-center gap-1.5 rounded-full border-2 border-white px-2 py-1 text-xs font-bold shadow-md transition-colors"
              :class="
                activeHotspotId === hotspot.id
                  ? 'z-20 bg-teal text-white'
                  : 'z-10 bg-cinnabar text-white hover:bg-cinnabar-hover'
              "
              :style="{
                transform: `translate3d(${projectedPins[hotspot.id]!.x}px, ${projectedPins[hotspot.id]!.y}px, 0) translate(-50%, -50%)`,
              }"
              :aria-pressed="activeHotspotId === hotspot.id"
              :aria-label="`Inspect hotspot ${hotspot.index}: ${hotspot.label}`"
              @click="selectHotspot(hotspot.id)"
            >
              <span class="flex h-4 w-4 items-center justify-center rounded-full bg-white/20 text-[11px]">
                {{ hotspot.index }}
              </span>
              <span class="hidden pr-1 whitespace-nowrap sm:inline">
                {{ hotspot.label }}
              </span>
            </button>
          </template>

          <!-- Clamped Museum Hotspot Placard (never overflows mobile screens) -->
          <div
            v-if="activeHotspot"
            role="region"
            :aria-label="`${activeHotspot.label} details`"
            class="pointer-events-auto absolute inset-x-3 bottom-3 z-30 max-w-sm rounded-lg border border-border bg-surface/95 p-4 shadow-lg backdrop-blur-xs sm:right-auto sm:bottom-4 sm:left-4"
          >
            <div class="flex items-start justify-between gap-3">
              <div>
                <p class="text-[11px] font-bold tracking-wider text-teal uppercase">
                  {{ activeHotspot.badge }} · {{ activeHotspot.region }}
                </p>
                <h3 class="mt-0.5 text-sm font-bold text-ink sm:text-base">
                  {{ activeHotspot.label }}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close hotspot details"
                class="rounded px-2 py-0.5 text-xs font-bold text-muted transition-colors hover:bg-surface-subtle hover:text-ink"
                @click="activeHotspotId = null"
              >
                ✕
              </button>
            </div>
            <p class="mt-2 text-xs leading-relaxed text-ink sm:text-sm">
              {{ activeHotspot.summary }}
            </p>
            <p class="mt-2 border-t border-border pt-2 text-xs text-muted">
              <strong class="font-semibold text-cinnabar">Field Tip:</strong>
              {{ activeHotspot.practicalTip }}
            </p>
          </div>
        </div>
      </div>
      <!-- Optional 3D Camera Fly-Through Keyframe Bar (SSR crawlable chapter controls) -->
      <div
        v-if="cameraKeyframes.length > 0"
        class="border-t border-border bg-surface px-4 py-3 sm:px-6"
        aria-label="3D Route Camera Chapters"
      >
        <div class="flex flex-wrap items-center gap-2">
          <span class="mr-1 text-xs font-bold tracking-wider text-teal uppercase">
            3D Fly-Through:
          </span>
          <button
            v-for="frame in cameraKeyframes"
            :key="frame.id"
            type="button"
            class="inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors"
            :class="
              activeKeyframeId === frame.id
                ? 'border-cinnabar bg-cinnabar text-white'
                : 'border-border-strong bg-canvas text-ink hover:border-teal hover:bg-teal-soft hover:text-teal'
            "
            :aria-pressed="activeKeyframeId === frame.id"
            @click="flyToKeyframe(frame)"
          >
            <span v-if="frame.dayRange" class="opacity-85">{{ frame.dayRange }} ·</span>
            <span>{{ frame.label }}</span>
          </button>
          <button
            v-if="activeKeyframeId"
            type="button"
            class="ml-auto rounded-md border border-border bg-surface px-2.5 py-1.5 text-xs font-semibold text-muted transition-colors hover:text-ink"
            @click="resetCamera"
          >
            Full Route View
          </button>
        </div>
      </div>
    </div>

    <!-- SSR-Complete Hotspot Directory (Always visible in raw HTML for SEO & non-WebGL visitors) -->
    <div class="space-y-3">
      <div class="flex items-baseline justify-between gap-4">
        <h3 class="text-sm font-bold tracking-wider text-teal uppercase">
          Diorama Key &amp; Landmark Notes
        </h3>
        <p class="text-xs text-muted">
          Select any marker to inspect details
        </p>
      </div>

      <ol
        class="grid gap-4"
        :class="hotspots.length === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3'"
      >
        <li
          v-for="hotspot in hotspots"
          :key="hotspot.id"
          class="exhibition-card flex flex-col justify-between p-5 transition-colors"
          :class="activeHotspotId === hotspot.id ? 'border-teal ring-1 ring-teal' : ''"
        >
          <div class="space-y-2">
            <div class="flex items-center justify-between gap-2">
              <span class="inline-flex h-6 w-6 items-center justify-center rounded-full bg-cinnabar text-xs font-bold text-white">
                {{ hotspot.index }}
              </span>
              <span class="text-xs font-semibold tracking-wide text-teal uppercase">
                {{ hotspot.region }}
              </span>
            </div>

            <h4 class="text-base font-bold text-ink">
              {{ hotspot.label }}
            </h4>

            <p class="text-sm leading-relaxed text-muted">
              {{ hotspot.summary }}
            </p>
          </div>

          <div class="mt-4 space-y-3 border-t border-border pt-3">
            <p class="text-xs leading-relaxed text-ink">
              <strong class="font-semibold text-cinnabar">Practical Tip:</strong>
              {{ hotspot.practicalTip }}
            </p>

            <button
              type="button"
              class="text-xs font-semibold text-teal underline decoration-border-strong underline-offset-4 transition-colors hover:text-ink"
              @click="stageState === 'active' ? handleDirectoryCardClick(hotspot.id) : activate3D(hotspot.id)"
            >
              {{ stageState === 'active' ? 'Focus in 3D →' : 'Open in 3D →' }}
            </button>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>
