export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()
  const adsenseClient = (config.public.adsenseClient || '').trim()

  if (!adsenseClient || !/^ca-pub-\d+$/.test(adsenseClient)) {
    return
  }

  useHead({
    script: [
      {
        key: 'google-adsense',
        src: `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(adsenseClient)}`,
        async: true,
        crossorigin: 'anonymous',
      },
    ],
  })
})
