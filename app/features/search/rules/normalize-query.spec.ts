import { describe, expect, it } from 'vitest';
import { defang, normalizeDomain, normalizeQuery, reactivateDefanged } from './normalize-query';

describe('normalizeDomain', () => {
  it('extracts the host from a URL', () => {
    expect(normalizeDomain('HTTPS://Pagos-Emcali.st/login?x=1')).toBe('pagos-emcali.st');
  });

  it('strips www, port and trailing dot', () => {
    expect(normalizeDomain('www.bancolombia.com:443/path')).toBe('bancolombia.com');
    expect(normalizeDomain('pago-emcali.com.co.')).toBe('pago-emcali.com.co');
  });

  it('reactivates a defanged value', () => {
    expect(normalizeDomain('pago-emcali[.]com[.]co')).toBe('pago-emcali.com.co');
  });

  it('rejects values without a tld or garbage', () => {
    expect(normalizeDomain('localhost')).toBeNull();
    expect(normalizeDomain('http://')).toBeNull();
    expect(normalizeDomain('   ')).toBeNull();
  });
});

describe('normalizeQuery (WS-1)', () => {
  it('extracts a domain from pasted SMS text', () => {
    expect(normalizeQuery('Hola, paga aquí https://pagos-emcali[.]st ya')).toBe('pagos-emcali.st');
  });

  it('handles a bare domain, a URL and uppercase', () => {
    expect(normalizeQuery('PAGOS-EMCALI.ST')).toBe('pagos-emcali.st');
    expect(normalizeQuery('https://pagos-emcali.st/pagar')).toBe('pagos-emcali.st');
  });

  it('returns null when there is no domain in the text', () => {
    expect(normalizeQuery('hola como estas')).toBeNull();
    expect(normalizeQuery('')).toBeNull();
  });
});

describe('defang', () => {
  it('disables scheme and dots and is idempotent', () => {
    expect(defang('https://pago-emcali.com.co/login')).toBe('hxxps://pago-emcali[.]com[.]co/login');
    const once = defang('https://pago-emcali.com.co');
    expect(defang(once)).toBe(once);
  });
});

describe('reactivateDefanged', () => {
  it('restores scheme and dots', () => {
    expect(reactivateDefanged('hxxps://fake-bank[.]com/login')).toBe('https://fake-bank.com/login');
  });
});
