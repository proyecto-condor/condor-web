export type SiteStatus = 'reported' | 'confirmed' | 'down' | 'legitimate'

export interface SiteIndexEntry {
  domain: string
  indicatorDefanged: string
  id: string
  brandName: string | null
  sector: string | null
  country: 'CO' | 'EC'
  type: 'phishing' | 'malware'
  status: SiteStatus
  firstSeen: string
  reportedAt: string
  channel: string
  lure: string | null
  dataTargeted: string[] | null
  sourceUrls: string[]
}

export interface SourceThreat {
  id: string
  indicator: string
  indicator_defanged: string
  domain: string
  type: string
  brand_name: string | null
  sector: string | null
  country: string
  status: string
  first_seen: string
  reported_at: string
  channel: string
  lure: string | null
  data_targeted: string[] | null
  sources: { url: string }[]
}

const SITE_STATUS = new Map<string, SiteStatus>([
  ['reported', 'reported'],
  ['confirmed', 'confirmed'],
  ['down', 'down'],
  ['false_positive', 'legitimate'],
])

function isHttpsUrl(value: string): boolean {
  return /^https:\/\//i.test(value)
}

// A corrected false positive outranks any report: blocking a legitimate site is the worst bug.
const RANK: Record<SiteStatus, number> = { legitimate: 4, confirmed: 3, down: 2, reported: 1 }

export function buildSiteIndex(
  threats: readonly SourceThreat[],
  normalize: (value: string) => string | null,
  defang: (value: string) => string,
): SiteIndexEntry[] {
  const byDomain = new Map<string, SiteIndexEntry>()

  for (const threat of threats) {
    const status = SITE_STATUS.get(threat.status)
    if (status === undefined) continue
    const domain = normalize(threat.domain)
    if (domain === null) continue

    const existing = byDomain.get(domain)
    if (existing !== undefined && RANK[existing.status] >= RANK[status]) continue

    byDomain.set(domain, {
      domain,
      indicatorDefanged: defang(threat.indicator),
      id: threat.id,
      brandName: threat.brand_name,
      sector: threat.sector,
      country: threat.country === 'EC' ? 'EC' : 'CO',
      type: threat.type === 'malware' ? 'malware' : 'phishing',
      status,
      firstSeen: threat.first_seen,
      reportedAt: threat.reported_at,
      channel: threat.channel,
      lure: threat.lure,
      dataTargeted: threat.data_targeted,
      sourceUrls: threat.sources.map((source) => source.url).filter(isHttpsUrl),
    })
  }

  return [...byDomain.values()].sort((left, right) => left.domain.localeCompare(right.domain))
}

export function hasSitePage(entry: SiteIndexEntry): boolean {
  return entry.status !== 'legitimate'
}

export function lookupSite(
  index: readonly SiteIndexEntry[],
  domains: readonly string[],
): SiteIndexEntry | null {
  for (const domain of domains) {
    const match =
      index.find((entry) => entry.domain === domain) ??
      index.find((entry) => domain.endsWith(`.${entry.domain}`))
    if (match !== undefined) return match
  }
  return null
}

export function assertDefanged(index: readonly SiteIndexEntry[]): void {
  for (const entry of index) {
    if (/^https?:\/\//i.test(entry.indicatorDefanged) || !entry.indicatorDefanged.includes('[.]')) {
      throw new Error(`indicator_defanged is clickable or not defanged: ${entry.indicatorDefanged}`)
    }
  }
}

/** What the home says about the open data: sites with a page and the distinct brands they impersonate */
export function siteStats(index: readonly SiteIndexEntry[]): { sites: number; brands: number } {
  const listed = index.filter(hasSitePage)
  const brands = new Set(listed.map((entry) => entry.brandName).filter((name) => name !== null))
  return { sites: listed.length, brands: brands.size }
}
