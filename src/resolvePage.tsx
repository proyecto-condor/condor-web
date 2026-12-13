import DownloadsPage from '@/downloads/DownloadsPage'
import CompaniesPage from '@/companies/CompaniesPage'
import { companiesMeta } from '@/companies/meta'
import HowItWorksPage from '@/how-it-works/HowItWorksPage'
import { howItWorksMeta } from '@/how-it-works/meta'
import { es } from '@/i18n/es'
import Home from '@/landing/Home'
import LearnPage from '@/learn/LearnPage'
import { learnMeta } from '@/learn/meta'
import { privacyMeta } from '@/privacy/meta'
import PrivacyPage from '@/privacy/PrivacyPage'
import { reportMeta } from '@/report/meta'
import ReportPage from '@/report/ReportPage'
import { searchMeta, siteMeta } from '@/search/meta'
import SearchPage from '@/search/SearchPage'
import SitePage from '@/search/SitePage'
import type { SiteIndexEntry } from '@/search/rules/build-index'
import type { PageMeta } from '@/shared/meta'
import type { NavPage } from '@/shared/Nav'
import { PATHS } from '@/shared/paths'
import type { ReactNode } from 'react'
import NotFound from './NotFound'
import type { Route } from './routes'

/** What a page needs beyond its route: a site page carries its record (the prerender embeds it in the HTML) */
export interface PageData {
  site?: SiteIndexEntry
}

const homeMeta: PageMeta = { ...es.home.meta, path: PATHS.home }
const notFoundMeta: PageMeta = { ...es.notFound.meta, path: '/404' }
const notFound = { meta: notFoundMeta, nav: null, body: <NotFound /> }

/**
 * The composition root: the only place that knows every area. A site page without its record is a 404. `bare` =
 * the page draws its own frame (the home is one screen: no footer)
 */
export function resolvePage(
  route: Route,
  data: PageData,
): { meta: PageMeta; nav: NavPage; body: ReactNode; bare?: boolean } {
  switch (route.page) {
    case 'home':
      return { meta: homeMeta, nav: 'home', body: <Home />, bare: true }
    case 'downloads':
      return {
        meta: { ...es.downloads.meta, path: PATHS.downloads },
        nav: null,
        body: <DownloadsPage />,
      }
    case 'search':
      return { meta: searchMeta, nav: 'search', body: <SearchPage /> }
    case 'report':
      return { meta: reportMeta, nav: 'report', body: <ReportPage /> }
    case 'companies':
      return { meta: companiesMeta, nav: 'companies', body: <CompaniesPage /> }
    case 'howItWorks':
      return { meta: howItWorksMeta, nav: null, body: <HowItWorksPage /> }
    case 'privacy':
      return { meta: privacyMeta, nav: null, body: <PrivacyPage /> }
    case 'learn':
      return { meta: learnMeta, nav: null, body: <LearnPage /> }
    case 'site':
      return data.site?.domain === route.domain
        ? { meta: siteMeta(data.site), nav: null, body: <SitePage entry={data.site} /> }
        : notFound
    case 'notFound':
      return notFound
  }
}
