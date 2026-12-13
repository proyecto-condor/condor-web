import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import Root from './Root'
import { resolvePage, type PageData } from './resolvePage'
import { COUNTRY_PATHS, parseRoute } from './routes'
import sites from './search/data/sites.json'
import { hasSitePage, type SiteIndexEntry } from './search/rules/build-index'
import { COUNTRIES, countryPath } from './shared/country'
import { PATHS } from './shared/paths'

const index = sites as unknown as SiteIndexEntry[]

/** Every page the build writes: the fixed ones, one per reported site (WS-4) and the 404 */
export function pages(): { path: string; data: PageData }[] {
  return [
    { path: PATHS.home, data: {} },
    { path: PATHS.downloads, data: {} },
    { path: PATHS.search, data: {} },
    { path: PATHS.report, data: {} },
    { path: PATHS.companies, data: {} },
    { path: PATHS.howItWorks, data: {} },
    { path: PATHS.privacy, data: {} },
    { path: PATHS.learn, data: {} },
    ...COUNTRIES.flatMap((country) =>
      COUNTRY_PATHS.map((path) => ({ path: countryPath(country, path), data: {} })),
    ),
    ...index.filter(hasSitePage).map((site) => ({ path: PATHS.site(site.domain), data: { site } })),
    { path: '/404', data: {} },
  ]
}

export function render(path: string, data: PageData) {
  const route = parseRoute(path)
  return {
    meta: resolvePage(route, data).meta,
    html: renderToString(
      <StrictMode>
        <Root route={route} data={data} />
      </StrictMode>,
    ),
  }
}
