/** Every route of the site and every outside address it links to: one place, so a rename changes one line */
export const PATHS = {
  home: '/',
  search: '/search',
  report: '/report',
  companies: '/companies',
  howItWorks: '/how-it-works',
  privacy: '/privacy',
  learn: '/learn',
  // trailing slash: a domain has dots, and without it static hosts read the last label as a file extension
  site: (domain: string) => `/site/${domain}/`,
} as const

/** Query parameters a page reads */
export const QUERY = { search: 'q', report: 'link' } as const

const GITHUB = 'https://github.com/proyecto-condor'

export const LINKS = {
  openData: `${GITHUB}/condor-datos`,
  blocklist: `${GITHUB}/condor-datos/blob/main/exports/domains.txt`,
  records: `${GITHUB}/condor-datos/blob/main/exports/threats.json`,
  brandFiles: `${GITHUB}/condor-datos/tree/main/brands`,
  reportIssue: `${GITHUB}/condor-datos/issues/new?template=nuevo-caso.yml`,
  falsePositive: `${GITHUB}/condor-datos/issues/new?template=falso-positivo.yml`,
  code: GITHUB,
  security: `${GITHUB}/condor-web/blob/main/SECURITY.md`,
  // where a person who already handed over data files a complaint, per country (WR-4)
  complaint: { CO: 'https://caivirtual.policia.gov.co', EC: 'https://www.fiscalia.gob.ec' },
  appsReleases: `${GITHUB}/condor-apps/releases`,
  desktopReleases: `${GITHUB}/condor-desktop/releases`,
} as const
