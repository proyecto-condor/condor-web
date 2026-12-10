export type SiteStatus = 'reported' | 'confirmed' | 'down';

export interface SiteIndexEntry {
  domain: string;
  indicatorDefanged: string;
  id: string;
  brandName: string | null;
  sector: string | null;
  country: 'CO' | 'EC';
  type: 'phishing' | 'malware';
  status: SiteStatus;
  firstSeen: string;
  reportedAt: string;
  channel: string;
  lure: string | null;
  dataTargeted: string[] | null;
  sourceUrls: string[];
}

export interface SourceThreat {
  id: string;
  indicator: string;
  indicator_defanged: string;
  domain: string;
  type: string;
  brand_name: string | null;
  sector: string | null;
  country: string;
  status: string;
  first_seen: string;
  reported_at: string;
  channel: string;
  lure: string | null;
  data_targeted: string[] | null;
  sources: { url: string }[];
}

const VISIBLE_STATUSES = new Set<SiteStatus>(['reported', 'confirmed', 'down']);

function isVisible(status: string): status is SiteStatus {
  return VISIBLE_STATUSES.has(status as SiteStatus);
}

function isHttpsUrl(value: string): boolean {
  return /^https:\/\//i.test(value);
}

function rank(status: SiteStatus): number {
  return status === 'confirmed' ? 3 : status === 'down' ? 2 : 1;
}

export function buildSiteIndex(
  threats: readonly SourceThreat[],
  normalize: (value: string) => string | null,
  defang: (value: string) => string,
): SiteIndexEntry[] {
  const byDomain = new Map<string, SiteIndexEntry>();

  for (const threat of threats) {
    if (!isVisible(threat.status)) continue;
    const domain = normalize(threat.domain);
    if (domain === null) continue;

    const existing = byDomain.get(domain);
    if (existing !== undefined && rank(existing.status) >= rank(threat.status)) continue;

    byDomain.set(domain, {
      domain,
      indicatorDefanged: defang(threat.indicator),
      id: threat.id,
      brandName: threat.brand_name,
      sector: threat.sector,
      country: threat.country === 'EC' ? 'EC' : 'CO',
      type: threat.type === 'malware' ? 'malware' : 'phishing',
      status: threat.status,
      firstSeen: threat.first_seen,
      reportedAt: threat.reported_at,
      channel: threat.channel,
      lure: threat.lure,
      dataTargeted: threat.data_targeted,
      sourceUrls: threat.sources.map((source) => source.url).filter(isHttpsUrl),
    });
  }

  return [...byDomain.values()].sort((left, right) => left.domain.localeCompare(right.domain));
}

export function lookupSite(
  index: readonly SiteIndexEntry[],
  query: string,
  normalize: (value: string) => string | null,
): SiteIndexEntry | null {
  const domain = normalize(query);
  if (domain === null) return null;

  const exact = index.find((entry) => entry.domain === domain);
  if (exact !== undefined) return exact;

  return index.find((entry) => domain.endsWith(`.${entry.domain}`)) ?? null;
}

export function assertDefanged(index: readonly SiteIndexEntry[]): void {
  for (const entry of index) {
    if (/^https?:\/\//i.test(entry.indicatorDefanged) || !entry.indicatorDefanged.includes('[.]')) {
      throw new Error(`indicator_defanged is clickable or not defanged: ${entry.indicatorDefanged}`);
    }
  }
}
