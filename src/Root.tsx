import { RouteCountry } from '@/shared/country'
import SiteLayout from '@/shared/SiteLayout'
import { resolvePage, type PageData } from './resolvePage'
import type { Route } from './routes'

export default function Root({ route, data }: { route: Route; data: PageData }) {
  const page = resolvePage(route, data)
  return (
    <RouteCountry value={'country' in route ? route.country : undefined}>
      {page.bare ? page.body : <SiteLayout page={page.nav}>{page.body}</SiteLayout>}
    </RouteCountry>
  )
}
