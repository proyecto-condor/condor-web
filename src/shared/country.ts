import { useSyncExternalStore } from 'react'
import { QUERY } from './paths'
import { useQueryParam } from './useQueryParam'

/** The countries Cóndor covers; each visitor sees the brands and complaint office of their own */
export type Country = 'CO' | 'EC'

const ECUADOR_ZONES = ['America/Guayaquil', 'Pacific/Galapagos']

/**
 * The visitor's country from what the browser already knows: no geolocation, no request, nothing leaves the device.
 * `asked` (`?country=ec`) wins; then the time zone; the language only decides outside both countries' zones.
 */
export function countryOf(
  asked: string | null,
  timeZone: string,
  languages: readonly string[],
): Country {
  const wanted = asked?.toUpperCase()
  if (wanted === 'CO' || wanted === 'EC') return wanted
  if (ECUADOR_ZONES.includes(timeZone)) return 'EC'
  if (timeZone === 'America/Bogota') return 'CO'
  return languages.some((language) => language.endsWith('-EC')) ? 'EC' : 'CO'
}

const never = () => () => {}

/** Prerendered pages show Colombia; a visitor from Ecuador gets theirs right after hydration */
export function useCountry(): Country {
  const asked = useQueryParam(QUERY.country)
  return useSyncExternalStore(
    never,
    () => countryOf(asked, Intl.DateTimeFormat().resolvedOptions().timeZone, navigator.languages),
    () => 'CO' as const,
  )
}
