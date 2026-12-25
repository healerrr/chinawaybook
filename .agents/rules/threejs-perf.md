---
trigger: model_decision
description: Apply whenever creating, editing, or reviewing Three.js scenes, DioramaStage.vue, WebGL loaders, 3D hotspots, or .glb/.ktx2 assets.
---

# Three.js & 3D Diorama Performance Rules

1. **Strict Dynamic Loading (Zero Entry-Chunk Cost)**:
   - Never top-level import `three` or Three.js loaders/controls in pages, layouts, or eager components.
   - Always load `three` and decoders (`GLTFLoader`, `MeshoptDecoder`, `KTX2Loader`, `OrbitControls`) lazily via `await import(...)` only when the 3D scene actually hydrates.
   - Verify after `pnpm build` that the initial entry JS chunk does not bundle `three`.

2. **Facade Poster & Hydration Policy**:
   - Every 3D viewport renders a static `aspect-[16/9]` poster image (`public/posters/<name>.webp` or `.avif`, `< 150 KB`) with `fetchpriority="high"` by default.
   - **Desktop**: Hydrate 3D only after entering viewport (`IntersectionObserver`) AND browser idle (`requestIdleCallback` with fallback).
   - **Mobile**: Hydrate 3D ONLY after explicit user tap on the `Explore in 3D` button.
   - Render accessible static hotspot text below or alongside the stage in SSR HTML so crawlers and non-WebGL visitors receive all cultural/practical tips.

3. **Asset Budgets & Visual Fidelity**:
   - Compressed `.glb` files must stay under `2.5 MB` (Meshopt geometry + KTX2/WebP textures <= `1024px`).
   - Do not install heavy physics engines or post-processing suites unless explicitly required.
   - Maintain the Museum Diorama aesthetic (bright matte lighting, `#F7F5F0` canvas harmony, cinnabar `#B83B2A` and teal `#2D5B6B` accents; no dark neon).

4. **Mandatory GPU Resource Disposal**:
   - On `onBeforeUnmount`, cancel `requestAnimationFrame`, detach resize/pointer listeners, traverse the scene graph to dispose every `BufferGeometry`, `Material`, and `Texture`, dispose `OrbitControls`, `KTX2Loader`, and call `renderer.dispose()` + remove canvas DOM node.
