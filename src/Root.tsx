import SiteLayout from '@/shared/SiteLayout'
import { resolvePage, type PageData } from './resolvePage'
import type { Route } from './routes'

export default function Root({ route, data }: { route: Route; data: PageData }) {
  const page = resolvePage(route, data)
  return page.bare ? page.body : <SiteLayout page={page.nav}>{page.body}</SiteLayout>
}
