# Project: ChinaWaybook — Editorial China Travel & Culture Publication

## Core Direction (Strict Pivot)
- Positioning: High-end English-language digital magazine & practical field guide to China travel, geography, architecture, and living culture.
- Monetization Architecture: Pure display-ad optimized editorial layout (AdSense -> Journey by Mediavine -> Raptive). High dwell time, scannable short paragraphs, 720px prose + 300px sticky sidebar on desktop.
- Tech Stack: Nuxt 4 (`app/`), TypeScript strict, Tailwind CSS, pnpm, static prerendering (`nitro.prerender`).
- Interactive Philosophy: **NO Three.js, NO WebGL, NO heavy 3D `.glb` models.** All interactive features must be ultra-lightweight, museum-grade SVG / Canvas 2D / Web Audio exhibits inspired by *The New York Times* interactive features.

## Visual Benchmark & Design System ("Archival Museum Editorial")
Reference aesthetics: *Kinfolk*, *Cereal Magazine*, *Monocle*, *V&A Museum Exhibition Catalogs*.

### Color Tokens (`app/assets/css/tokens.css`)
- `--bg-canvas`: `#F6F3EC` (warm archival cotton paper — global page background)
- `--bg-surface`: `#FDFCF9` (subtle elevated paper for interactive exhibits & tables)
- `--bg-muted`: `#ECE7DC` (secondary editorial band / callout background)
- `--ink-primary`: `#181A1B` (deep pine-soot charcoal — never pure `#000000`)
- `--ink-secondary`: `#575B5A` (warm stone grey for captions, deck copy, metadata)
- `--border-hairline`: `#DDD7CA` (crisp 1px structural dividers)
- `--accent-seal`: `#9E2F26` (restrained Chinese seal cinnabar — MAX 5% viewport usage, reserved for active states, primary indicators, and editorial index accents)
- `--accent-pine`: `#264540` (deep celadon/pine for subtle semantic highlights)

### Typography System
- Display & Editorial Headings: `Newsreader` (serif, optical size, regular 400 & italic 400/500 — NEVER heavy bold 800 on serifs; let size and negative tracking create authority).
- Body, Navigation & Data Tables: `Source Sans 3` (fallback: system sans-serif; body 17px–18px, line-height 1.75, tabular-nums enabled on tables).
- Metadata, Coordinates & Index Labels: `IBM Plex Mono` (`11px–12px`, uppercase, `tracking-[0.14em]`, e.g., `CHAPTER 01 · BEIJING 39.9°N`).

### Anti-AI-Slop Red Lines (STRICTLY FORBIDDEN)
1. **NO drop shadows** (`shadow-md`, `shadow-lg`, `shadow-xl`) on content cards or containers. Define hierarchy using `1px solid var(--border-hairline)` hairlines, whitespace, and tonal paper contrast.
2. **NO SaaS border-radius** (`rounded-xl`, `rounded-2xl`, `rounded-3xl`). Use sharp corners (`rounded-none`) or crisp `rounded-[2px]` for photos/cards. `rounded-full` is allowed ONLY for tiny status dots or tactile scrubber thumbs.
3. **NO gradients, NO glassmorphism (`backdrop-blur`), NO dark-mode neon.**
4. **NO emojis anywhere** in headings, navigation, buttons, callouts, or tags. Use typographic markers (`01`, `·`, `—`, `→`) or ultra-thin `1.25px` stroke custom SVG icons.
5. **NO cheesy AI travel copy** (ban words like "tapestry", "delve", "breathtaking", "hidden gem", "unforgettable journey", "vibrant blend"). Write crisp, grounded, insider English prose.
6. **NO bouncy hover animations** (`hover:-translate-y-2`). Allowed motion: subtle `scale-[1.03]` image zoom inside `overflow-hidden` over `700ms ease-out`, crisp 1px underline reveals, and calm opacity transitions.

## SEO & Core Web Vitals Invariants
1. Every page must be statically prerendered via `nitro.prerender.routes`.
2. Full prose, tables, FAQ (`<details>`), and JSON-LD (`Article`, `FAQPage`) must render in raw SSR/SSG HTML (never wrap editorial text in `<ClientOnly>`).
3. Every interactive exhibit page must include 400+ words of static editorial context below the interactive stage.
