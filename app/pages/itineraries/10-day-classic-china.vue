<script setup lang="ts">
import { getItineraryBySlug } from '~/utils/content/itineraries'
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

const itinerary = getItineraryBySlug('10-day-classic-china')
const corridorPlate = getEditorialPlate(itinerary.plateId)

usePageSeo({
  title: itinerary.seo.title,
  description: itinerary.seo.description,
  path: itinerary.path,
  ogImage: corridorPlate.src,
  ogImageAlt: corridorPlate.alt,
  jsonLd: [
    buildTouristTripSchema({
      siteUrl,
      path: itinerary.path,
      name: itinerary.name,
      description: itinerary.seo.description,
      touristType: [
        'First-time China travelers',
        '240-hour visa-free transit travelers',
        'Independent high-speed rail travelers',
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
  <ItineraryPageView :itinerary="itinerary" :plate="corridorPlate" />
</template>
