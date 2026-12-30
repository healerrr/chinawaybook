<script setup lang="ts">
import { getGuideBySlug } from '~/utils/content/guides'
import { getEditorialPhotoForGuide } from '~/utils/content/photos'
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildFaqPageSchema,
  buildWebPageSchema,
} from '~/utils/seo'

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const siteName = config.public.siteName

const guide = getGuideBySlug('china-travel-apps-checklist')
const photo = getEditorialPhotoForGuide(guide.slug)

usePageSeo({
  title: guide.title,
  description: guide.description,
  path: guide.path,
  ogType: 'article',
  ogImage: photo.src,
  ogImageAlt: photo.alt,
  jsonLd: [
    buildArticleSchema({
      siteUrl,
      siteName,
      path: guide.path,
      headline: guide.title,
      description: guide.description,
      imagePath: photo.src,
      datePublished: guide.datePublished,
      dateModified: guide.dateModified,
      section: guide.articleSection,
    }),
    buildWebPageSchema({
      siteUrl,
      siteName,
      path: guide.path,
      title: guide.title,
      description: guide.description,
    }),
    buildFaqPageSchema(guide.faqs),
    buildBreadcrumbSchema(siteUrl, [
      { name: 'Home', path: '/' },
      { name: 'Field Guides', path: '/guides/' },
      { name: guide.breadcrumbLabel, path: guide.path },
    ]),
  ],
})
</script>

<template>
  <GuidePageView :guide="guide" />
</template>
