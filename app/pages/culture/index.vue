<script setup lang="ts">
import { getAllLandmarks } from '~/utils/content/landmarks'
import { getEditorialPhoto } from '~/utils/content/photos'
import { getEditorialPlate } from '~/utils/content/plates'
import { buildBreadcrumbSchema, buildWebPageSchema } from '~/utils/seo'

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const siteName = config.public.siteName

const path = '/culture/'
const title = 'Chinese Architecture, Heritage & Landscape Dossiers'
const description =
  'Architectural and heritage field dossiers covering the Forbidden City, Mutianyu Great Wall, Terracotta Army, Zhangjiajie, Li River, Chengdu, and Suzhou.'

const shaolinPhoto = getEditorialPhoto('shaolin-pagoda-forest')
const landmarks = getAllLandmarks().map(item => ({
  ...item,
  plate: getEditorialPlate(item.plateId),
}))

usePageSeo({
  title,
  description,
  path,
  ogImage: landmarks[0]?.plate.src,
  ogImageAlt: landmarks[0]?.plate.alt,
  jsonLd: [
    buildWebPageSchema({
      type: 'CollectionPage',
      siteUrl,
      siteName,
      path,
      title,
      description,
    }),
    buildBreadcrumbSchema(siteUrl, [
      { name: 'Home', path: '/' },
      { name: 'Culture', path },
    ]),
  ],
})
</script>

<template>
  <div class="space-y-20 lg:space-y-24">
    <header class="grid gap-8 border-b border-[var(--border-hairline)] pb-12 lg:grid-cols-12 lg:items-end">
      <div class="space-y-4 lg:col-span-8">
        <p class="editorial-eyebrow text-[var(--accent-seal)]">
          CHANNEL 03 · CULTURE, ARCHITECTURE &amp; LANDSCAPE
        </p>
        <h1 class="font-serif text-4xl font-normal tracking-[-0.025em] text-[var(--ink-primary)] sm:text-5xl">
          Monuments, Excavations &amp; Living Terrain
        </h1>
        <p class="editorial-prose text-[var(--ink-secondary)]">
          Field dossiers pairing imperial urban geometry, Qin funerary archaeology, quartz-sandstone geology, and
          karst river navigation with exact visiting rules and crowd-timing windows.
        </p>
      </div>
      <div class="lg:col-span-4 lg:text-right">
        <NuxtLink
          to="/exhibits/forbidden-city-axis/"
          class="editorial-link font-mono text-xs tracking-[0.12em] text-[var(--accent-seal)] uppercase"
        >
          Interactive Forbidden City Axis →
        </NuxtLink>
      </div>
    </header>

    <!-- Asymmetric 4-Col Sticky Intro + 8-Col Stacked Visual Essays -->
    <section aria-labelledby="culture-essays-heading" class="grid gap-12 lg:grid-cols-12 lg:items-start">
      <aside class="space-y-5 lg:sticky lg:top-8 lg:col-span-4">
        <p class="editorial-eyebrow text-[var(--accent-pine)]">
          CURATED ARCHIVE · 07 SITES
        </p>
        <h2 id="culture-essays-heading" class="font-serif text-3xl font-normal text-[var(--ink-primary)]">
          Reading Place Before Arrival
        </h2>
        <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
          Each dossier breaks down spatial orientation, gate security lines, seasonal lighting, and ticketing release
          clocks so you spend your hours observing architecture and terrain rather than queuing.
        </p>
        <div class="space-y-3 border-t border-[var(--border-hairline)] pt-4">
          <p class="editorial-eyebrow text-[var(--accent-seal)]">
            FEATURED CULTURAL DOSSIER
          </p>
          <NuxtLink
            to="/culture/shaolin-wudang-kung-fu-guide/"
            class="editorial-link block font-serif text-lg font-normal text-[var(--ink-primary)] hover:text-[var(--accent-seal)]"
          >
            Shaolin, Wudang &amp; China’s Martial Arts Mountains →
          </NuxtLink>
          <p class="text-xs leading-relaxed text-[var(--ink-secondary)]">
            Rail access, Ming cliff monasteries, Pagoda Forest &amp; 240h visa rules across Henan, Hubei, Sichuan, and Guangdong.
          </p>
        </div>
        <div class="space-y-3 border-t border-[var(--border-hairline)] pt-4">
          <p class="editorial-eyebrow text-[var(--ink-secondary)]">
            FEATURED ARCHITECTURAL EXHIBITS
          </p>
          <NuxtLink
            to="/exhibits/forbidden-city-axis/"
            class="editorial-link block font-serif text-lg font-normal text-[var(--accent-seal)]"
          >
            Forbidden City Central Axis Diagram →
          </NuxtLink>
          <NuxtLink
            to="/exhibits/chinese-courtyard-anatomy/"
            class="editorial-link block font-serif text-lg font-normal text-[var(--accent-pine)]"
          >
            Siheyuan Courtyard &amp; Dou-Gong Timber →
          </NuxtLink>
        </div>
      </aside>

      <div class="space-y-14 lg:col-span-8">
        <!-- Featured Thematic Cultural Dossier: Shaolin, Wudang, Emei & Foshan -->
        <article class="space-y-5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8">
          <EditorialPhotoFigure
            to="/culture/shaolin-wudang-kung-fu-guide/"
            :priority="true"
            :media="{
              src: shaolinPhoto.src,
              width: shaolinPhoto.width,
              height: shaolinPhoto.height,
              alt: shaolinPhoto.alt,
              caption: shaolinPhoto.caption,
              badge: shaolinPhoto.figureNumber,
              credit: shaolinPhoto.credit,
              license: shaolinPhoto.license,
              sourceUrl: shaolinPhoto.sourceUrl,
            }"
          />
          <div class="space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <p class="editorial-eyebrow text-[var(--accent-seal)]">
                SPECIAL DOSSIER · MARTIAL ARTS HERITAGE &amp; MONASTIC ARCHITECTURE
              </p>
              <span class="border border-[var(--accent-pine)] bg-[var(--accent-pine-soft)] px-2 py-0.5 font-mono text-[10px] tracking-[0.1em] text-[var(--accent-pine)] uppercase">
                4 / 4 Sites 240h-Eligible
              </span>
            </div>
            <h3 class="font-serif text-3xl font-normal text-[var(--ink-primary)]">
              <NuxtLink to="/culture/shaolin-wudang-kung-fu-guide/" class="transition-colors hover:text-[var(--accent-seal)]">
                Shaolin, Wudang &amp; China’s Martial Arts Mountains
              </NuxtLink>
            </h3>
            <p class="text-base leading-relaxed text-[var(--ink-secondary)]">
              Compare Songshan’s 240-stupa Shaolin Pagoda Forest, Ming Emperor Yongle’s cliff-bolted Wudang Taoist
              palaces, Mount Emei’s high-altitude trails, and Foshan’s Wing Chun Ancestral Temple—with direct HSR
              gateways, show timings, anti-scam advice, and offline Chinese station cards.
            </p>
            <div class="flex flex-wrap items-center gap-6 pt-1 text-sm font-semibold">
              <NuxtLink to="/culture/shaolin-wudang-kung-fu-guide/" class="editorial-link text-[var(--accent-seal)]">
                Read Shaolin &amp; Wudang Field Guide →
              </NuxtLink>
              <NuxtLink to="/cities/underrated-china-cities/" class="editorial-link text-[var(--accent-pine)]">
                Explore 20 Regional Rail Cities →
              </NuxtLink>
            </div>
          </div>
        </article>

        <article
          v-for="(landmark, idx) in landmarks"
          :key="landmark.slug"
          class="space-y-5 border-t border-[var(--border-hairline)] pt-12"
        >
          <figure class="space-y-2.5">
            <NuxtLink :to="landmark.path" class="editorial-plate-frame block aspect-[16/9]">
              <img
                :src="landmark.plate.src"
                :alt="landmark.plate.alt"
                :width="landmark.plate.width"
                :height="landmark.plate.height"
                :fetchpriority="idx === 0 ? 'high' : undefined"
                :loading="idx === 0 ? 'eager' : 'lazy'"
                decoding="async"
                class="editorial-plate-img h-full w-full object-cover"
              >
            </NuxtLink>
            <figcaption class="editorial-figure-caption flex flex-wrap items-baseline justify-between gap-2">
              <span>{{ landmark.plate.caption }}</span>
              <span class="editorial-eyebrow text-[var(--ink-secondary)]">{{ landmark.plate.plateNumber }}</span>
            </figcaption>
          </figure>

          <div class="space-y-3">
            <p class="editorial-eyebrow text-[var(--accent-pine)]">
              {{ String(idx + 1).padStart(2, '0') }} · {{ landmark.region }}
            </p>
            <h3 class="font-serif text-3xl font-normal text-[var(--ink-primary)]">
              <NuxtLink :to="landmark.path" class="transition-colors hover:text-[var(--accent-seal)]">
                {{ landmark.name }}
              </NuxtLink>
            </h3>
            <p class="text-base leading-relaxed text-[var(--ink-secondary)]">
              {{ landmark.heroLead }}
            </p>
            <div class="flex flex-wrap items-center gap-6 pt-1 text-sm font-semibold">
              <NuxtLink :to="landmark.path" class="editorial-link text-[var(--accent-seal)]">
                Read Full Field Dossier →
              </NuxtLink>
              <NuxtLink
                v-if="landmark.slug === 'forbidden-city'"
                to="/exhibits/forbidden-city-axis/"
                class="editorial-link text-[var(--accent-pine)]"
              >
                Open Interactive Axis Plan →
              </NuxtLink>
              <NuxtLink
                v-if="landmark.slug === 'suzhou-classical-gardens'"
                to="/exhibits/chinese-courtyard-anatomy/"
                class="editorial-link text-[var(--accent-pine)]"
              >
                Compare with Northern Siheyuan →
              </NuxtLink>
            </div>
          </div>
        </article>
      </div>
    </section>
  </div>
</template>
