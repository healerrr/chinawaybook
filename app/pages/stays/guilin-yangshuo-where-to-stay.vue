<script setup lang="ts">
import { getEditorialPlate } from '~/utils/content/plates'
import { getStayBySlug } from '~/utils/content/stays'
import {
  buildBreadcrumbSchema,
  buildFaqPageSchema,
  buildWebPageSchema,
} from '~/utils/seo'

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const siteName = config.public.siteName

const stay = getStayBySlug('guilin-yangshuo-where-to-stay')
const plate = getEditorialPlate('li-river')

usePageSeo({
  title: stay.title,
  description: stay.description,
  path: stay.path,
  ogImage: plate.src,
  ogImageAlt: plate.alt,
  jsonLd: [
    buildWebPageSchema({
      siteUrl,
      siteName,
      path: stay.path,
      title: stay.title,
      description: stay.description,
    }),
    buildFaqPageSchema(stay.faqs),
    buildBreadcrumbSchema(siteUrl, [
      { name: 'Home', path: '/' },
      { name: 'Cities', path: '/cities/' },
      { name: stay.breadcrumbLabel, path: stay.path },
    ]),
  ],
})
</script>

<template>
  <StayPageView :stay="stay" />
</template>
