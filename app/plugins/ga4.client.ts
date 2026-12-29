export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()
  const ga4Id = (config.public.ga4Id || '').trim()

  if (!ga4Id || !/^G-[A-Z0-9]+$/i.test(ga4Id)) {
    return
  }

  const w = window as Window & {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }

  w.dataLayer = w.dataLayer || []
  if (typeof w.gtag !== 'function') {
    w.gtag = function gtag() {
      // Google gtag.js requires the native Arguments object (not a plain Array) in dataLayer
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer!.push(arguments)
    }
  }

  w.gtag('js', new Date())
  w.gtag('config', ga4Id, { send_page_view: true })

  useHead({
    script: [
      {
        key: 'ga4-gtag',
        src: `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`,
        async: true,
      },
    ],
  })
})
