/** Where the build is served (`SITE_BASE`, Vite's `base`): `/` or a sub-path such as `/condor/` */
const BASE = import.meta.env.BASE_URL

/** A route or a `public/` file as the browser asks for it: `/search` → `/condor/search` */
export const withBase = (path: string) => `${BASE}${path.replace(/^\//, '')}`

/** The route of the browser's address, the base removed: `/condor/search` → `/search` */
export function routeOf(pathname: string): string {
  if (pathname.startsWith(BASE)) return `/${pathname.slice(BASE.length)}`
  return `${pathname}/` === BASE ? '/' : pathname
}
