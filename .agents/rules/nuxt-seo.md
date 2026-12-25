---
trigger: always_on
---

# Nuxt 4 Static SEO & Prerender Rules

1. **Static Prerender Registration**:
   - Every route added under `app/pages/` MUST be explicitly listed in `nuxt.config.ts` -> `nitro.prerender.routes` with a trailing slash (except `/`).
   - Run `pnpm generate` after adding or modifying pages to confirm static HTML output under `.output/public/`.

2. **SSR-Complete Initial HTML**:
   - All editorial copy, H1/H2 headings, practical comparison tables, 3D hotspot fallback descriptions, and FAQ `<details>` elements MUST be rendered in the initial prerendered HTML.
   - Never wrap textual content, tables, or FAQ blocks inside `<ClientOnly>`. Reserve `<ClientOnly>` strictly for interactive browser-only canvases or client widgets that have an SSR fallback.

3. **Unique Metadata, Canonical & JSON-LD**:
   - Every page MUST call `usePageSeo(...)` with a unique `title`, unique `description` (120–160 characters), exact trailing-slash `path`, and valid JSON-LD structured data (`TouristTrip`, `TouristAttraction`, `FAQPage`, `AboutPage`, `ContactPage`, or `WebPage`).
   - All internal links must use consistent trailing slashes matching canonical URLs (e.g., `/about/`, `/tools/240-hour-visa-free-checker/`).

4. **Affiliate & Compliance Hygiene**:
   - Never hardcode partner affiliate URLs in page templates; always use `AffiliateCard.vue` backed by `app/data/affiliates.ts`.
   - Every affiliate link must keep `rel="sponsored noopener noreferrer"` and `target="_blank"`.
