import { describe, expect, it } from 'vitest'
import {
  buildFaqPageSchema,
  buildWebPageSchema,
  normalizeCanonicalPath,
  normalizeCanonicalUrl,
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
})
