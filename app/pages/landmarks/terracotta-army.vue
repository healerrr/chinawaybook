<script setup lang="ts">
import { getLandmarkBySlug } from '~/utils/content/landmarks'
import { getEditorialPlate } from '~/utils/content/plates'
import {
  buildBreadcrumbSchema,
  buildFaqPageSchema,
  buildTouristAttractionSchema,
  buildWebPageSchema,
} from '~/utils/seo'

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const siteName = config.public.siteName

const landmark = getLandmarkBySlug('terracotta-army')
const plate = getEditorialPlate(landmark.plateId)

usePageSeo({
  title: landmark.seo.title,
  description: landmark.seo.description,
  path: landmark.path,
  ogImage: plate.src,
  ogImageAlt: plate.alt,
  jsonLd: [
    buildTouristAttractionSchema({
      siteUrl,
      path: landmark.path,
      name: landmark.name,
      description: landmark.seo.description,
      imagePath: plate.src,
      addressLocality: landmark.schema.addressLocality,
      addressRegion: landmark.schema.addressRegion,
      latitude: landmark.schema.latitude,
      longitude: landmark.schema.longitude,
      openingHours: landmark.schema.openingHours,
      touristType: landmark.schema.touristType,
    }),
    buildWebPageSchema({
      siteUrl,
      siteName,
      path: landmark.path,
      title: landmark.seo.title,
      description: landmark.seo.description,
    }),
    buildFaqPageSchema(landmark.faqs),
    buildBreadcrumbSchema(siteUrl, [
      { name: 'Home', path: '/' },
      { name: '10-Day Classic China Route', path: '/itineraries/10-day-classic-china/' },
      { name: landmark.shortTitle, path: landmark.path },
    ]),
  ],
})
</script>

<template>
  <LandmarkPageView :landmark="landmark" :plate="plate" />
</template>
