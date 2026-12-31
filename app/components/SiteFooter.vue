<script setup lang="ts">
const config = useRuntimeConfig()
const currentYear = 2026

const dispatchLinks = [
  { label: '14-Day Grand China Rail Loop', to: '/itineraries/14-day-grand-china/' },
  { label: '10-Day Classic China Corridor', to: '/itineraries/10-day-classic-china/' },
  { label: '240-Hour Visa-Free Transit Calculator', to: '/tools/240-hour-visa-free-checker/' },
  { label: 'China Arrival Airports & Transfer Guides', to: '/airports/' },
  { label: 'China Travel Budget & Rail Estimator', to: '/exhibits/china-trip-budget-estimator/' },
  { label: 'Food, Vegan, Allergy & QR Menu Guide', to: '/guides/china-food-dietary-qr-ordering/' },
  { label: 'Chinese Culture, Landmarks & Kung Fu Guides', to: '/culture/' },
  { label: 'Interactive Tools & Visual Diagrams', to: '/exhibits/' },
] as const

const complianceLinks = [
  { label: 'About', to: '/about/' },
  { label: 'Contact', to: '/contact/' },
  { label: 'Privacy Policy', to: '/privacy-policy/' },
  { label: 'Terms', to: '/terms/' },
  { label: 'Editorial Policy', to: '/editorial-policy/' },
] as const
</script>

<template>
  <footer class="mt-20 border-t border-[var(--border-hairline)] bg-[var(--bg-muted)] text-[var(--ink-primary)]">
    <div class="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div class="grid gap-12 lg:grid-cols-12">
        <!-- Colophon -->
        <div class="space-y-4 lg:col-span-5">
          <div class="space-y-1.5">
            <NuxtLink
              to="/"
              class="inline-block font-serif text-2xl font-normal tracking-[-0.025em] text-[var(--ink-primary)]"
            >
              {{ config.public.siteName }}
            </NuxtLink>
            <p class="editorial-eyebrow text-[var(--ink-secondary)]">
              INDEPENDENT CHINA TRAVEL &amp; CULTURE PUBLICATION
            </p>
          </div>

          <p class="max-w-md text-sm leading-relaxed text-[var(--ink-secondary)]">
            Measured English-language field guides, route tables, and architectural essays covering mainland China’s
            rail corridors, historic precincts, and entry logistics.
          </p>

          <p class="max-w-md text-xs leading-relaxed text-[var(--ink-secondary)]">
            Always verify transit eligibility, approved ports of entry, museum hours, and rail schedules directly with
            official Chinese immigration and transport authorities before booking.
          </p>
        </div>

        <!-- Selected Dispatches -->
        <div class="space-y-4 lg:col-span-4">
          <h2 class="editorial-eyebrow font-mono text-[var(--accent-pine)]">
            01 · SELECTED DISPATCHES
          </h2>
          <ul class="space-y-2.5 text-sm">
            <li v-for="item in dispatchLinks" :key="item.to">
              <NuxtLink
                :to="item.to"
                class="editorial-link text-[var(--ink-primary)]"
              >
                {{ item.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Compliance & Publication Policies (5 Required Links) -->
        <div class="space-y-4 lg:col-span-3">
          <h2 class="editorial-eyebrow font-mono text-[var(--accent-pine)]">
            02 · PUBLICATION &amp; POLICIES
          </h2>
          <ul class="space-y-2.5 text-sm">
            <li v-for="item in complianceLinks" :key="item.to">
              <NuxtLink
                :to="item.to"
                class="editorial-link text-[var(--ink-primary)]"
              >
                {{ item.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>
      </div>

      <!-- Bottom Rule Colophon -->
      <div class="mt-14 flex flex-col gap-3 border-t border-[var(--border-hairline)] pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p class="editorial-eyebrow text-[var(--ink-secondary)]">
          &copy; {{ currentYear }} {{ config.public.siteName.toUpperCase() }} · ALL RIGHTS RESERVED
        </p>

        <p class="editorial-eyebrow flex flex-wrap items-center gap-3 text-[var(--ink-secondary)]">
          <span>READER-SUPPORTED</span>
          <span aria-hidden="true">·</span>
          <NuxtLink
            to="/affiliate-disclosure/"
            class="editorial-link text-[var(--ink-primary)]"
          >
            AFFILIATE DISCLOSURE
          </NuxtLink>
          <span aria-hidden="true">·</span>
          <a
            href="/rss.xml"
            class="editorial-link text-[var(--ink-primary)]"
          >
            RSS
          </a>
        </p>
      </div>
    </div>
  </footer>
</template>
