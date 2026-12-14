import { lazy } from 'react'

// Apart from the home, each page is its own chunk: the home has a weight budget (§4)
export const DownloadsPage = lazy(() => import('@/downloads/DownloadsPage'))
export const CompaniesPage = lazy(() => import('@/companies/CompaniesPage'))
export const HowItWorksPage = lazy(() => import('@/how-it-works/HowItWorksPage'))
export const LearnPage = lazy(() => import('@/learn/LearnPage'))
export const PrivacyPage = lazy(() => import('@/privacy/PrivacyPage'))
export const ReportPage = lazy(() => import('@/report/ReportPage'))
export const SearchPage = lazy(() => import('@/search/SearchPage'))
export const SitePage = lazy(() => import('@/search/SitePage'))
