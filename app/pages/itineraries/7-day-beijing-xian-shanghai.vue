<script setup lang="ts">
import { getItineraryBySlug } from '~/utils/content/itineraries'
import { getEditorialPhotoForItinerary } from '~/utils/content/photos'
import { getEditorialPlate } from '~/utils/content/plates'
import {
  buildBreadcrumbSchema,
  buildFaqPageSchema,
  buildTouristTripSchema,
  buildWebPageSchema,
} from '~/utils/seo'

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const siteName = config.public.siteName

const itinerary = getItineraryBySlug('7-day-beijing-xian-shanghai')
const plate = getEditorialPlate(itinerary.plateId)
const heroPhoto = getEditorialPhotoForItinerary(itinerary.slug)

usePageSeo({
  title: itinerary.seo.title,
  description: itinerary.seo.description,
  path: itinerary.path,
  ogImage: heroPhoto?.src || plate.src,
  ogImageAlt: heroPhoto?.alt || plate.alt,
  jsonLd: [
    buildTouristTripSchema({
      siteUrl,
      path: itinerary.path,
      name: itinerary.name,
      description: itinerary.seo.description,
      touristType: [
        'One-week China visitors',
        '240-hour visa-free transit travelers',
        'High-speed rail travelers',
      ],
      itineraryStops: itinerary.chapters.map(chapter => ({
        name: `${chapter.dayRange}: ${chapter.region} — ${chapter.title}`,
        description: chapter.summary,
        path: chapter.landmarkPath,
      })),
    }),
    buildWebPageSchema({
      siteUrl,
      siteName,
      path: itinerary.path,
      title: itinerary.seo.title,
      description: itinerary.seo.description,
    }),
    buildFaqPageSchema(itinerary.faqs),
    buildBreadcrumbSchema(siteUrl, [
      { name: 'Home', path: '/' },
      { name: 'Itineraries', path: '/itineraries/' },
      { name: itinerary.shortTitle, path: itinerary.path },
    ]),
  ],
})
</script>

<template>
  <ItineraryPageView :itinerary="itinerary" :plate="plate" />
</template>
