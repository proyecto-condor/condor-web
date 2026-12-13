import { COUNTRIES, countryPath, type Country } from '@/shared/country'
import { PATHS } from '@/shared/paths'

/** The pages with content of their own per country, also served under `/co` and `/ec` */
export const COUNTRY_PATHS = [PATHS.home, PATHS.report, PATHS.companies, PATHS.learn] as const

export type Route =
  | { page: 'home'; country?: Country }
  | { page: 'downloads' }
  | { page: 'search' }
  | { page: 'report'; country?: Country }
  | { page: 'companies'; country?: Country }
  | { page: 'howItWorks' }
  | { page: 'privacy' }
  | { page: 'learn'; country?: Country }
  | { page: 'site'; domain: string }
  | { page: 'notFound' }

const SITE = /^\/site\/([^/]+)\/?$/

/** The page for a path; the site's routes are only the ones in `PATHS` */
export function parseRoute(pathname: string): Route {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  for (const country of COUNTRIES) {
    const prefix = countryPath(country, '')
    if (path !== prefix && !path.startsWith(`${prefix}/`)) continue
    const route = parseRoute(path.slice(prefix.length) || PATHS.home)
    return route.page === 'home' ||
      route.page === 'report' ||
      route.page === 'companies' ||
      route.page === 'learn'
      ? { ...route, country }
      : { page: 'notFound' }
  }
  if (`${path}/` === PATHS.downloads) return { page: 'downloads' }
  if (path === PATHS.home) return { page: 'home' }
  if (path === PATHS.search) return { page: 'search' }
  if (path === PATHS.report) return { page: 'report' }
  if (path === PATHS.companies) return { page: 'companies' }
  if (path === PATHS.howItWorks) return { page: 'howItWorks' }
  if (path === PATHS.privacy) return { page: 'privacy' }
  if (path === PATHS.learn) return { page: 'learn' }
  const site = SITE.exec(path)
  if (site?.[1]) return { page: 'site', domain: decodeURIComponent(site[1]).toLowerCase() }
  return { page: 'notFound' }
}
