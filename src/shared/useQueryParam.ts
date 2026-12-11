import { useSyncExternalStore } from 'react'

const never = () => () => {}

/**
 * A query parameter of the page's URL. Prerendered pages have none: the server snapshot is `null`, so hydration
 * matches and the value arrives right after.
 */
export function useQueryParam(name: string): string | null {
  return useSyncExternalStore(
    never,
    () => new URLSearchParams(location.search).get(name),
    () => null,
  )
}
