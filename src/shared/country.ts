import { createContext, use, useSyncExternalStore } from 'react'

/** The countries Cóndor covers; each visitor sees the brands and complaint office of their own */
export type Country = 'CO' | 'EC'
export const COUNTRIES: readonly Country[] = ['CO', 'EC']

/** The country the address asks for (`/ec/…`), set by `Root`; `undefined` on addresses with none */
export const RouteCountry = createContext<Country | undefined>(undefined)

/** `path` under a country's address: `/report` → `/ec/report` */
export const countryPath = (country: Country | undefined, path: string) =>
  country ? `/${country.toLowerCase()}${path}` : path

const ECUADOR_ZONES = ['America/Guayaquil', 'Pacific/Galapagos']

/**
 * The visitor's country from what the browser already knows: no geolocation, no request, nothing leaves the device.
 * The time zone decides; the language only outside both countries' zones.
 */
export function countryOf(timeZone: string, languages: readonly string[]): Country {
  if (ECUADOR_ZONES.includes(timeZone)) return 'EC'
  if (timeZone === 'America/Bogota') return 'CO'
  return languages.some((language) => language.endsWith('-EC')) ? 'EC' : 'CO'
}

const never = () => () => {}

/**
 * The address wins. Without one, pages are prerendered with Colombia and a visitor from Ecuador gets theirs right
 * after hydration.
 */
export function useCountry(): Country {
  const asked = use(RouteCountry)
  const detected = useSyncExternalStore(
    never,
    () => countryOf(Intl.DateTimeFormat().resolvedOptions().timeZone, navigator.languages),
    () => 'CO' as const,
  )
  return asked ?? detected
}

/** Links between pages that keep the visitor under the country address they are on */
export function useCountryPath() {
  const asked = use(RouteCountry)
  return (path: string) => countryPath(asked, path)
}
