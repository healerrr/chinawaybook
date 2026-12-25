import { describe, expect, it } from 'vitest'
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildFaqPageSchema,
  buildTouristAttractionSchema,
  buildTouristTripSchema,
  buildWebPageSchema,
  normalizeCanonicalPath,
  normalizeCanonicalUrl,
  resolveAbsoluteAssetUrl,
} from '~/utils/seo'

describe('SEO canonical and JSON-LD helpers', () => {
  it('enforces consistent trailing slashes on paths and URLs', () => {
    expect(normalizeCanonicalPath('/')).toBe('/')
    expect(normalizeCanonicalPath('')).toBe('/')
    expect(normalizeCanonicalPath('/about')).toBe('/about/')
    expect(normalizeCanonicalPath('/about/')).toBe('/about/')
    expect(normalizeCanonicalPath('tools/240-hour-visa-free-checker?ref=home#top')).toBe(
      '/tools/240-hour-visa-free-checker/',
    )

    expect(normalizeCanonicalUrl('https://china3dguide.com/', '/')).toBe('https://china3dguide.com/')
    expect(normalizeCanonicalUrl('https://china3dguide.com/', '/about')).toBe('https://china3dguide.com/about/')

    expect(resolveAbsoluteAssetUrl('https://china3dguide.com/', '/posters/forbidden-city.webp')).toBe(
      'https://china3dguide.com/posters/forbidden-city.webp',
    )
    expect(resolveAbsoluteAssetUrl('https://china3dguide.com', 'posters/china-macro.webp')).toBe(
      'https://china3dguide.com/posters/china-macro.webp',
    )
    expect(resolveAbsoluteAssetUrl('https://china3dguide.com', 'https://assets.china3dguide.com/p.webp')).toBe(
      'https://assets.china3dguide.com/p.webp',
    )
  })

  it('builds valid WebPage JSON-LD with canonical URL and English language', () => {
    const schema = buildWebPageSchema({
      type: 'AboutPage',
      siteUrl: 'https://china3dguide.com',
      siteName: 'China 3D Guide',
      path: '/about',
      title: 'About China 3D Guide',
      description: 'Editorial methodology.',
    })

    expect(schema['@context']).toBe('https://schema.org')
    expect(schema['@type']).toBe('AboutPage')
    expect(schema.url).toBe('https://china3dguide.com/about/')
    expect(schema.inLanguage).toBe('en')
  })

  it('builds valid FAQPage JSON-LD from question/answer items', () => {
    const faq = buildFaqPageSchema([
      {
        question: 'When does the 240-hour clock start?',
        answer: 'At 00:00 CST on the day following arrival.',
      },
    ])

    expect(faq['@context']).toBe('https://schema.org')
    expect(faq['@type']).toBe('FAQPage')
    expect(Array.isArray(faq.mainEntity)).toBe(true)
    expect((faq.mainEntity as Array<{ '@type': string; name: string }>)[0]?.name).toBe(
      'When does the 240-hour clock start?',
    )
  })

  it('builds valid TouristAttraction, TouristTrip, Article, and BreadcrumbList JSON-LD schemas', () => {
    const attraction = buildTouristAttractionSchema({
      siteUrl: 'https://china3dguide.com',
      path: '/landmarks/forbidden-city',
      name: 'Forbidden City',
      description: 'Imperial palace museum in Beijing.',
      imagePath: '/posters/forbidden-city.webp',
      addressLocality: 'Beijing',
      addressRegion: 'Beijing',
      latitude: 39.9163,
      longitude: 116.3972,
    })
    expect(attraction['@type']).toBe('TouristAttraction')
    expect(attraction.url).toBe('https://china3dguide.com/landmarks/forbidden-city/')
    expect(attraction.image).toBe('https://china3dguide.com/posters/forbidden-city.webp')

    const trip = buildTouristTripSchema({
      siteUrl: 'https://china3dguide.com',
      path: '/itineraries/10-day-classic-china/',
      name: '10-Day Classic China Route',
      description: 'Beijing to Guilin rail itinerary.',
      itineraryStops: [{ name: 'Beijing', description: 'Imperial axis', path: '/landmarks/forbidden-city/' }],
    })
    expect(trip['@type']).toBe('TouristTrip')
    expect(trip.url).toBe('https://china3dguide.com/itineraries/10-day-classic-china/')

    const article = buildArticleSchema({
      siteUrl: 'https://china3dguide.com',
      siteName: 'China 3D Guide',
      path: '/guides/china-high-speed-rail/',
      headline: 'China High-Speed Rail Guide',
      description: 'Booking and boarding guide.',
      datePublished: '2026-04-01',
      dateModified: '2026-04-15',
      section: 'Transport',
    })
    expect(article['@type']).toBe('Article')
    expect(article.mainEntityOfPage).toBe('https://china3dguide.com/guides/china-high-speed-rail/')

    const breadcrumb = buildBreadcrumbSchema('https://china3dguide.com', [
      { name: 'Home', path: '/' },
      { name: 'Forbidden City', path: '/landmarks/forbidden-city' },
    ])
    expect(breadcrumb['@type']).toBe('BreadcrumbList')
    expect((breadcrumb.itemListElement as Array<{ item: string }>)[1]?.item).toBe(
      'https://china3dguide.com/landmarks/forbidden-city/',
    )
  })
})
