---
name: scaffold-travel-page
description: Scaffold a new landmark, itinerary, stay, or guide page with static SEO metadata, JSON-LD schema, DioramaStage facade props, FAQ section, and affiliate placements. Use when creating any of the 12 core MVP pages.
---

# Travel Page Scaffolding Checklist

1. Read `AGENTS.md`, `app/data/affiliates.ts`, and `app/composables/usePageSeo.ts` before writing files.
2. Add the structured content entry to the corresponding JSON file in `app/data/` (`landmarks.json`, `itineraries.json`, etc.).
3. Generate the Nuxt page under `app/pages/` with:
   - `usePageSeo` defining unique `<title>`, `<meta name="description">`, trailing-slash canonical link, and appropriate JSON-LD (`TouristTrip`, `TouristAttraction`, `FAQPage`, etc.).
   - Top hero `DioramaStage` (if a 3D page) with static hotspot fallback content rendered in SSR HTML below.
   - Native HTML `<table>` elements for practical schedules, transport comparisons, or stay breakdowns.
   - Contextual `AffiliateCard` slots mapped to unique `sid` placement IDs defined in `app/data/affiliates.ts`.
   - Minimum 4 FAQ items in native `<details>` / `<summary>` elements (fully crawlable in raw HTML).
   - Visible official verification disclaimer on visa, transit, or ticketing pages.
4. Register the new route (with trailing slash) in `nuxt.config.ts` -> `nitro.prerender.routes`.
5. Run `pnpm typecheck` and `pnpm generate` to confirm zero TypeScript errors and valid static HTML output.
