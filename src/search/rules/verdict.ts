import type { SiteIndexEntry, SiteStatus } from './build-index'

/** What the search or a site page says about a domain (WS-2); its copy lives in `i18n/es.ts` › `verdict` */
export type VerdictKind = SiteStatus | 'unknown' | 'noLink'

export interface Verdict {
  kind: VerdictKind
  tone: 'danger' | 'muted' | 'safe' | 'unknown'
  /** WS-3: only a domain without reports offers to report it */
  showReportCta: boolean
}

const TONE: Record<VerdictKind, Verdict['tone']> = {
  confirmed: 'danger',
  reported: 'danger',
  down: 'muted',
  legitimate: 'safe',
  unknown: 'unknown',
  noLink: 'unknown',
}

const verdict = (kind: VerdictKind): Verdict => ({
  kind,
  tone: TONE[kind],
  showReportCta: kind === 'unknown',
})

export function verdictFor(entry: SiteIndexEntry | null): Verdict {
  return verdict(entry === null ? 'unknown' : entry.status)
}

export function searchVerdict(domains: readonly string[], entry: SiteIndexEntry | null): Verdict {
  return domains.length === 0 ? verdict('noLink') : verdictFor(entry)
}

/** A reported site's owner can ask for a correction; a corrected one has nothing left to ask */
export function offersCorrection(entry: SiteIndexEntry | null): boolean {
  return entry !== null && entry.status !== 'legitimate'
}
