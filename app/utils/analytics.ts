export type EditorialEventName =
  | 'visa_check_completed'
  | 'trip_item_saved'
  | 'trip_stack_shared'
  | 'budget_snapshot_saved'
  | 'bilingual_card_opened'
  | 'phrase_card_png_exported'
  | 'preflight_checklist_toggled'
  | 'search_submit'
  | 'search_no_result'
  | 'airport_select'
  | 'official_source_click'
  | 'rail_release_calculated'

export type EditorialEventParams = Record<string, string | number | boolean>

interface GtagWindow extends Window {
  gtag?: (command: 'event', eventName: string, params: EditorialEventParams) => void
  dataLayer?: Array<Record<string, unknown>>
}

export function trackEditorialEvent(
  eventName: EditorialEventName,
  params: EditorialEventParams,
): { event: EditorialEventName } & EditorialEventParams {
  const payload = {
    event: eventName,
    ...params,
  }

  if (typeof window !== 'undefined') {
    const analyticsWindow = window as GtagWindow
    if (typeof analyticsWindow.gtag === 'function') {
      analyticsWindow.gtag('event', eventName, params)
    } else if (Array.isArray(analyticsWindow.dataLayer)) {
      analyticsWindow.dataLayer.push({ ...payload })
    }
  }

  return payload
}
