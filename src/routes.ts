import { PATHS } from '@/shared/paths'

export type Route =
  | { page: 'home' }
  | { page: 'search' }
  | { page: 'report' }
  | { page: 'companies' }
  | { page: 'howItWorks' }
  | { page: 'privacy' }
  | { page: 'site'; domain: string }
  | { page: 'notFound' }

const SITE = /^\/site\/([^/]+)\/?$/

/** The page for a path; the site's routes are only the ones in `PATHS` */
export function parseRoute(pathname: string): Route {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  if (path === PATHS.home) return { page: 'home' }
  if (path === PATHS.search) return { page: 'search' }
  if (path === PATHS.report) return { page: 'report' }
  if (path === PATHS.companies) return { page: 'companies' }
  if (path === PATHS.howItWorks) return { page: 'howItWorks' }
  if (path === PATHS.privacy) return { page: 'privacy' }
  const site = SITE.exec(path)
  if (site?.[1]) return { page: 'site', domain: decodeURIComponent(site[1]).toLowerCase() }
  return { page: 'notFound' }
}
