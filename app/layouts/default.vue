<script setup lang="ts">
const config = useRuntimeConfig()
const currentYear = new Date().getFullYear()

const headerLinks = [
  { label: 'Overview', to: '/' },
  { label: 'Visa Checker', to: '/tools/240-hour-visa-free-checker/' },
  { label: 'About', to: '/about/' },
  { label: 'Disclosure', to: '/affiliate-disclosure/' },
  { label: 'Contact', to: '/contact/' },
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

        <nav aria-label="Primary navigation" class="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold">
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
      </div>
    </header>

    <main id="main-content" class="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <slot />
    </main>

    <footer class="mt-16 border-t border-border bg-surface">
      <div class="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div class="grid gap-10 md:grid-cols-3">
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
          </div>

          <div class="space-y-3">
            <h2 class="text-xs font-bold tracking-wider text-teal uppercase">
              Editorial Standards
            </h2>
            <p class="text-sm leading-relaxed text-muted">
              Visa policies, port eligibility, and train timetables change periodically. Always confirm entry requirements
              with official Chinese immigration authorities and your operating airline before travel.
            </p>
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
