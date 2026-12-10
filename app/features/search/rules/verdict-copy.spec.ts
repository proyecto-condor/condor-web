import { describe, expect, it } from 'vitest';
import type { SiteIndexEntry } from './build-index';
import { correctionNotice, NO_LINK_VERDICT, NOT_FOUND_COPY, searchVerdict, siteTitle, verdictFor } from './verdict-copy';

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
  };
}

describe('verdictFor (WS-2, WS-3)', () => {
  it('shows "Fraude reportado" for confirmed and reported', () => {
    expect(verdictFor(entry({ status: 'confirmed' })).title).toBe('Fraude reportado');
    expect(verdictFor(entry({ status: 'reported' })).title).toBe('Fraude reportado');
  });

  it('shows "Caído" for a down site', () => {
    expect(verdictFor(entry({ status: 'down' })).title).toBe('Caído');
  });

  it('shows "Sin reportes" with a warning and report CTA when the site is absent', () => {
    const verdict = verdictFor(null);

    expect(verdict.title).toBe('Sin reportes');
    expect(verdict.detail).toBe(NOT_FOUND_COPY);
    expect(verdict.showReportCta).toBe(true);
    expect(NOT_FOUND_COPY).toMatch(/no garantiza que sea seguro/i);
  });

  it('shows "Legítimo" without a report CTA for a corrected false positive', () => {
    const verdict = verdictFor(entry({ status: 'legitimate' }));

    expect(verdict.title).toBe('Legítimo');
    expect(verdict.showReportCta).toBe(false);
  });

  it('does not offer the report CTA once a site has a report', () => {
    expect(verdictFor(entry()).showReportCta).toBe(false);
  });
});

describe('searchVerdict', () => {
  it('asks for a link, without a report CTA, when the text has no domain', () => {
    expect(searchVerdict([], null)).toEqual(NO_LINK_VERDICT);
    expect(NO_LINK_VERDICT.showReportCta).toBe(false);
  });

  it('says "Sin reportes" when a domain was found but is not listed', () => {
    expect(searchVerdict(['bancolombia.com'], null).title).toBe('Sin reportes');
  });
});

describe('siteTitle', () => {
  it('uses the defanged-safe domain and brand in the title', () => {
    expect(siteTitle(entry())).toContain('pago-emcali.com.co');
    expect(siteTitle(entry())).toContain('Emcali');
  });

  it('mentions the site is down', () => {
    expect(siteTitle(entry({ status: 'down' }))).toContain('caído');
  });
});

describe('correctionNotice', () => {
  it('tells the owner a correction is possible for a reported site', () => {
    expect(correctionNotice(entry())).toMatch(/corrijamos/);
  });

  it('is null when there is no record or it was already corrected', () => {
    expect(correctionNotice(null)).toBeNull();
    expect(correctionNotice(entry({ status: 'legitimate' }))).toBeNull();
  });
});
