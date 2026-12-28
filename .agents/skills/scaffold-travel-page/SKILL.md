---
name: scaffold-travel-page
description: Scaffold a new landmark, itinerary, stay, or guide page with static SEO metadata, JSON-LD schema, editorial figure plate, FAQ section, and affiliate placements.
---

# Travel Page Scaffolding Checklist

1. Read `AGENTS.md`, `.agents/rules/editorial-aesthetic.md`, `.agents/rules/nuxt-seo.md`, `app/data/affiliates.ts`, and `app/composables/usePageSeo.ts` before writing files.
2. Add the structured content entry to the corresponding JSON file in `app/data/` (`landmarks.json`, `itineraries.json`, `guides.json`, `stays.json`, and `plates.json` if adding a new editorial figure plate).
3. Generate the Nuxt page under `app/pages/` with:
   - `usePageSeo` defining unique `<title>`, `<meta name="description">` (120–160 chars), trailing-slash canonical link, and appropriate JSON-LD (`Article`, `TouristTrip`, `TouristAttraction`, `FAQPage`, `BreadcrumbList`, etc.).
   - Archival `<figure>` visual plate (strict aspect ratio, `width`/`height`, `FIG. XX — ...` caption) with full static prose rendered in SSR HTML.
   - Native HTML `<table>` elements with `tabular-nums` for schedules, transport comparisons, or stay breakdowns.
   - Contextual `AffiliateCard` slots mapped to unique `sid` placement IDs defined in `app/data/affiliates.ts`.
   - Minimum 4 FAQ items in native `<details>` / `<summary>` elements (fully crawlable in raw HTML).
   - Visible official verification disclaimer on visa, transit, or ticketing pages.
4. Register the new route (with trailing slash) in `nuxt.config.ts` -> `nitro.prerender.routes`.
5. Run `pnpm typecheck`, `pnpm test`, `pnpm generate`, and `pnpm audit:seo` to confirm zero errors and valid static HTML output.
