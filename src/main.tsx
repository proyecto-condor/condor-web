import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import Root from './Root'
import type { PageData } from './resolvePage'
import { parseRoute } from './routes'
import { routeOf } from './shared/base'
import './index.css'

/** The prerender writes the page's data here (`scripts/prerender.ts`); the same data hydrates the same markup */
function readPageData(): PageData {
  const el = document.getElementById('page-data')
  return el?.textContent ? (JSON.parse(el.textContent) as PageData) : {}
}

async function start(container: HTMLElement) {
  const route = parseRoute(routeOf(location.pathname))
  const data = readPageData()
  // `vite dev` serves no prerendered page: a site page finds its record in the index itself
  if (import.meta.env.DEV && route.page === 'site' && !data.site) {
    const { default: sites } = await import('./search/data/sites.json')
    data.site = (sites as unknown as NonNullable<PageData['site']>[]).find(
      (s) => s.domain === route.domain,
    )
  }
  const app = (
    <StrictMode>
      <Root route={route} data={data} />
    </StrictMode>
  )
  if (container.firstElementChild) hydrateRoot(container, app)
  else createRoot(container).render(app)
}

const container = document.getElementById('root')
if (container) void start(container)
