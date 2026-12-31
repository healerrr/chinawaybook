<template>
  <div class="flex min-h-screen flex-col bg-[var(--bg-canvas)] pb-16 text-[var(--ink-primary)] lg:pb-0">
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-none focus:bg-[var(--ink-primary)] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:tracking-[0.12em] focus:text-[var(--bg-canvas)] focus:uppercase"
    >
      Skip to main content
    </a>

    <SiteHeader />

    <main id="main-content" class="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
      <slot />
    </main>

    <BackToTopButton />
    <MobileBottomNav />
    <TripStackDrawer />
    <EditorialSearchModal />

    <SiteFooter />
  </div>
</template>
