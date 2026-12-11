import { es } from '@/i18n/es'
import type { PageMeta } from '@/shared/meta'
import { PATHS } from '@/shared/paths'
import type { SiteIndexEntry } from './rules/build-index'

export const searchMeta: PageMeta = { ...es.searchPage.meta, path: PATHS.search }

/** WS-4: a static, indexable page per reported site; its title says what a search engine visitor wants to know */
export function siteMeta(entry: SiteIndexEntry): PageMeta {
  const m = es.site.meta
  const title =
    entry.status === 'down' ? m.titleDown(entry.domain) : m.title(entry.domain, entry.brandName)
  return {
    title,
    description: m.description(entry.domain),
    path: PATHS.site(entry.domain),
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: title,
      about: entry.brandName ?? undefined,
    },
  }
}
