import { computed } from 'vue'
import {
  TRIP_STACK_STORAGE_KEY,
  addTripStackItem,
  groupTripStackByCategory,
  hasTripStackItem,
  parseTripStack,
  removeTripStackItem,
  serializeTripStack,
  toggleTripStackItem,
  type TripStackItem,
} from '~/utils/trip-stack'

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

  function hydrateFromStorage(): void {
    if (typeof window === 'undefined' || isHydrated.value) return
    isHydrated.value = true
    try {
      const raw = window.localStorage.getItem(TRIP_STACK_STORAGE_KEY)
      const parsed = parseTripStack(raw)
      if (parsed.length > 0 && items.value.length === 0) {
        items.value = parsed
      }
    } catch {
      // Ignore read errors cleanly
    }
  }

  function addItem(item: TripStackItem): void {
    const next = addTripStackItem(items.value, item)
    items.value = next
    persist(next)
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
  }
}
