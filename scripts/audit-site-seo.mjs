import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'

const rootDir = process.cwd()
const outDir = path.resolve(rootDir, '.output', 'public')
const siteUrl = (process.env.NUXT_PUBLIC_SITE_URL || 'https://chinawaybook.com').replace(/\/+$/, '')

const CORE_ROUTES_WITH_HERO_PLATE = new Set([
  '/',
  '/itineraries/10-day-classic-china/',
  '/itineraries/7-day-beijing-xian-shanghai/',
  '/itineraries/14-day-grand-china/',
  '/landmarks/forbidden-city/',
  '/landmarks/terracotta-army/',
  '/landmarks/zhangjiajie/',
  '/landmarks/li-river/',
  '/landmarks/chengdu-panda-base/',
  '/landmarks/suzhou-classical-gardens/',
  '/landmarks/great-wall-mutianyu/',
])

const CORE_ROUTES_WITH_EXHIBIT = new Set([
  '/exhibits/forbidden-city-axis/',
  '/exhibits/china-rail-corridor/',
  '/exhibits/terracotta-vaults/',
  '/exhibits/china-climate-calendar/',
  '/exhibits/china-trip-budget-estimator/',
  '/exhibits/chinese-courtyard-anatomy/',
])

const CITY_DOSSIER_ROUTES = [
  '/cities/datong/',
  '/cities/pingyao/',
  '/cities/harbin/',
  '/cities/qingdao/',
  '/cities/jingdezhen/',
  '/cities/shaoxing/',
  '/cities/hangzhou/',
  '/cities/nanjing/',
  '/cities/luoyang/',
  '/cities/huangshan/',
  '/cities/fenghuang/',
  '/cities/zhenyuan/',
  '/cities/chongqing/',
  '/cities/leshan/',
  '/cities/dali/',
  '/cities/lijiang/',
  '/cities/quanzhou/',
  '/cities/xiamen/',
  '/cities/chaozhou/',
  '/cities/dunhuang/',
]

const AIRPORT_GUIDE_ROUTES = [
  '/airports/beijing-capital/',
  '/airports/beijing-daxing/',
  '/airports/shanghai-pudong/',
  '/airports/shanghai-hongqiao/',
  '/airports/hangzhou-xiaoshan/',
  '/airports/guangzhou-baiyun/',
  '/airports/shenzhen-baoan/',
  '/airports/chengdu-tianfu/',
  '/airports/chongqing-jiangbei/',
  '/airports/xian-xianyang/',
  '/airports/kunming-changshui/',
]

const CORE_ROUTES_WITH_FAQ = new Set([
  '/',
  '/airports/',
  ...AIRPORT_GUIDE_ROUTES,
  '/cities/underrated-china-cities/',
  ...CITY_DOSSIER_ROUTES,
  '/culture/shaolin-wudang-kung-fu-guide/',
  '/exhibits/forbidden-city-axis/',
  '/exhibits/china-rail-corridor/',
  '/exhibits/terracotta-vaults/',
  '/exhibits/china-climate-calendar/',
  '/exhibits/china-trip-budget-estimator/',
  '/exhibits/chinese-courtyard-anatomy/',
  '/first-day/',
  '/tools/240-hour-visa-free-checker/',
  '/tools/chinese-phrase-cards/',
  '/itineraries/10-day-classic-china/',
  '/itineraries/7-day-beijing-xian-shanghai/',
  '/itineraries/14-day-grand-china/',
  '/landmarks/forbidden-city/',
  '/landmarks/terracotta-army/',
  '/landmarks/zhangjiajie/',
  '/landmarks/li-river/',
  '/landmarks/chengdu-panda-base/',
  '/landmarks/suzhou-classical-gardens/',
  '/landmarks/great-wall-mutianyu/',
  '/stays/beijing-where-to-stay/',
  '/stays/xian-where-to-stay/',
  '/stays/zhangjiajie-where-to-stay/',
  '/stays/guilin-yangshuo-where-to-stay/',
  '/stays/shanghai-where-to-stay/',
  '/stays/chengdu-where-to-stay/',
  '/guides/china-high-speed-rail/',
  '/guides/china-esim-comparison/',
  '/guides/alipay-wechat-pay-setup/',
  '/guides/best-time-to-visit-china/',
  '/guides/china-travel-apps-checklist/',
  '/guides/china-food-dietary-qr-ordering/',
])

const CORE_ROUTES_WITH_TABLE = new Set([
  '/',
  '/airports/',
  ...AIRPORT_GUIDE_ROUTES,
  '/itineraries/',
  '/cities/',
  '/cities/underrated-china-cities/',
  ...CITY_DOSSIER_ROUTES,
  '/culture/shaolin-wudang-kung-fu-guide/',
  '/guides/',
  '/exhibits/forbidden-city-axis/',
  '/exhibits/china-rail-corridor/',
  '/exhibits/terracotta-vaults/',
  '/exhibits/china-climate-calendar/',
  '/exhibits/china-trip-budget-estimator/',
  '/exhibits/chinese-courtyard-anatomy/',
  '/first-day/',
  '/tools/240-hour-visa-free-checker/',
  '/tools/chinese-phrase-cards/',
  '/itineraries/10-day-classic-china/',
  '/itineraries/7-day-beijing-xian-shanghai/',
  '/itineraries/14-day-grand-china/',
  '/landmarks/forbidden-city/',
  '/landmarks/terracotta-army/',
  '/landmarks/zhangjiajie/',
  '/landmarks/li-river/',
  '/landmarks/chengdu-panda-base/',
  '/landmarks/suzhou-classical-gardens/',
  '/landmarks/great-wall-mutianyu/',
  '/stays/beijing-where-to-stay/',
  '/stays/xian-where-to-stay/',
  '/stays/zhangjiajie-where-to-stay/',
  '/stays/guilin-yangshuo-where-to-stay/',
  '/stays/shanghai-where-to-stay/',
  '/stays/chengdu-where-to-stay/',
  '/guides/china-high-speed-rail/',
  '/guides/china-esim-comparison/',
  '/guides/alipay-wechat-pay-setup/',
  '/guides/best-time-to-visit-china/',
  '/guides/china-travel-apps-checklist/',
  '/guides/china-food-dietary-qr-ordering/',
])

const ROUTES_REQUIRING_DISCLAIMER = new Set([
  '/airports/',
  ...AIRPORT_GUIDE_ROUTES,
  '/cities/underrated-china-cities/',
  ...CITY_DOSSIER_ROUTES,
  '/culture/shaolin-wudang-kung-fu-guide/',
  '/exhibits/forbidden-city-axis/',
  '/exhibits/china-rail-corridor/',
  '/exhibits/terracotta-vaults/',
  '/exhibits/china-climate-calendar/',
  '/exhibits/china-trip-budget-estimator/',
  '/exhibits/chinese-courtyard-anatomy/',
  '/first-day/',
  '/tools/240-hour-visa-free-checker/',
  '/tools/chinese-phrase-cards/',
  '/itineraries/10-day-classic-china/',
  '/itineraries/7-day-beijing-xian-shanghai/',
  '/itineraries/14-day-grand-china/',
  '/landmarks/forbidden-city/',
  '/landmarks/terracotta-army/',
  '/landmarks/zhangjiajie/',
  '/landmarks/li-river/',
  '/landmarks/chengdu-panda-base/',
  '/landmarks/suzhou-classical-gardens/',
  '/landmarks/great-wall-mutianyu/',
  '/guides/china-high-speed-rail/',
  '/guides/china-esim-comparison/',
  '/guides/alipay-wechat-pay-setup/',
  '/guides/best-time-to-visit-china/',
  '/guides/china-travel-apps-checklist/',
  '/guides/china-food-dietary-qr-ordering/',
])

const EXPECTED_JSONLD_TYPES = {
  '/': ['Organization', 'WebPage', 'WebSite', 'FAQPage'],
  '/itineraries/': ['CollectionPage', 'BreadcrumbList'],
  '/cities/': ['CollectionPage', 'BreadcrumbList'],
  '/cities/underrated-china-cities/': ['CollectionPage', 'Article', 'FAQPage', 'BreadcrumbList'],
  ...Object.fromEntries(CITY_DOSSIER_ROUTES.map(route => [route, ['Article', 'WebPage', 'FAQPage', 'BreadcrumbList']])),
  '/culture/': ['CollectionPage', 'BreadcrumbList'],
  '/culture/shaolin-wudang-kung-fu-guide/': ['Article', 'WebPage', 'FAQPage', 'BreadcrumbList'],
  '/exhibits/': ['CollectionPage', 'BreadcrumbList'],
  '/exhibits/forbidden-city-axis/': ['Article', 'WebPage', 'FAQPage', 'BreadcrumbList'],
  '/exhibits/china-rail-corridor/': ['Article', 'WebPage', 'FAQPage', 'BreadcrumbList'],
  '/exhibits/terracotta-vaults/': ['Article', 'WebPage', 'FAQPage', 'BreadcrumbList'],
  '/exhibits/china-climate-calendar/': ['Article', 'WebPage', 'FAQPage', 'BreadcrumbList'],
  '/exhibits/china-trip-budget-estimator/': ['Article', 'WebPage', 'FAQPage', 'BreadcrumbList'],
  '/exhibits/chinese-courtyard-anatomy/': ['Article', 'WebPage', 'FAQPage', 'BreadcrumbList'],
  '/guides/': ['CollectionPage', 'BreadcrumbList'],
  '/first-day/': ['WebPage', 'FAQPage', 'BreadcrumbList'],
  '/airports/': ['CollectionPage', 'FAQPage', 'BreadcrumbList'],
  ...Object.fromEntries(AIRPORT_GUIDE_ROUTES.map(route => [route, ['Article', 'WebPage', 'FAQPage', 'BreadcrumbList']])),
  '/tools/240-hour-visa-free-checker/': ['WebPage', 'FAQPage', 'BreadcrumbList'],
  '/tools/chinese-phrase-cards/': ['WebPage', 'FAQPage', 'BreadcrumbList'],
  '/itineraries/10-day-classic-china/': ['TouristTrip', 'WebPage', 'FAQPage', 'BreadcrumbList'],
  '/itineraries/7-day-beijing-xian-shanghai/': ['TouristTrip', 'WebPage', 'FAQPage', 'BreadcrumbList'],
  '/itineraries/14-day-grand-china/': ['TouristTrip', 'WebPage', 'FAQPage', 'BreadcrumbList'],
  '/landmarks/forbidden-city/': ['TouristAttraction', 'WebPage', 'FAQPage', 'BreadcrumbList'],
  '/landmarks/terracotta-army/': ['TouristAttraction', 'WebPage', 'FAQPage', 'BreadcrumbList'],
  '/landmarks/zhangjiajie/': ['TouristAttraction', 'WebPage', 'FAQPage', 'BreadcrumbList'],
  '/landmarks/li-river/': ['TouristAttraction', 'WebPage', 'FAQPage', 'BreadcrumbList'],
  '/landmarks/chengdu-panda-base/': ['TouristAttraction', 'WebPage', 'FAQPage', 'BreadcrumbList'],
  '/landmarks/suzhou-classical-gardens/': ['TouristAttraction', 'WebPage', 'FAQPage', 'BreadcrumbList'],
  '/landmarks/great-wall-mutianyu/': ['TouristAttraction', 'WebPage', 'FAQPage', 'BreadcrumbList'],
  '/stays/beijing-where-to-stay/': ['WebPage', 'FAQPage', 'BreadcrumbList'],
  '/stays/xian-where-to-stay/': ['WebPage', 'FAQPage', 'BreadcrumbList'],
  '/stays/zhangjiajie-where-to-stay/': ['WebPage', 'FAQPage', 'BreadcrumbList'],
  '/stays/guilin-yangshuo-where-to-stay/': ['WebPage', 'FAQPage', 'BreadcrumbList'],
  '/stays/shanghai-where-to-stay/': ['WebPage', 'FAQPage', 'BreadcrumbList'],
  '/stays/chengdu-where-to-stay/': ['WebPage', 'FAQPage', 'BreadcrumbList'],
  '/guides/china-high-speed-rail/': ['Article', 'FAQPage', 'BreadcrumbList'],
  '/guides/china-esim-comparison/': ['Article', 'FAQPage', 'BreadcrumbList'],
  '/guides/alipay-wechat-pay-setup/': ['Article', 'FAQPage', 'BreadcrumbList'],
  '/guides/best-time-to-visit-china/': ['Article', 'FAQPage', 'BreadcrumbList'],
  '/guides/china-travel-apps-checklist/': ['Article', 'FAQPage', 'BreadcrumbList'],
  '/guides/china-food-dietary-qr-ordering/': ['Article', 'FAQPage', 'BreadcrumbList'],
  '/about/': ['AboutPage', 'Organization'],
  '/contact/': ['ContactPage'],
  '/privacy-policy/': ['WebPage'],
  '/terms/': ['WebPage'],
  '/editorial-policy/': ['Organization', 'WebPage', 'BreadcrumbList'],
  '/affiliate-disclosure/': ['WebPage'],
}

const MAP_ENGINE_FORBIDDEN_RE = /maplibre-gl|map\/runtime|three|diorama\/runtime|basis_transcoder|meshopt_decoder/i
const AFFILIATE_HOST_RE = /^https:\/\/([^/]*\.)?(trip\.com|airalo\.com|holafly\.com)\b/i

const errors = []
const warnings = []

function fail(message) {
  errors.push(message)
}

function warn(message) {
  warnings.push(message)
}

function decodeHtmlEntities(str) {
  return str
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(Number.parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number.parseInt(dec, 10)))
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, '\'')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
}

function extractPrerenderRoutes() {
  const configPath = path.resolve(rootDir, 'nuxt.config.ts')
  const source = fs.readFileSync(configPath, 'utf8')
  const match = source.match(/routes:\s*\[([\s\S]*?)\]/)
  if (!match) {
    throw new Error('Could not parse nitro.prerender.routes from nuxt.config.ts')
  }
  const routes = []
  const itemRe = /'([^']+)'/g
  let itemMatch
  while ((itemMatch = itemRe.exec(match[1])) !== null) {
    routes.push(itemMatch[1])
  }
  return routes
}

function parseAttributes(tag) {
  const attrs = {}
  const attrRe = /([a-zA-Z0-9:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g
  let match
  while ((match = attrRe.exec(tag)) !== null) {
    const key = match[1].toLowerCase()
    const val = match[2] ?? match[3] ?? match[4] ?? ''
    attrs[key] = decodeHtmlEntities(val)
  }
  return attrs
}

function routeToHtmlPath(route) {
  if (route === '/') {
    return path.join(outDir, 'index.html')
  }
  return path.join(outDir, route.replace(/^\/+/, ''), 'index.html')
}

if (!fs.existsSync(outDir)) {
  console.error(`Error: ${outDir} does not exist. Run "pnpm generate" first.`)
  process.exit(1)
}

const rawRoutes = extractPrerenderRoutes()
const routes = rawRoutes.filter(r => !r.endsWith('.xml'))
const routeSet = new Set(routes)

// 1. Check required static infrastructure files
for (const file of ['robots.txt', 'sitemap.xml', 'rss.xml', 'ads.txt', 'manifest.webmanifest', '404.html', 'favicon.svg', 'favicon.ico', 'favicon-48x48.png', 'favicon-96x96.png', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', '_headers']) {
  const abs = path.join(outDir, file)
  if (!fs.existsSync(abs) || fs.statSync(abs).size === 0) {
    fail(`Missing or empty static infrastructure file in .output/public/: ${file}`)
  }
}

// 1a. Verify custom 404.html editorial fallback
const errorHtmlPath = path.join(outDir, '404.html')
if (fs.existsSync(errorHtmlPath)) {
  const errorHtml = fs.readFileSync(errorHtmlPath, 'utf8')
  if (!errorHtml.includes('ChinaWaybook')) {
    fail('404.html is missing ChinaWaybook masthead / editorial layout')
  }
}

// 1b. Verify RSS 2.0 feed validity
const rssPath = path.join(outDir, 'rss.xml')
let rssItemsCount = 0
if (fs.existsSync(rssPath)) {
  const rssXml = fs.readFileSync(rssPath, 'utf8')
  if (!/<rss\b[^>]*version=["']2\.0["']/i.test(rssXml) || !rssXml.includes('<channel>')) {
    fail('rss.xml is missing valid RSS 2.0 root or <channel> element')
  }
  rssItemsCount = (rssXml.match(/<item>/g) || []).length
  if (rssItemsCount < 30) {
    fail(`rss.xml expected >= 30 <item> entries, found ${rssItemsCount}`)
  }
}

// 2. Check robots.txt
const robotsPath = path.join(outDir, 'robots.txt')
if (fs.existsSync(robotsPath)) {
  const robotsTxt = fs.readFileSync(robotsPath, 'utf8')
  if (!/Allow:\s*\//i.test(robotsTxt)) {
    fail('robots.txt does not contain "Allow: /"')
  }
  if (!new RegExp(`Sitemap:\\s*${siteUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}/sitemap\\.xml`, 'i').test(robotsTxt)) {
    fail(`robots.txt does not reference ${siteUrl}/sitemap.xml`)
  }
}

// 3. Check sitemap.xml parity
const sitemapPath = path.join(outDir, 'sitemap.xml')
if (fs.existsSync(sitemapPath)) {
  const sitemapXml = fs.readFileSync(sitemapPath, 'utf8')
  const locs = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1])
  const expectedLocs = routes.map(r => (r === '/' ? `${siteUrl}/` : `${siteUrl}${r}`))
  for (const expected of expectedLocs) {
    if (!locs.includes(expected)) {
      fail(`sitemap.xml missing canonical URL: ${expected}`)
    }
  }
  for (const actual of locs) {
    if (!expectedLocs.includes(actual)) {
      warn(`sitemap.xml contains unexpected URL not in prerender.routes: ${actual}`)
    }
  }
}

// 4. Check poster & documentary photo LCP budgets (< 150 KB each)
const postersDir = path.join(outDir, 'posters')
const photosDir = path.join(outDir, 'photos')
const posterBudgetBytes = 150 * 1024

const posterStats = []
if (fs.existsSync(postersDir)) {
  for (const name of fs.readdirSync(postersDir).filter(f => /\.(webp|avif)$/i.test(f))) {
    const bytes = fs.statSync(path.join(postersDir, name)).size
    posterStats.push({ name: `posters/${name}`, kb: +(bytes / 1024).toFixed(1) })
    if (bytes > posterBudgetBytes) {
      fail(`Poster asset exceeds 150 KB LCP budget: posters/${name} (${(bytes / 1024).toFixed(1)} KB)`)
    }
  }
}
if (posterStats.length < 10) {
  fail(`Expected at least 10 poster images in .output/public/posters/, found ${posterStats.length}`)
}

const photoStats = []
if (fs.existsSync(photosDir)) {
  for (const name of fs.readdirSync(photosDir).filter(f => /\.(webp|avif)$/i.test(f))) {
    const bytes = fs.statSync(path.join(photosDir, name)).size
    photoStats.push({ name: `photos/${name}`, kb: +(bytes / 1024).toFixed(1) })
    if (bytes > posterBudgetBytes) {
      fail(`Photo asset exceeds 150 KB LCP budget: photos/${name} (${(bytes / 1024).toFixed(1)} KB)`)
    }
  }
}
if (photoStats.length < 14) {
  fail(`Expected at least 14 documentary photos in .output/public/photos/, found ${photoStats.length}`)
}

const cityPhotosDir = path.join(photosDir, 'cities')
const cityPhotoStats = []
if (fs.existsSync(cityPhotosDir)) {
  for (const name of fs.readdirSync(cityPhotosDir).filter(f => /\.(webp|avif)$/i.test(f))) {
    const bytes = fs.statSync(path.join(cityPhotosDir, name)).size
    cityPhotoStats.push({ name: `photos/cities/${name}`, kb: +(bytes / 1024).toFixed(1) })
    if (bytes > posterBudgetBytes) {
      fail(`City photo exceeds 150 KB LCP budget: photos/cities/${name} (${(bytes / 1024).toFixed(1)} KB)`)
    }
  }
}
if (cityPhotoStats.length < 20) {
  fail(`Expected at least 20 regional city photos in .output/public/photos/cities/, found ${cityPhotoStats.length}`)
}

// 5. Audit all 17 prerendered HTML routes
const seenTitles = new Map()
const seenDescriptions = new Map()
const entryJsSet = new Set()
const routeRows = []
let affiliateLinksVerified = 0
let internalLinksVerified = 0

for (const route of routes) {
  if (route !== '/' && !route.endsWith('/')) {
    fail(`Prerender route missing trailing slash: ${route}`)
  }

  const htmlFile = routeToHtmlPath(route)
  if (!fs.existsSync(htmlFile)) {
    fail(`Missing prerendered HTML for route ${route}: ${htmlFile}`)
    continue
  }

  const html = fs.readFileSync(htmlFile, 'utf8')
  const expectedCanonical = route === '/' ? `${siteUrl}/` : `${siteUrl}${route}`

  // html lang="en"
  if (!/<html\b[^>]*\blang=["']en["']/i.test(html)) {
    fail(`[${route}] Missing <html lang="en">`)
  }

  // Title
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)
  const title = titleMatch ? decodeHtmlEntities(titleMatch[1].trim()) : ''
  if (!title) {
    fail(`[${route}] Missing <title>`)
  } else {
    if (seenTitles.has(title)) {
      fail(`[${route}] Duplicate <title> also used on ${seenTitles.get(title)}: "${title}"`)
    }
    seenTitles.set(title, route)
    if (title.length > 78) {
      warn(`[${route}] Long <title> (${title.length} chars): "${title}"`)
    }
  }

  // Meta tags
  const metaTags = [...html.matchAll(/<meta\b[^>]*>/gi)].map(m => parseAttributes(m[0]))
  const findMeta = (attr, value) => metaTags.find(m => (m[attr] || '').toLowerCase() === value.toLowerCase())

  const desc = findMeta('name', 'description')?.content?.trim() || ''
  if (!desc) {
    fail(`[${route}] Missing <meta name="description">`)
  } else {
    if (seenDescriptions.has(desc)) {
      fail(`[${route}] Duplicate meta description also used on ${seenDescriptions.get(desc)}`)
    }
    seenDescriptions.set(desc, route)
    if (desc.length < 120 || desc.length > 160) {
      fail(`[${route}] Meta description length ${desc.length} outside 120-160 char rule: "${desc}"`)
    }
  }

  const robotsMeta = findMeta('name', 'robots')?.content || ''
  if (/noindex/i.test(robotsMeta)) {
    fail(`[${route}] Unexpected noindex meta tag: ${robotsMeta}`)
  }
  if (!/max-image-preview:\s*large/i.test(robotsMeta)) {
    fail(`[${route}] Missing max-image-preview:large directive in robots meta tag`)
  }

  // Open Graph & Twitter
  const ogTitle = findMeta('property', 'og:title')?.content || ''
  const ogDesc = findMeta('property', 'og:description')?.content || ''
  const ogUrl = findMeta('property', 'og:url')?.content || ''
  const ogImage = findMeta('property', 'og:image')?.content || ''
  const ogImageAlt = findMeta('property', 'og:image:alt')?.content || ''
  const twitterCard = findMeta('name', 'twitter:card')?.content || ''
  const twitterImage = findMeta('name', 'twitter:image')?.content || ''

  if (!ogTitle || !ogDesc || ogUrl !== expectedCanonical) {
    fail(`[${route}] Incomplete or mismatched Open Graph tags (og:url="${ogUrl}", expected "${expectedCanonical}")`)
  }
  if (!ogImage || !ogImage.startsWith(`${siteUrl}/`) || !ogImageAlt) {
    fail(`[${route}] Missing or invalid og:image / og:image:alt ("${ogImage}")`)
  } else {
    const localOgPath = path.join(outDir, ogImage.slice(siteUrl.length + 1))
    if (!fs.existsSync(localOgPath)) {
      fail(`[${route}] og:image target file missing in .output/public/: ${ogImage}`)
    }
  }
  if (twitterCard !== 'summary_large_image' || !twitterImage || twitterImage !== ogImage) {
    fail(`[${route}] Missing or mismatched Twitter Card tags (card="${twitterCard}", image="${twitterImage}")`)
  }

  // Link tags: canonical, favicon, preload/prefetch
  const linkTags = [...html.matchAll(/<link\b[^>]*>/gi)].map(m => parseAttributes(m[0]))
  const canonical = linkTags.find(l => l.rel === 'canonical')?.href || ''
  if (canonical !== expectedCanonical) {
    fail(`[${route}] Canonical mismatch: got "${canonical}", expected "${expectedCanonical}"`)
  }

  const hasSvgFavicon = linkTags.some(l => l.rel === 'icon' && l.href === '/favicon.svg')
  const hasIcoFavicon = linkTags.some(l => l.rel === 'icon' && l.href === '/favicon.ico')
  const hasPngFavicon = linkTags.some(l => l.rel === 'icon' && l.href === '/favicon-96x96.png')
  const hasAppleTouchIcon = linkTags.some(l => l.rel === 'apple-touch-icon' && l.href === '/apple-touch-icon.png')
  if (!hasSvgFavicon || !hasIcoFavicon || !hasPngFavicon || !hasAppleTouchIcon) {
    fail(`[${route}] Missing SVG, ICO, 96x96 PNG, or apple-touch-icon link tag`)
  }

  for (const link of linkTags) {
    if ((link.rel === 'modulepreload' || link.rel === 'preload' || link.rel === 'prefetch') && link.href) {
      if (MAP_ENGINE_FORBIDDEN_RE.test(link.href)) {
        fail(`[${route}] Initial HTML preloads/prefetches 3D map chunk: ${link.href}`)
      }
      if (link.href.startsWith('/_nuxt/') && link.href.endsWith('.js')) {
        entryJsSet.add(link.href)
      }
    }
  }

  // Script tags: entry JS & JSON-LD
  const scriptTags = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)]
  const jsonLdTypes = []

  for (const [, rawAttrs, body] of scriptTags) {
    const attrs = parseAttributes(rawAttrs)
    if (attrs.src) {
      if (MAP_ENGINE_FORBIDDEN_RE.test(attrs.src)) {
        fail(`[${route}] Initial HTML loads 3D map script eagerly: ${attrs.src}`)
      }
      if (attrs.src.startsWith('/_nuxt/') && attrs.src.endsWith('.js')) {
        entryJsSet.add(attrs.src)
      }
    }
    if (attrs.type === 'application/ld+json') {
      try {
        const parsed = JSON.parse(body)
        if (parsed['@context'] !== 'https://schema.org') {
          fail(`[${route}] Invalid JSON-LD @context: ${parsed['@context']}`)
        }
        if (parsed['@type']) {
          jsonLdTypes.push(parsed['@type'])
        }
      } catch (err) {
        fail(`[${route}] Invalid JSON-LD JSON syntax: ${err.message}`)
      }
    }
  }

  const expectedTypes = EXPECTED_JSONLD_TYPES[route] || ['WebPage']
  for (const expectedType of expectedTypes) {
    if (!jsonLdTypes.includes(expectedType)) {
      fail(`[${route}] Missing expected JSON-LD @type "${expectedType}" (found: ${jsonLdTypes.join(', ')})`)
    }
  }

  // Heading, landmark, image, FAQ, table, 3D facade & disclaimer checks
  const h1Matches = [...html.matchAll(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi)]
  if (h1Matches.length !== 1) {
    fail(`[${route}] Expected exactly 1 <h1>, found ${h1Matches.length}`)
  }

  if (!/<main\b[^>]*id=["']main-content["']/i.test(html)) {
    fail(`[${route}] Missing <main id="main-content"> accessibility landmark`)
  }

  const imgTags = [...html.matchAll(/<img\b[^>]*>/gi)].map(m => parseAttributes(m[0]))
  for (const img of imgTags) {
    if (!img.alt || !img.alt.trim()) {
      fail(`[${route}] Image missing non-empty alt attribute: ${img.src}`)
    }
    if (!img.width || !img.height) {
      fail(`[${route}] Image missing explicit width/height attributes (CLS risk): ${img.src}`)
    }
    if (img.src && img.src.startsWith('/')) {
      const localImg = path.join(outDir, img.src.replace(/^\/+/, ''))
      if (!fs.existsSync(localImg)) {
        fail(`[${route}] Image src does not exist in .output/public/: ${img.src}`)
      }
    }
  }

  const detailsCount = (html.match(/<details\b/gi) || []).length
  if (CORE_ROUTES_WITH_FAQ.has(route) && detailsCount < 4) {
    fail(`[${route}] Expected >= 4 native <details> FAQ items in SSR HTML, found ${detailsCount}`)
  }

  const tableCount = (html.match(/<table\b/gi) || []).length
  if (CORE_ROUTES_WITH_TABLE.has(route) && tableCount < 1) {
    fail(`[${route}] Expected native <table> in SSR HTML, found 0`)
  }

  if (CORE_ROUTES_WITH_HERO_PLATE.has(route)) {
    if (!/fetchpriority=["']high["']/i.test(html)) {
      fail(`[${route}] Editorial plate page missing fetchpriority="high" on hero image`)
    }
    if (!/<figure\b/i.test(html)) {
      fail(`[${route}] Editorial plate page missing semantic <figure> wrapper`)
    }
    if (!html.includes('FIG.')) {
      fail(`[${route}] Editorial plate page missing archival "FIG." caption`)
    }
  }

  if (CORE_ROUTES_WITH_EXHIBIT.has(route)) {
    if (!/<svg\b/i.test(html)) {
      fail(`[${route}] Interactive exhibit page missing inline SVG stage in SSR HTML`)
    }
    const mainMatch = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)
    const strippedMainText = (mainMatch?.[1] || '')
      .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
      .replace(/<svg\b[\s\S]*?<\/svg>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
    const wordCount = strippedMainText ? strippedMainText.split(' ').length : 0
    if (wordCount < 400) {
      fail(`[${route}] Interactive exhibit page has only ${wordCount} static words (minimum 400 required)`)
    }
  }

  if (ROUTES_REQUIRING_DISCLAIMER.has(route)) {
    if (!/official/i.test(html) || !/verify/i.test(html)) {
      fail(`[${route}] Missing visible official verification disclaimer in SSR HTML`)
    }
  }

  // Anchor checks: internal link integrity & affiliate compliance
  const anchorTags = [...html.matchAll(/<a\b[^>]*>/gi)].map(m => parseAttributes(m[0]))
  for (const a of anchorTags) {
    const href = a.href || ''
    if (!href || href.startsWith('#') || href.startsWith('mailto:')) {
      continue
    }
    if (href.startsWith('/')) {
      const cleanPath = href.split(/[?#]/)[0]
      if (!cleanPath.includes('.')) {
        if (cleanPath !== '/' && !cleanPath.endsWith('/')) {
          fail(`[${route}] Internal link missing trailing slash: "${href}"`)
        } else if (!routeSet.has(cleanPath)) {
          fail(`[${route}] Broken internal link target: "${href}"`)
        }
        internalLinksVerified += 1
      }
    } else if (AFFILIATE_HOST_RE.test(href)) {
      if (href.includes('REPLACE_TRIP_ALLIANCE_ID')) {
        fail(`[${route}] Placeholder Alliance ID leaked into affiliate link: ${href}`)
      }
      const relTokens = new Set((a.rel || '').toLowerCase().split(/\s+/).filter(Boolean))
      if (a.target !== '_blank' || !relTokens.has('sponsored') || !relTokens.has('noopener') || !relTokens.has('noreferrer')) {
        fail(`[${route}] Non-compliant affiliate link (${href}): target="${a.target}", rel="${a.rel}"`)
      }
      affiliateLinksVerified += 1
    }
  }

  routeRows.push({
    route,
    titleLen: title.length,
    descLen: desc.length,
    schemas: jsonLdTypes.length,
    tables: tableCount,
    faqs: detailsCount,
    ogImg: ogImage.replace(siteUrl, ''),
  })
}

// 6. Inspect ALL emitted _nuxt JS/CSS assets for zero MapLibre / Three.js leaks
let entryJsBytes = 0
let mapEngineLeaks = 0
for (const jsRel of entryJsSet) {
  const abs = path.join(outDir, jsRel.replace(/^\/+/, ''))
  if (!fs.existsSync(abs)) {
    fail(`Referenced entry JS file missing: ${jsRel}`)
    continue
  }
  const content = fs.readFileSync(abs, 'utf8')
  entryJsBytes += Buffer.byteLength(content, 'utf8')
  if (/maplibre-gl|maplibregl|MapLibreGL|AttributionControl|NavigationControl|WebGLRenderer|OrbitControls/.test(content)) {
    mapEngineLeaks += 1
    fail(`3D/WebGL runtime leaked into initial entry JS chunk: ${jsRel}`)
  }
}

const nuxtAssetsDir = path.join(outDir, '_nuxt')
let totalBundlesScanned = 0
if (fs.existsSync(nuxtAssetsDir)) {
  for (const name of fs.readdirSync(nuxtAssetsDir).filter(f => /\.(js|mjs|css)$/i.test(f))) {
    totalBundlesScanned += 1
    const content = fs.readFileSync(path.join(nuxtAssetsDir, name), 'utf8')
    if (/maplibre-gl|maplibregl|MapLibreGL|WebGLRenderer|OrbitControls/.test(content)) {
      mapEngineLeaks += 1
      fail(`3D/WebGL artifact detected in build output _nuxt/${name}`)
    }
  }
}

// 7. Print clean report
console.log('\n=== ChinaWaybook — Static Editorial SEO & CWV Asset Audit ===\n')
console.table(routeRows)

console.log('--- Archival Plate & Documentary Photo Assets (< 150 KB budget) ---')
console.table([...posterStats, ...photoStats, ...cityPhotoStats])

console.log(
  `Summary: ${routes.length} HTML routes audited | ${rssItemsCount} RSS items verified | ${internalLinksVerified} internal links verified | ${affiliateLinksVerified} affiliate links verified`,
)
console.log(
  `Initial JS chunks inspected: ${entryJsSet.size} (${(entryJsBytes / 1024).toFixed(1)} KB uncompressed) | All _nuxt bundles scanned: ${totalBundlesScanned} | 3D/WebGL leaks: ${mapEngineLeaks}`,
)

if (warnings.length > 0) {
  console.log(`\nWarnings (${warnings.length}):`)
  for (const w of warnings) {
    console.log(`  [WARN] ${w}`)
  }
}

if (errors.length > 0) {
  console.error(`\nFAILED with ${errors.length} error(s):`)
  for (const e of errors) {
    console.error(`  [FAIL] ${e}`)
  }
  process.exit(1)
}

console.log(`\nPASS: All ${routes.length} routes, sitemap, robots.txt, JSON-LD, affiliate compliance, and zero-3D budgets verified with 0 errors.\n`)
