import { describe, expect, it } from 'vitest'
import {
  assertDefanged,
  buildSiteIndex,
  hasSitePage,
  lookupSite,
  siteStats,
  type SourceThreat,
} from './build-index'
import { defang } from '@/shared/defang'
import { normalizeDomain } from './normalize-query'

function threat(overrides: Partial<SourceThreat> = {}): SourceThreat {
  return {
    id: 'cnd-2026-000001',
    indicator: 'https://pago-emcali.com.co/login',
    indicator_defanged: 'hxxps://pago-emcali[.]com[.]co/login',
    domain: 'pago-emcali.com.co',
    type: 'phishing',
    brand_name: 'Emcali',
    sector: 'utility',
    country: 'CO',
    status: 'reported',
    first_seen: '2026-11-22',
    reported_at: '2026-11-22',
    channel: 'sms',
    lure: 'Paga tu factura',
    data_targeted: ['credentials'],
    sources: [{ url: 'https://example.com/source' }],
    ...overrides,
  }
}

const build = (threats: SourceThreat[]) => buildSiteIndex(threats, normalizeDomain, defang)

describe('buildSiteIndex', () => {
  it('keeps one entry per domain and normalizes the host', () => {
    const index = build([
      threat(),
      threat({ id: 'cnd-2026-000002', domain: 'WWW.Pago-Emcali.com.co' }),
    ])

    expect(index).toHaveLength(1)
    expect(index[0]?.domain).toBe('pago-emcali.com.co')
  })

  it('marks a corrected false positive as legitimate, over any report of the same domain', () => {
    const index = build([
      threat({ status: 'confirmed' }),
      threat({ id: 'cnd-2026-000003', status: 'false_positive' }),
    ])

    expect(index).toHaveLength(1)
    expect(index[0]?.status).toBe('legitimate')
    expect(hasSitePage(index[0]!)).toBe(false)
  })

  it('drops records with an unknown status', () => {
    expect(build([threat({ status: 'draft' })])).toEqual([])
  })

  it('prefers confirmed over reported for the same domain', () => {
    const index = build([
      threat({ status: 'reported' }),
      threat({ id: 'cnd-2026-000004', status: 'confirmed' }),
    ])

    expect(index[0]?.status).toBe('confirmed')
  })

  it('keeps only https source links so no other scheme becomes clickable', () => {
    const index = build([
      threat({
        sources: [
          { url: 'https://example.com/source' },
          { url: 'javascript:alert(1)' },
          { url: 'http://example.com/plain' },
        ],
      }),
    ])

    expect(index[0]?.sourceUrls).toEqual(['https://example.com/source'])
  })

  it('stores the indicator defanged and never as a clickable URL', () => {
    const index = build([threat()])

    expect(index[0]?.indicatorDefanged).toBe('hxxps://pago-emcali[.]com[.]co/login')
    expect(() => assertDefanged(index)).not.toThrow()
  })

  it('rejects an index whose defanged indicator is still clickable', () => {
    expect(() =>
      assertDefanged([
        {
          ...build([threat()])[0]!,
          indicatorDefanged: 'https://pago-emcali.com.co',
        },
      ]),
    ).toThrow(/defanged/)
  })

  it('sorts by domain', () => {
    const index = build([
      threat({ domain: 'zeta.example' }),
      threat({ id: 'cnd-2026-000005', domain: 'alfa.example' }),
    ])

    expect(index.map((entry) => entry.domain)).toEqual(['alfa.example', 'zeta.example'])
  })
})

describe('lookupSite', () => {
  const index = build([threat()])

  it('finds an exact domain', () => {
    expect(lookupSite(index, ['pago-emcali.com.co'])?.id).toBe('cnd-2026-000001')
  })

  it('finds the parent domain for a subdomain', () => {
    expect(lookupSite(index, ['login.pago-emcali.com.co'])?.domain).toBe('pago-emcali.com.co')
  })

  it('tries every candidate until one is reported', () => {
    expect(lookupSite(index, ['emcali.su', 'pago-emcali.com.co'])?.domain).toBe(
      'pago-emcali.com.co',
    )
  })

  it('returns null when there is no report', () => {
    expect(lookupSite(index, ['bancolombia.com'])).toBeNull()
  })
})

describe('siteStats', () => {
  it('counts sites with a page and their distinct brands, leaving corrected ones out', () => {
    const index = build([
      threat({ id: 'a', domain: 'a.test', brand_name: 'Emcali' }),
      threat({ id: 'b', domain: 'b.test', brand_name: 'Emcali' }),
      threat({ id: 'c', domain: 'c.test', brand_name: null }),
      threat({ id: 'd', domain: 'd.test', brand_name: 'Nequi', status: 'false_positive' }),
    ])
    expect(siteStats(index)).toEqual({ sites: 3, brands: 1 })
  })
})
