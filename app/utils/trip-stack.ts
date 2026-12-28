import { normalizeCanonicalPath } from './seo'

export type TripStackCategory = 'itinerary' | 'landmark' | 'stay' | 'guide' | 'tool'

export interface TripStackItem {
  path: string
  title: string
  category: TripStackCategory
  region?: string
  summary: string
}

export interface TripStackGroup {
  category: TripStackCategory
  label: string
  items: TripStackItem[]
}

export const TRIP_STACK_STORAGE_KEY = 'chinawaybook:trip-stack:v1'

export const TRIP_STACK_CATEGORY_ORDER: readonly TripStackCategory[] = [
  'tool',
  'itinerary',
  'landmark',
  'stay',
  'guide',
]

export const TRIP_STACK_CATEGORY_LABELS: Record<TripStackCategory, string> = {
  tool: 'Entry & Visa Tools',
  itinerary: 'Routes & Itineraries',
  landmark: 'Landmarks & Sites',
  stay: 'Neighborhood Stays',
  guide: 'Field Logistics Guides',
}

const VALID_CATEGORIES = new Set<string>(TRIP_STACK_CATEGORY_ORDER)

export function normalizeTripStackItem(item: TripStackItem): TripStackItem {
  return {
    path: normalizeCanonicalPath(item.path),
    title: item.title.trim(),
    category: item.category,
    ...(item.region ? { region: item.region.trim() } : {}),
    summary: item.summary.trim(),
  }
}

export function hasTripStackItem(items: readonly TripStackItem[], path: string): boolean {
  const normalized = normalizeCanonicalPath(path)
  return items.some(item => item.path === normalized)
}

export function addTripStackItem(items: readonly TripStackItem[], item: TripStackItem): TripStackItem[] {
  const normalized = normalizeTripStackItem(item)
  if (items.some(existing => existing.path === normalized.path)) {
    return items.map(existing => (existing.path === normalized.path ? normalized : existing))
  }
  return [...items, normalized]
}

export function removeTripStackItem(items: readonly TripStackItem[], path: string): TripStackItem[] {
  const normalized = normalizeCanonicalPath(path)
  return items.filter(item => item.path !== normalized)
}

export function toggleTripStackItem(
  items: readonly TripStackItem[],
  item: TripStackItem,
): { items: TripStackItem[]; saved: boolean } {
  const normalized = normalizeTripStackItem(item)
  if (hasTripStackItem(items, normalized.path)) {
    return {
      items: removeTripStackItem(items, normalized.path),
      saved: false,
    }
  }
  return {
    items: addTripStackItem(items, normalized),
    saved: true,
  }
}

export function groupTripStackByCategory(items: readonly TripStackItem[]): TripStackGroup[] {
  const groups: TripStackGroup[] = []

  for (const category of TRIP_STACK_CATEGORY_ORDER) {
    const matched = items.filter(item => item.category === category)
    if (matched.length > 0) {
      groups.push({
        category,
        label: TRIP_STACK_CATEGORY_LABELS[category],
        items: matched,
      })
    }
  }

  return groups
}

export function serializeTripStack(items: readonly TripStackItem[]): string {
  return JSON.stringify(items.map(normalizeTripStackItem))
}

export function parseTripStack(raw: string | null | undefined): TripStackItem[] {
  if (!raw || typeof raw !== 'string') {
    return []
  }

  try {
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) {
      return []
    }

    const result: TripStackItem[] = []
    const seen = new Set<string>()

    for (const candidate of parsed) {
      if (!candidate || typeof candidate !== 'object') continue
      const record = candidate as Record<string, unknown>
      if (
        typeof record.path !== 'string'
        || typeof record.title !== 'string'
        || typeof record.summary !== 'string'
        || typeof record.category !== 'string'
        || !VALID_CATEGORIES.has(record.category)
      ) {
        continue
      }

      const normalized = normalizeTripStackItem({
        path: record.path,
        title: record.title,
        category: record.category as TripStackCategory,
        region: typeof record.region === 'string' ? record.region : undefined,
        summary: record.summary,
      })

      if (!normalized.title || seen.has(normalized.path)) continue
      seen.add(normalized.path)
      result.push(normalized)
    }

    return result
  } catch {
    return []
  }
}
