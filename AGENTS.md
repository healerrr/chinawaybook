# Project: China 3D Travel Guide (English-Only Overseas SEO Site)

## Tech Stack & Commands
- Framework: Nuxt 4 (`app/` directory), TypeScript strict, Tailwind CSS v4, pnpm.
- 3D Map Engine: MapLibre GL (`maplibre-gl` with OpenFreeMap vector/3D buildings + AWS Terrarium 3D DEM terrain; strictly dynamic import, never bundled in initial entry chunk).
- Testing: Vitest (`pnpm test`), Typecheck: `pnpm typecheck`, Build & Prerender: `pnpm generate`.

## Visual & Typography System
- Aesthetic: Museum diorama exhibition (light theme, NO dark neon).
- Palette: Canvas `#F7F5F0`, Surface `#FFFFFF`, Ink `#1C2329`, Muted `#5A6570`, Accent Cinnabar `#B83B2A`, Teal Line `#2D5B6B`.
- Typography: `Source Sans 3` with system sans-serif fallback; body weight 400, emphasis 600/700.

## SEO & Core Web Vitals Invariants
1. Every page in `app/pages/` must be statically prerendered via `nitro.prerender.routes` in `nuxt.config.ts`.
2. Initial HTML source must contain full H1, itinerary/guide tables, hotspot text, FAQ (`<details>`), and JSON-LD (`TouristTrip`, `TouristAttraction`, `FAQPage`, or page-specific schema). Never render text-only content inside `<ClientOnly>`.
3. All pages must define unique `<title>`, `<meta name="description">`, and canonical URL (consistent trailing slash) via `usePageSeo`.
4. Every 3D viewport uses a Facade poster image (`aspect-[16/9]`, `fetchpriority="high"`). Desktop hydrates on idle/intersection; mobile hydrates ONLY on user click ("Explore in 3D").
5. Every MapLibre GL 3D instance MUST remove markers, disconnect observers, and call `map.remove()` in `onBeforeUnmount`.

## Monetization & Compliance Invariants
- Never hardcode affiliate URLs in Vue templates. Import from `app/data/affiliates.ts`.
- Every affiliate link MUST include `rel="sponsored noopener noreferrer"` and `target="_blank"`, and trigger `trackAffiliateClick(partner, pageSlug, placement)`.
- Visa calculator and transport guides MUST render a visible official verification disclaimer.
