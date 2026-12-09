import { describe, expect, it } from 'vitest';
import type { SiteIndexEntry } from './build-index';
import { correctionNotice, NOT_FOUND_COPY, siteTitle, verdictFor } from './verdict-copy';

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

  it('does not offer the report CTA once a site has a report', () => {
    expect(verdictFor(entry()).showReportCta).toBe(false);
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
  it('points to the appeal page for a real record', () => {
    expect(correctionNotice(entry())).toContain('/apelar');
  });

  it('is null when there is no record', () => {
    expect(correctionNotice(null)).toBeNull();
  });
});
