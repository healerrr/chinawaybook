export interface JsonLdNode {
  '@context': 'https://schema.org'
  '@type': string
  [key: string]: unknown
}

export function normalizeCanonicalPath(path: string): string {
  const cleanPath = path.split(/[?#]/)[0] || '/'
  if (cleanPath === '/' || cleanPath === '') {
    return '/'
  }
  const withLeading = cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`
  const trimmed = withLeading.replace(/\/+$/, '')
  return `${trimmed}/`
}

export function normalizeCanonicalUrl(siteUrl: string, path: string): string {
  const base = siteUrl.replace(/\/+$/, '')
  const normalizedPath = normalizeCanonicalPath(path)
  return normalizedPath === '/' ? `${base}/` : `${base}${normalizedPath}`
}

export function resolveAbsoluteAssetUrl(siteUrl: string, assetPath: string): string {
  if (/^https?:\/\//i.test(assetPath)) {
    return assetPath
  }
  const base = siteUrl.replace(/\/+$/, '')
  const normalizedAsset = assetPath.startsWith('/') ? assetPath : `/${assetPath}`
  return `${base}${normalizedAsset}`
}

export function buildOrganizationSchema(siteUrl: string, siteName: string, contactEmail: string): JsonLdNode {
  const rootUrl = normalizeCanonicalUrl(siteUrl, '/')
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteName,
    url: rootUrl,
    email: contactEmail,
    description:
      'Independent English-language travel and culture publication covering China’s geography, architecture, high-speed rail corridors, and visa-free transit rules.',
  }
}

export function buildWebPageSchema(options: {
  type?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage'
  siteUrl: string
  siteName: string
  path: string
  title: string
  description: string
}): JsonLdNode {
  const url = normalizeCanonicalUrl(options.siteUrl, options.path)
  return {
    '@context': 'https://schema.org',
    '@type': options.type || 'WebPage',
    name: options.title,
    description: options.description,
    url,
    inLanguage: 'en',
    isPartOf: {
      '@type': 'WebSite',
      name: options.siteName,
      url: normalizeCanonicalUrl(options.siteUrl, '/'),
    },
  }
}

export interface FaqSchemaItem {
  question: string
  answer: string
}

export function buildFaqPageSchema(items: FaqSchemaItem[]): JsonLdNode {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}

export interface BreadcrumbItem {
  name: string
  path: string
}

export function buildBreadcrumbSchema(siteUrl: string, items: BreadcrumbItem[]): JsonLdNode {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: normalizeCanonicalUrl(siteUrl, item.path),
    })),
  }
}

export function buildTouristAttractionSchema(options: {
  siteUrl: string
  path: string
  name: string
  description: string
  imagePath?: string
  addressLocality: string
  addressRegion: string
  latitude: number
  longitude: number
  openingHours?: string
  touristType?: string[]
}): JsonLdNode {
  const url = normalizeCanonicalUrl(options.siteUrl, options.path)
  const base = options.siteUrl.replace(/\/+$/, '')

  return {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    name: options.name,
    description: options.description,
    url,
    inLanguage: 'en',
    ...(options.imagePath ? { image: `${base}${options.imagePath}` } : {}),
    address: {
      '@type': 'PostalAddress',
      addressLocality: options.addressLocality,
      addressRegion: options.addressRegion,
      addressCountry: 'CN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: options.latitude,
      longitude: options.longitude,
    },
    ...(options.openingHours ? { openingHours: options.openingHours } : {}),
    touristType: options.touristType || ['International travelers', 'Independent cultural travelers'],
    isAccessibleForFree: false,
  }
}

export function buildTouristTripSchema(options: {
  siteUrl: string
  path: string
  name: string
  description: string
  touristType?: string[]
  itineraryStops: Array<{
    name: string
    description: string
    path?: string
  }>
}): JsonLdNode {
  const url = normalizeCanonicalUrl(options.siteUrl, options.path)

  return {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: options.name,
    description: options.description,
    url,
    inLanguage: 'en',
    touristType: options.touristType || ['First-time China travelers', '240-hour visa-free transit travelers'],
    itinerary: {
      '@type': 'ItemList',
      numberOfItems: options.itineraryStops.length,
      itemListElement: options.itineraryStops.map((stop, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: stop.name,
        description: stop.description,
        ...(stop.path ? { url: normalizeCanonicalUrl(options.siteUrl, stop.path) } : {}),
      })),
    },
  }
}

export function buildArticleSchema(options: {
  siteUrl: string
  siteName: string
  path: string
  headline: string
  description: string
  imagePath?: string
  datePublished: string
  dateModified: string
  section: string
}): JsonLdNode {
  const url = normalizeCanonicalUrl(options.siteUrl, options.path)
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: options.headline,
    description: options.description,
    url,
    mainEntityOfPage: url,
    inLanguage: 'en',
    articleSection: options.section,
    ...(options.imagePath ? { image: resolveAbsoluteAssetUrl(options.siteUrl, options.imagePath) } : {}),
    datePublished: options.datePublished,
    dateModified: options.dateModified,
    author: {
      '@type': 'Organization',
      name: options.siteName,
      url: normalizeCanonicalUrl(options.siteUrl, '/'),
    },
    publisher: {
      '@type': 'Organization',
      name: options.siteName,
      url: normalizeCanonicalUrl(options.siteUrl, '/'),
    },
  }
}
