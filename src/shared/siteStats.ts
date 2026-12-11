import stats from './data/site-stats.json'

/** Counts of the open data, written by `pnpm sites:sync` next to the search index (the home can't afford the index) */
export interface SiteStats {
  sites: number
  brands: number
  /** Frauds the apps stopped. Absent until the apps report blocks (condor-backend); never estimated */
  prevented?: number
}

export const SITE_STATS: SiteStats = stats
