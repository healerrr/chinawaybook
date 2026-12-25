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

export function buildOrganizationSchema(siteUrl: string, siteName: string, contactEmail: string): JsonLdNode {
  const rootUrl = normalizeCanonicalUrl(siteUrl, '/')
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteName,
    url: rootUrl,
    email: contactEmail,
    description:
      'Independent English-language 3D diorama travel guide for exploring China’s landmarks, high-speed rail corridors, and visa-free transit rules.',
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
