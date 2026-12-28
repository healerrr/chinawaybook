<script setup lang="ts">
import { computed, onMounted } from 'vue'

export type AdSlotVariant = 'sidebar-sticky' | 'in-article' | 'leaderboard'

const props = withDefaults(
  defineProps<{
    slotId: string
    variant?: AdSlotVariant
    adSlotCode?: string
  }>(),
  {
    variant: 'sidebar-sticky',
    adSlotCode: '',
  },
)

const config = useRuntimeConfig()

const adsenseClient = computed(() => (config.public.adsenseClient || '').trim())
const isConfigured = computed(
  () => /^ca-pub-\d+$/.test(adsenseClient.value) && /^\d+$/.test(props.adSlotCode.trim()),
)

const variantContainerClass = computed(() => {
  if (props.variant === 'sidebar-sticky') {
    return 'hidden lg:block lg:min-h-[600px] lg:w-[300px]'
  }
  if (props.variant === 'leaderboard') {
    return isConfigured.value ? 'min-h-[90px] w-full' : 'hidden'
  }
  return isConfigured.value ? 'min-h-[250px] w-full' : 'hidden'
})

const adFormat = computed(() => (props.variant === 'in-article' ? 'fluid' : 'auto'))

onMounted(() => {
  if (!isConfigured.value || typeof window === 'undefined') {
    return
  }
  const adWindow = window as Window & { adsbygoogle?: Array<Record<string, unknown>> }
  adWindow.adsbygoogle = adWindow.adsbygoogle || []
  try {
    adWindow.adsbygoogle.push({})
  }
  catch {
    // Ignore duplicate push errors when navigating client-side
  }
})
</script>

<template>
  <div
    :data-ad-slot="slotId"
    :data-ad-variant="variant"
    :class="variantContainerClass"
    :aria-hidden="!isConfigured"
  >
    <div
      v-if="isConfigured"
      class="flex h-full flex-col justify-between border-y border-[var(--border-hairline)] bg-[var(--bg-surface)] py-3"
    >
      <p class="mb-2 text-center font-mono text-[10px] tracking-[0.16em] text-[var(--ink-secondary)] uppercase">
        Advertisement
      </p>
      <ClientOnly>
        <ins
          class="adsbygoogle block w-full"
          :data-ad-client="adsenseClient"
          :data-ad-slot="adSlotCode"
          :data-ad-format="adFormat"
          data-full-width-responsive="true"
        />
      </ClientOnly>
    </div>
  </div>
</template>
