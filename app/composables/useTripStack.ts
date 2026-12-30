import { computed } from 'vue'
import { trackEditorialEvent } from '~/utils/analytics'
import {
  TRIP_STACK_STORAGE_KEY,
  addTripStackItem,
  decodeTripStackSharePaths,
  encodeTripStackSharePaths,
  formatTripStackMarkdown,
  groupTripStackByCategory,
  hasTripStackItem,
  parseTripStack,
  removeTripStackItem,
  serializeTripStack,
  toggleTripStackItem,
  type TripStackItem,
} from '~/utils/trip-stack'

const BUDGET_PATH = '/exhibits/china-trip-budget-estimator/'

async function buildBudgetItemFromQuery(rawQuery: string): Promise<TripStackItem | null> {
  try {
    const budgetMod = await import('~/utils/exhibits/china-trip-budget')
    const validTiers = new Set<string>(budgetMod.BUDGET_TIERS.map(t => t.id))
    const validRails = new Set<string>(budgetMod.RAIL_CLASSES.map(r => r.id))
    const validCities = new Set<string>(budgetMod.BUDGET_CITIES.map(c => c.id))

    const params = new URLSearchParams(rawQuery)
    const daysNum = Number(params.get('days'))
    const travelersNum = Number(params.get('travelers'))
    const tierRaw = params.get('tier') || 'mid-range'
    const railRaw = params.get('rail') || 'second'
    const citiesRaw = (params.get('cities') || '')
      .split(',')
      .filter(c => validCities.has(c)) as Array<(typeof budgetMod.BUDGET_CITIES)[number]['id']>

    const days = Number.isFinite(daysNum)
      ? Math.min(budgetMod.BUDGET_MAX_DAYS, Math.max(budgetMod.BUDGET_MIN_DAYS, Math.round(daysNum)))
      : 10
    const travelers = Number.isFinite(travelersNum)
      ? Math.min(budgetMod.BUDGET_MAX_TRAVELERS, Math.max(budgetMod.BUDGET_MIN_TRAVELERS, Math.round(travelersNum)))
      : 2
    const tier = (validTiers.has(tierRaw) ? tierRaw : 'mid-range') as (typeof budgetMod.BUDGET_TIERS)[number]['id']
    const railClass = (validRails.has(railRaw) ? railRaw : 'second') as (typeof budgetMod.RAIL_CLASSES)[number]['id']
    const cities = citiesRaw.length > 0 ? citiesRaw : [...budgetMod.DEFAULT_BUDGET_CITIES]

    const estimate = budgetMod.calculateChinaTripBudget({ tier, days, travelers, cities, railClass })
    const tierLabel = budgetMod.BUDGET_TIERS.find(t => t.id === tier)?.label || 'Mid-Range'
    const railLabel = budgetMod.RAIL_CLASSES.find(r => r.id === railClass)?.label || '2nd Class'
    const normalizedQuery = `days=${days}&travelers=${travelers}&tier=${tier}&rail=${railClass}&cities=${cities.join(',')}`

    return {
      path: BUDGET_PATH,
      title: 'China Trip Budget Estimate',
      category: 'tool',
      region: `${days}d · ${travelers} ${travelers === 1 ? 'traveler' : 'travelers'} · ${tierLabel}`,
      summary: `Est. ¥${estimate.perPersonCny.toLocaleString('en-US')} ($${estimate.perPersonUsd.toLocaleString('en-US')})/person · ${cities.length} cities · ${railLabel} rail`,
      query: normalizedQuery,
    }
  } catch {
    return null
  }
}

export function useTripStack() {
  const items = useState<TripStackItem[]>('trip-stack-items', () => [])
  const isOpen = useState<boolean>('trip-stack-open', () => false)
  const isHydrated = useState<boolean>('trip-stack-hydrated', () => false)

  function persist(nextItems: TripStackItem[]): void {
    if (typeof window === 'undefined') return
    try {
      window.localStorage.setItem(TRIP_STACK_STORAGE_KEY, serializeTripStack(nextItems))
    } catch {
      // Ignore storage quota or private-mode restriction errors cleanly
    }
  }

  async function hydrateFromStorage(): Promise<void> {
    if (typeof window === 'undefined' || isHydrated.value) return
    isHydrated.value = true
    try {
      const raw = window.localStorage.getItem(TRIP_STACK_STORAGE_KEY)
      let hydrated = parseTripStack(raw)

      if (hydrated.length > 0 && items.value.length === 0) {
        items.value = hydrated
      }

      const urlParams = new URLSearchParams(window.location.search)
      const sharedRaw = urlParams.get('stack')
      const sharedBudgetRaw = urlParams.get('budget')
      if (sharedRaw) {
        const sharedPaths = decodeTripStackSharePaths(sharedRaw)
        if (sharedPaths.length > 0) {
          const { getCatalogTripStackItems } = await import('~/utils/content/search-index')
          const catalog = getCatalogTripStackItems()
          for (const sharedPath of sharedPaths) {
            if (sharedPath === BUDGET_PATH && sharedBudgetRaw) {
              const budgetSnapshot = await buildBudgetItemFromQuery(sharedBudgetRaw)
              if (budgetSnapshot) {
                hydrated = addTripStackItem(hydrated, budgetSnapshot)
                continue
              }
            }
            const found = catalog.find(entry => entry.path === sharedPath)
            if (found) {
              hydrated = addTripStackItem(hydrated, found)
            }
          }
          items.value = hydrated
          persist(hydrated)
          isOpen.value = true
        }
      }
    } catch {
      // Ignore read errors cleanly
    }
  }

  function buildShareUrl(): string {
    if (typeof window === 'undefined') {
      return ''
    }
    const encoded = encodeTripStackSharePaths(items.value)
    const url = new URL(window.location.origin + '/')
    if (encoded) {
      url.searchParams.set('stack', encoded)
    }
    const budgetItem = items.value.find(item => item.path === BUDGET_PATH && item.query)
    if (budgetItem?.query) {
      url.searchParams.set('budget', budgetItem.query)
    }
    return url.toString()
  }

  function buildMarkdownExport(siteUrl?: string): string {
    return formatTripStackMarkdown(items.value, siteUrl)
  }

  function addItem(item: TripStackItem): void {
    const next = addTripStackItem(items.value, item)
    items.value = next
    persist(next)
    trackEditorialEvent('trip_item_saved', {
      item_path: item.path,
      item_category: item.category,
      has_query: Boolean(item.query),
      total_saved: next.length,
    })
  }

  function removeItem(path: string): void {
    const next = removeTripStackItem(items.value, path)
    items.value = next
    persist(next)
  }

  function toggleItem(item: TripStackItem): boolean {
    const { items: next, saved } = toggleTripStackItem(items.value, item)
    items.value = next
    persist(next)
    if (saved) {
      trackEditorialEvent('trip_item_saved', {
        item_path: item.path,
        item_category: item.category,
        has_query: Boolean(item.query),
        total_saved: next.length,
      })
    }
    return saved
  }

  function clearAll(): void {
    items.value = []
    persist([])
  }

  function isSaved(path: string): boolean {
    return hasTripStackItem(items.value, path)
  }

  function openDrawer(): void {
    isOpen.value = true
  }

  function closeDrawer(): void {
    isOpen.value = false
  }

  function toggleDrawer(): void {
    isOpen.value = !isOpen.value
  }

  const count = computed(() => items.value.length)
  const groupedItems = computed(() => groupTripStackByCategory(items.value))

  return {
    items,
    count,
    groupedItems,
    isOpen,
    isHydrated,
    hydrateFromStorage,
    addItem,
    removeItem,
    toggleItem,
    clearAll,
    isSaved,
    openDrawer,
    closeDrawer,
    toggleDrawer,
    buildShareUrl,
    buildMarkdownExport,
  }
}
