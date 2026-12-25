<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue'
import { useTripStack } from '~/composables/useTripStack'

const {
  count,
  groupedItems,
  isOpen,
  hydrateFromStorage,
  removeItem,
  clearAll,
  closeDrawer,
} = useTripStack()

function handleKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape' && isOpen.value) {
    closeDrawer()
  }
}

onMounted(() => {
  hydrateFromStorage()
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', handleKeydown)
  }
})
</script>

<template>
  <div v-if="isOpen">
    <div
      class="fixed inset-0 z-40 bg-ink/35 backdrop-blur-[1px]"
      aria-hidden="true"
      @click="closeDrawer"
    />

    <aside
      role="dialog"
      aria-modal="true"
      aria-labelledby="trip-stack-title"
      class="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-border bg-canvas shadow-xl"
    >
      <header class="flex items-start justify-between gap-3 border-b border-border bg-surface px-5 py-4">
        <div class="space-y-1">
          <p class="text-xs font-bold tracking-widest text-teal uppercase">
            Saved Exhibition Dossier
          </p>
          <div class="flex flex-wrap items-center gap-2.5">
            <h2 id="trip-stack-title" class="text-lg font-bold text-ink">
              Your Trip Stack
            </h2>
            <span class="inline-flex items-center rounded-full bg-teal-soft px-2.5 py-0.5 text-xs font-semibold text-teal">
              {{ count }} {{ count === 1 ? 'item' : 'items' }}
            </span>
          </div>
        </div>

        <button
          type="button"
          class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-canvas text-sm font-semibold text-muted transition-colors hover:border-border-strong hover:text-ink"
          aria-label="Close Your Trip Stack"
          title="Close"
          @click="closeDrawer"
        >
          <span aria-hidden="true">✕</span>
        </button>
      </header>

      <div class="flex-1 overflow-y-auto px-5 py-5">
        <div v-if="count === 0" class="exhibition-card space-y-5 p-6">
          <div class="space-y-2">
            <p class="text-xs font-bold tracking-wider text-teal uppercase">
              No Saved Pages Yet
            </p>
            <h3 class="text-base font-bold text-ink">
              Build your personal China planning shortlist
            </h3>
            <p class="text-sm leading-relaxed text-muted">
              Pin routes, 3D landmarks, neighborhood stays, visa tools, and field logistics guides using the
              <span class="font-semibold text-ink">+ Save to Trip Stack</span> button on any page. Your stack stays
              saved locally in this browser for quick reference.
            </p>
          </div>

          <div class="flex flex-col gap-2.5 pt-1">
            <NuxtLink
              to="/tools/240-hour-visa-free-checker/"
              class="inline-flex items-center justify-between rounded-md bg-cinnabar px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-cinnabar-hover"
              @click="closeDrawer"
            >
              <span>Check 240-Hour Visa Eligibility</span>
              <span aria-hidden="true">→</span>
            </NuxtLink>

            <NuxtLink
              to="/itineraries/10-day-classic-china/"
              class="inline-flex items-center justify-between rounded-md border border-border-strong bg-surface px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-teal hover:text-teal"
              @click="closeDrawer"
            >
              <span>Explore 10-Day Classic Route</span>
              <span aria-hidden="true">→</span>
            </NuxtLink>
          </div>
        </div>

        <div v-else class="space-y-6">
          <section
            v-for="group in groupedItems"
            :key="group.category"
            class="space-y-3"
          >
            <div class="flex items-center justify-between border-b border-border pb-1.5">
              <h3 class="text-xs font-bold tracking-widest text-teal uppercase">
                {{ group.label }}
              </h3>
              <span class="text-xs font-semibold text-muted">
                {{ group.items.length }}
              </span>
            </div>

            <ul class="space-y-3">
              <li
                v-for="item in group.items"
                :key="item.path"
                class="exhibition-card p-4"
              >
                <div class="space-y-2">
                  <div class="flex items-start justify-between gap-3">
                    <div class="space-y-1">
                      <p
                        v-if="item.region"
                        class="text-[11px] font-semibold tracking-wide text-teal uppercase"
                      >
                        {{ item.region }}
                      </p>
                      <NuxtLink
                        :to="item.path"
                        class="block text-sm font-bold leading-snug text-ink transition-colors hover:text-cinnabar"
                        @click="closeDrawer"
                      >
                        {{ item.title }}
                      </NuxtLink>
                    </div>

                    <button
                      type="button"
                      class="shrink-0 rounded px-2 py-1 text-xs font-semibold text-muted transition-colors hover:bg-cinnabar-soft hover:text-cinnabar"
                      :aria-label="`Remove ${item.title} from Trip Stack`"
                      @click="removeItem(item.path)"
                    >
                      Remove
                    </button>
                  </div>

                  <p class="text-xs leading-relaxed text-muted">
                    {{ item.summary }}
                  </p>
                </div>
              </li>
            </ul>
          </section>
        </div>
      </div>

      <footer class="border-t border-border bg-surface px-5 py-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-semibold">
            <NuxtLink
              to="/tools/240-hour-visa-free-checker/"
              class="text-teal underline decoration-border-strong underline-offset-4 transition-colors hover:text-teal-hover"
              @click="closeDrawer"
            >
              Visa Checker
            </NuxtLink>
            <NuxtLink
              to="/itineraries/10-day-classic-china/"
              class="text-teal underline decoration-border-strong underline-offset-4 transition-colors hover:text-teal-hover"
              @click="closeDrawer"
            >
              10-Day Classic Route
            </NuxtLink>
          </div>

          <button
            v-if="count > 0"
            type="button"
            class="text-xs font-semibold text-cinnabar underline decoration-border-strong underline-offset-4 transition-colors hover:text-cinnabar-hover"
            @click="clearAll"
          >
            Clear all
          </button>
        </div>
      </footer>
    </aside>
  </div>
</template>
