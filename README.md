# ChinaWaybook

An English-language digital magazine and practical field guide to China travel, geography, architecture, high-speed rail corridors, and living culture.

## Editorial & Technical Architecture

- **Framework**: Nuxt 4 (`app/`), strict TypeScript, Tailwind CSS v4, pnpm, 100% static prerendering (`nitro.prerender`).
- **Visual System ("Archival Museum Editorial")**: Warm cotton paper palette (`#F6F3EC`, `#FDFCF9`, `#ECE7DC`), deep pine-soot ink (`#181A1B`), `1px` hairlines (`#DDD7CA`), restrained seal cinnabar (`#9E2F26`) and deep pine (`#264540`). Typography pairs `Newsreader` (display serifs at regular `400`), `Source Sans 3` (body & tabular tables), and `IBM Plex Mono` (archival metadata & coordinates).
- **Zero-WebGL Interactive Philosophy**: No Three.js, MapLibre GL, or `.glb` bundles. All interactive exhibits are built with lightweight inline architectural SVG, deterministic TypeScript interpolation engines, optional subtle Web Audio synthesis, and 600+ words of static SSR editorial context.
- **Ad-Ready Editorial Layout**: Core dispatches use `EditorialArticleShell` (`minmax(0, 720px)` reading measure + `300px` sticky Table of Contents and zero-CLS `EditorialAdSlot` display-ad rail).

## Published Route Inventory (43 Static HTML Routes + RSS, Sitemap & 404)

- **Homepage & 5 Editorial Channels**: `/`, `/itineraries/`, `/cities/`, `/culture/`, `/exhibits/`, `/guides/` (with built-in `Cmd+K` client-side search index, 7-hub China rail atlas & rotating Daily City Dispatch)
- **Regional Rail Atlas & Daily City Dispatch (1)**:
  - `/cities/underrated-china-cities/` — 20 vetted lesser-known Chinese cities with daily rotation, 240h transit badges, bullet-train times, and offline Chinese station cards
- **High-Speed Rail Itineraries (3)**:
  - `/itineraries/10-day-classic-china/`
  - `/itineraries/7-day-beijing-xian-shanghai/`
  - `/itineraries/14-day-grand-china/`
- **Interactive SVG Exhibits & Compliance Tools (7)**:
  - `/exhibits/forbidden-city-axis/` — 1,450 m south-to-north architectural plan & elevation scrubber
  - `/exhibits/china-rail-corridor/` — 2,120 km Beijing-to-Hong Kong elevation & rail-vs-flight cross-section
  - `/exhibits/terracotta-vaults/` — Pits 1–3 & Lishan Garden formation cutaway and 08:30 anti-crowd loop
  - `/exhibits/china-climate-calendar/` — 12-month × 5-city temperature, rainfall, and holiday crowd matrix
  - `/exhibits/china-trip-budget-estimator/` — CNY/USD daily trip budget & high-speed rail class estimator
  - `/exhibits/chinese-courtyard-anatomy/` — Beijing Siheyuan courtyard plan & nail-free Dou-Gong timber section
  - `/tools/240-hour-visa-free-checker/` — 57 countries, 65 open ports, exact next-day 00:00 CST deadline engine
- **Architectural & Landscape Dossiers (8, each with Full-Screen Bilingual Chinese Driver Cards)**:
  - `/landmarks/forbidden-city/`, `/landmarks/great-wall-mutianyu/`, `/landmarks/terracotta-army/`, `/landmarks/zhangjiajie/`, `/landmarks/li-river/`, `/landmarks/chengdu-panda-base/`, `/landmarks/suzhou-classical-gardens/`, `/culture/shaolin-wudang-kung-fu-guide/` (Shaolin Temple, Wudang Mountain, Mount Emei & Foshan)
- **City Neighborhood Stay Guides (6, each with Bilingual Station Cards)**:
  - `/stays/beijing-where-to-stay/`, `/stays/xian-where-to-stay/`, `/stays/zhangjiajie-where-to-stay/`, `/stays/guilin-yangshuo-where-to-stay/`, `/stays/shanghai-where-to-stay/`, `/stays/chengdu-where-to-stay/`
- **Evergreen Field Guides (6)**:
  - `/guides/china-high-speed-rail/`, `/guides/china-esim-comparison/`, `/guides/alipay-wechat-pay-setup/`, `/guides/best-time-to-visit-china/`, `/guides/china-travel-apps-checklist/`, `/guides/china-food-dietary-qr-ordering/`
- **Publication & Compliance Pages (6)**:
  - `/about/`, `/contact/`, `/privacy-policy/`, `/terms/`, `/editorial-policy/`, `/affiliate-disclosure/`
- **Syndication, Monetization & Discovery**: `/rss.xml`, `/sitemap.xml`, `/robots.txt`, `/ads.txt`, `/manifest.webmanifest`, `/404.html`

## Development & Verification Scripts

```bash
pnpm install          # Install dependencies & run nuxt prepare
pnpm dev              # Local development server
pnpm typecheck        # Strict TypeScript checking via nuxt typecheck
pnpm test             # Vitest unit test suite (engines, SEO helpers, content invariants)
pnpm generate         # Build full static output into .output/public/
pnpm audit:seo        # Verify canonical URLs, JSON-LD, internal links, RSS, plates & zero WebGL leaks
pnpm preview:static   # Serve .output/public/ locally at http://127.0.0.1:4173/
```

## Environment Variables

See [.env.example](.env.example):

- `NUXT_PUBLIC_SITE_URL` — Canonical site origin (default: `https://chinawaybook.com`)
- `NUXT_PUBLIC_GA4_ID` — Optional Google Analytics 4 measurement ID
- `NUXT_PUBLIC_ADSENSE_CLIENT` — Optional Google AdSense publisher ID (`ca-pub-...`) enabling zero-CLS `EditorialAdSlot` units
- `NUXT_PUBLIC_TRIP_ALLIANCE_ID` — Optional verified Trip.com Alliance partner ID injected automatically into Trip.com deep links
