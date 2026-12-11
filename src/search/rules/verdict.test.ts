import { describe, expect, it } from 'vitest'
import type { SiteIndexEntry } from './build-index'
import { offersCorrection, searchVerdict, verdictFor } from './verdict'

function entry(overrides: Partial<SiteIndexEntry> = {}): SiteIndexEntry {
  return {
    domain: 'pago-emcali.com.co',
    indicatorDefanged: 'hxxps://pago-emcali[.]com[.]co/login',
    id: 'cnd-2026-000001',
    brandName: 'Emcali',
    sector: 'utility',
    country: 'CO',
    type: 'phishing',
    status: 'confirmed',
    firstSeen: '2026-11-22',
    reportedAt: '2026-11-22',
    channel: 'sms',
    lure: 'Paga tu factura',
    dataTargeted: ['credentials'],
    sourceUrls: ['https://example.com/source'],
    ...overrides,
  }
}

describe('verdictFor (WS-2, WS-3)', () => {
  it('warns about confirmed and reported sites', () => {
    expect(verdictFor(entry({ status: 'confirmed' })).tone).toBe('danger')
    expect(verdictFor(entry({ status: 'reported' })).tone).toBe('danger')
  })

  it('mutes a site that is down', () => {
    expect(verdictFor(entry({ status: 'down' }))).toMatchObject({ kind: 'down', tone: 'muted' })
  })

  it('offers to report a site without reports', () => {
    expect(verdictFor(null)).toEqual({ kind: 'unknown', tone: 'unknown', showReportCta: true })
  })

  it('marks a corrected false positive as legitimate, without a report CTA', () => {
    expect(verdictFor(entry({ status: 'legitimate' }))).toEqual({
      kind: 'legitimate',
      tone: 'safe',
      showReportCta: false,
    })
  })

  it('does not offer the report CTA once a site has a report', () => {
    expect(verdictFor(entry()).showReportCta).toBe(false)
  })
})

describe('searchVerdict', () => {
  it('asks for a link, without a report CTA, when the text has no domain', () => {
    expect(searchVerdict([], null)).toEqual({
      kind: 'noLink',
      tone: 'unknown',
      showReportCta: false,
    })
  })

  it('says there are no reports when a domain was found but is not listed', () => {
    expect(searchVerdict(['bancolombia.com'], null).kind).toBe('unknown')
  })
})

describe('offersCorrection', () => {
  it('lets the owner of a reported site ask for a correction', () => {
    expect(offersCorrection(entry())).toBe(true)
  })

  it('is off when there is no record or it was already corrected', () => {
    expect(offersCorrection(null)).toBe(false)
    expect(offersCorrection(entry({ status: 'legitimate' }))).toBe(false)
  })
})
