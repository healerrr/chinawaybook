<script setup lang="ts">
import { useTripStack } from '~/composables/useTripStack'

const config = useRuntimeConfig()
const currentYear = 2026
const { count: tripStackCount, toggleDrawer } = useTripStack()

const headerLinks = [
  { label: '10-Day Route', to: '/itineraries/10-day-classic-china/' },
  { label: 'Visa Checker', to: '/tools/240-hour-visa-free-checker/' },
  { label: 'Rail Guide', to: '/guides/china-high-speed-rail/' },
  { label: 'eSIMs', to: '/guides/china-esim-comparison/' },
  { label: 'Payments', to: '/guides/alipay-wechat-pay-setup/' },
  { label: 'Stays', to: '/stays/beijing-where-to-stay/' },
]

const landmarkLinks = [
  { label: '10-Day Classic China Route', to: '/itineraries/10-day-classic-china/' },
  { label: 'Forbidden City 3D Diorama', to: '/landmarks/forbidden-city/' },
  { label: 'Terracotta Army 3D Pits', to: '/landmarks/terracotta-army/' },
  { label: 'Zhangjiajie Wulingyuan 3D', to: '/landmarks/zhangjiajie/' },
  { label: 'Guilin & Li River 3D Karst', to: '/landmarks/li-river/' },
]

const logisticsLinks = [
  { label: '240-Hour Visa-Free Calculator', to: '/tools/240-hour-visa-free-checker/' },
  { label: 'China High-Speed Rail Guide', to: '/guides/china-high-speed-rail/' },
  { label: 'China eSIM Comparison', to: '/guides/china-esim-comparison/' },
  { label: 'Alipay & WeChat Pay Setup', to: '/guides/alipay-wechat-pay-setup/' },
  { label: 'Where to Stay in Beijing', to: '/stays/beijing-where-to-stay/' },
  { label: 'Where to Stay in Xi’an', to: '/stays/xian-where-to-stay/' },
]

const complianceLinks = [
  { label: 'About Us', to: '/about/' },
  { label: 'Contact & Corrections', to: '/contact/' },
  { label: 'Affiliate Disclosure', to: '/affiliate-disclosure/' },
  { label: 'Privacy Policy', to: '/privacy-policy/' },
  { label: 'Terms of Use', to: '/terms/' },
]
</script>

<template>
  <div class="flex min-h-screen flex-col bg-canvas text-ink">
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
    >
      Skip to main content
    </a>

    <header class="border-b border-border bg-surface/95">
      <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <NuxtLink to="/" class="group flex items-center gap-3">
          <span
            class="flex h-9 w-9 items-center justify-center rounded-md bg-cinnabar text-xs font-bold tracking-wider text-white uppercase shadow-xs transition-colors group-hover:bg-cinnabar-hover"
            aria-hidden="true"
          >
            3D
          </span>
          <span class="flex flex-col">
            <span class="text-base font-bold tracking-tight text-ink">
              {{ config.public.siteName }}
            </span>
            <span class="text-xs font-semibold tracking-wide text-muted uppercase">
              Spatial Cartography &amp; Independent Travel Atlas
            </span>
          </span>
        </NuxtLink>

        <div class="flex flex-wrap items-center gap-x-5 gap-y-2">
          <nav aria-label="Primary navigation" class="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold">
            <NuxtLink
              v-for="link in headerLinks"
              :key="link.to"
              :to="link.to"
              class="text-muted transition-colors hover:text-ink"
              active-class="text-cinnabar"
            >
              {{ link.label }}
            </NuxtLink>
          </nav>

          <button
            type="button"
            class="inline-flex items-center gap-2 rounded-md border border-border-strong bg-canvas px-3 py-1.5 text-xs font-bold text-ink transition-colors hover:border-teal hover:bg-teal-soft hover:text-teal"
            aria-label="Open Your Trip Stack drawer"
            @click="toggleDrawer"
          >
            <span>Trip Stack</span>
            <span
              class="inline-flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-bold"
              :class="tripStackCount > 0 ? 'bg-cinnabar text-white' : 'bg-surface text-teal'"
            >
              {{ tripStackCount }}
            </span>
          </button>
        </div>
      </div>
    </header>

    <main id="main-content" class="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <slot />
    </main>

    <TripStackDrawer />

    <footer class="mt-16 border-t border-border bg-surface">
      <div class="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div class="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div class="space-y-3">
            <div class="flex items-center gap-2.5">
              <span
                class="inline-flex h-6 w-6 items-center justify-center rounded bg-cinnabar text-[11px] font-bold text-white"
                aria-hidden="true"
              >
                3D
              </span>
              <span class="text-sm font-bold tracking-tight text-ink">
                {{ config.public.siteName }}
              </span>
            </div>
            <p class="text-sm leading-relaxed text-muted">
              An English-only spatial travel atlas presenting China’s terrain, landmark layouts, high-speed rail corridors,
              and 240-hour transit rules in a museum diorama exhibition format.
            </p>
            <p class="text-xs leading-relaxed text-muted">
              Always verify visa rules, port eligibility, and train timetables with official Chinese immigration and rail
              authorities before booking.
            </p>
          </div>

          <div class="space-y-3">
            <h2 class="text-xs font-bold tracking-wider text-teal uppercase">
              3D Atlas &amp; Route
            </h2>
            <ul class="space-y-2 text-sm">
              <li v-for="item in landmarkLinks" :key="item.to">
                <NuxtLink
                  :to="item.to"
                  class="text-muted underline decoration-border underline-offset-4 transition-colors hover:text-ink hover:decoration-cinnabar"
                >
                  {{ item.label }}
                </NuxtLink>
              </li>
            </ul>
          </div>

          <div class="space-y-3">
            <h2 class="text-xs font-bold tracking-wider text-teal uppercase">
              Planning Tools &amp; Stays
            </h2>
            <ul class="space-y-2 text-sm">
              <li v-for="item in logisticsLinks" :key="item.to">
                <NuxtLink
                  :to="item.to"
                  class="text-muted underline decoration-border underline-offset-4 transition-colors hover:text-ink hover:decoration-cinnabar"
                >
                  {{ item.label }}
                </NuxtLink>
              </li>
            </ul>
          </div>

          <div class="space-y-3">
            <h2 class="text-xs font-bold tracking-wider text-teal uppercase">
              Site Policies &amp; Contact
            </h2>
            <ul class="space-y-2 text-sm">
              <li v-for="item in complianceLinks" :key="item.to">
                <NuxtLink
                  :to="item.to"
                  class="text-muted underline decoration-border underline-offset-4 transition-colors hover:text-ink hover:decoration-cinnabar"
                >
                  {{ item.label }}
                </NuxtLink>
              </li>
            </ul>
          </div>
        </div>

        <div
          class="mt-10 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between"
        >
          <p>&copy; {{ currentYear }} {{ config.public.siteName }}. All rights reserved.</p>
          <p>
            Contains affiliate links to Trip.com, Airalo, and Holafly.
            <NuxtLink to="/affiliate-disclosure/" class="underline hover:text-ink">
              Read full disclosure
            </NuxtLink>
            .
          </p>
        </div>
      </div>
    </footer>
  </div>
</template>
