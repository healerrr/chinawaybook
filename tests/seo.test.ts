import { describe, expect, it } from 'vitest'
import { buildWebPageSchema, normalizeCanonicalPath, normalizeCanonicalUrl } from '~/utils/seo'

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
})
