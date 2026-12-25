<script setup lang="ts">
import { buildWebPageSchema } from '~/utils/seo'

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const siteName = config.public.siteName
const contactEmail = config.public.contactEmail

const title = 'Privacy Policy'
const description =
  'Read how China 3D Guide handles analytics, cookies, outbound affiliate partner links, and international privacy rights including GDPR and CCPA.'

usePageSeo({
  title,
  description,
  path: '/privacy-policy/',
  jsonLd: buildWebPageSchema({
    type: 'WebPage',
    siteUrl,
    siteName,
    path: '/privacy-policy/',
    title,
    description,
  }),
})
</script>

<template>
  <article class="mx-auto max-w-4xl space-y-8">
    <header class="space-y-4 border-b border-border pb-8">
      <p class="text-xs font-bold tracking-widest text-teal uppercase">
        Legal &amp; Data Protection
      </p>
      <h1 class="text-3xl font-bold text-ink sm:text-4xl">
        Privacy Policy
      </h1>
      <p class="text-sm font-semibold text-muted">
        Last updated: December 2026
      </p>
      <p class="leading-relaxed text-muted">
        China 3D Guide (“we,” “our,” or “the Site”) respects your privacy. We do not require user accounts, do not sell
        personal data, and design our interactive tools—such as the 240-hour visa-free transit calculator—to run
        entirely in your browser without transmitting passport details to our servers.
      </p>
    </header>

    <section class="exhibition-card space-y-3 p-6 sm:p-8">
      <h2 class="text-xl font-bold text-ink">
        1. Information We Collect
      </h2>
      <ul class="list-disc space-y-2 pl-5 text-muted">
        <li>
          <strong class="text-ink">Aggregate Usage Analytics:</strong> When Google Analytics 4 (GA4) is enabled, we
          measure aggregate page views, device categories, referrers, and outbound affiliate click events
          (<code>affiliate_click</code> containing partner name, page slug, and placement ID) to understand which travel
          guides are most helpful.
        </li>
        <li>
          <strong class="text-ink">Local Browser State:</strong> Interactive preferences—such as your saved trip stack
          checklist—are stored locally in your browser (<code>localStorage</code>) and remain under your control.
        </li>
        <li>
          <strong class="text-ink">Direct Correspondence:</strong> If you email us at
          <a :href="`mailto:${contactEmail}`" class="underline hover:text-ink">{{ contactEmail }}</a>, we use your
          email address solely to respond to your inquiry or verify a correction.
        </li>
      </ul>
    </section>

    <section class="exhibition-card space-y-3 p-6 sm:p-8">
      <h2 class="text-xl font-bold text-ink">
        2. Outbound Affiliate Links &amp; Third-Party Cookies
      </h2>
      <p class="leading-relaxed text-muted">
        When you click an outbound partner link (including Trip.com, Airalo, or Holafly), you leave China 3D Guide and
        visit a third-party website. Those partners may place affiliate attribution cookies or read URL SubID
        parameters to credit a qualifying booking. Each partner’s collection and use of data is governed by its own
        privacy policy.
      </p>
    </section>

    <section class="exhibition-card space-y-3 p-6 sm:p-8">
      <h2 class="text-xl font-bold text-ink">
        3. Managing Cookies &amp; Your Privacy Rights
      </h2>
      <p class="leading-relaxed text-muted">
        You can block or clear cookies at any time through your browser settings or use the Google Analytics Opt-out
        Browser Add-on. Depending on your jurisdiction (including the EEA/UK under GDPR and California under CCPA/CPRA),
        you may request access to, correction of, or deletion of any personal information you have sent us via email by
        writing to
        <a :href="`mailto:${contactEmail}`" class="font-semibold text-teal underline">{{ contactEmail }}</a>.
      </p>
    </section>
  </article>
</template>
