---
trigger: model_decision
description: Apply whenever creating, editing, or reviewing 3D map scenes, DioramaStage.vue, MapLibre GL runtime, museum-style.ts, 3D hotspots, or facade poster assets.
---

# 3D Map & Diorama Performance Rules

1. **Strict Dynamic Loading (Zero Entry-Chunk Cost)**:
   - Never top-level import `maplibre-gl`, `maplibre-gl/dist/maplibre-gl.css`, or `~/utils/map/runtime` in pages, layouts, or eager components.
   - Always load MapLibre GL lazily via `await import('~/utils/map/runtime')` only when the 3D stage actually hydrates.
   - Strip `prefetch` and `preload` from `maplibre-gl` / `map/runtime` chunks in `nuxt.config.ts` -> `hooks['build:manifest']`, and verify via `pnpm audit:seo` that initial entry chunks contain zero 3D engine leaks.

2. **Facade Poster & Hydration Policy**:
   - Every 3D viewport renders a static `aspect-[16/9]` poster image (`public/posters/<name>.webp` or `.avif`, `< 150 KB`) with `fetchpriority="high"` by default.
   - **Desktop**: Hydrate 3D map only after entering viewport (`IntersectionObserver`) AND browser idle (`requestIdleCallback` with fallback).
   - **Mobile**: Hydrate 3D map ONLY after explicit user tap on the `Explore in 3D` button.
   - Render accessible static hotspot text below or alongside the stage in SSR HTML so crawlers and non-WebGL visitors receive all cultural/practical tips.

3. **Museum Aesthetic & Cartographic Hygiene**:
   - Maintain the Museum Exhibition light palette (`#F7F5F0` canvas, `#C7DCE3` water, `#DFE8DA` parks, `#2D5B6B` teal rail/river routes, `#B83B2A` cinnabar markers & axes; no dark neon).
   - Normalize vector map labels to English-first (`name:en` → `name:latin` → `name`) for international travelers.

4. **Mandatory WebGL Context Disposal**:
   - On `onBeforeUnmount`, disconnect `ResizeObserver`/`IntersectionObserver`, cancel pending idle callbacks, remove all `maplibregl.Marker` instances, and call `map.remove()` to release the WebGL context cleanly.
