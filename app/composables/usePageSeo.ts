import { normalizeCanonicalUrl, resolveAbsoluteAssetUrl, type JsonLdNode } from '~/utils/seo'

const DEFAULT_OG_IMAGE_PATH = '/posters/china-macro.webp'
const DEFAULT_OG_IMAGE_ALT =
  'Aerial documentary photograph of Yangshuo’s turquoise river valley and limestone karst mountains in southern China.'

export interface PageAlternateLink {
  hreflang: string
  href: string
}

export interface PageSeoInput {
  title: string
  description: string
  path: string
  exactTitle?: boolean
  ogType?: 'website' | 'article'
  ogImage?: string
  ogImageAlt?: string
  alternates?: PageAlternateLink[]
  jsonLd?: JsonLdNode | JsonLdNode[]
}

export function usePageSeo(input: PageSeoInput): void {
  const config = useRuntimeConfig()
  const siteUrl = config.public.siteUrl
  const siteName = config.public.siteName

  const fullTitle = input.exactTitle ? input.title : `${input.title} | ${siteName}`
  const canonicalUrl = normalizeCanonicalUrl(siteUrl, input.path)
  const ogImageUrl = resolveAbsoluteAssetUrl(siteUrl, input.ogImage || DEFAULT_OG_IMAGE_PATH)
  const ogImageAlt = input.ogImageAlt || DEFAULT_OG_IMAGE_ALT

  useSeoMeta({
    title: fullTitle,
    description: input.description,
    ogTitle: fullTitle,
    ogDescription: input.description,
    ogUrl: canonicalUrl,
    ogType: input.ogType || 'website',
    ogSiteName: siteName,
    ogImage: ogImageUrl,
    ogImageAlt,
    ogImageWidth: 1280,
    ogImageHeight: 720,
    twitterCard: 'summary_large_image',
    twitterTitle: fullTitle,
    twitterDescription: input.description,
    twitterImage: ogImageUrl,
    twitterImageAlt: ogImageAlt,
  })

  const scripts = input.jsonLd
    ? (Array.isArray(input.jsonLd) ? input.jsonLd : [input.jsonLd]).map((schema, index) => ({
        key: `json-ld-${index}`,
        type: 'application/ld+json' as const,
        innerHTML: JSON.stringify(schema),
      }))
    : []

  const alternateLinks = (input.alternates || []).map(alt => ({
    rel: 'alternate' as const,
    hreflang: alt.hreflang,
    href: alt.href,
  }))

  useHead({
    link: [
      {
        rel: 'canonical',
        href: canonicalUrl,
      },
      ...alternateLinks,
    ],
    script: scripts,
  })
}
