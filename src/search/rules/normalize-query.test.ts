import { describe, expect, it } from 'vitest'
import { defang, reactivateDefanged } from '@/shared/defang'
import { extractDomains, normalizeDomain } from './normalize-query'

describe('normalizeDomain', () => {
  it('extracts the host from a URL', () => {
    expect(normalizeDomain('HTTPS://Pagos-Emcali.st/login?x=1')).toBe('pagos-emcali.st')
  })

  it('strips www, port and trailing dot', () => {
    expect(normalizeDomain('www.bancolombia.com:443/path')).toBe('bancolombia.com')
    expect(normalizeDomain('pago-emcali.com.co.')).toBe('pago-emcali.com.co')
  })

  it('reactivates a defanged value', () => {
    expect(normalizeDomain('pago-emcali[.]com[.]co')).toBe('pago-emcali.com.co')
  })

  it('rejects values without a tld or garbage', () => {
    expect(normalizeDomain('localhost')).toBeNull()
    expect(normalizeDomain('http://')).toBeNull()
    expect(normalizeDomain('   ')).toBeNull()
  })
})

describe('extractDomains (WS-1)', () => {
  it('extracts a domain from pasted SMS text', () => {
    expect(extractDomains('Hola, paga aquí https://pagos-emcali[.]st ya')).toEqual([
      'pagos-emcali.st',
    ])
  })

  it('handles a bare domain, a URL and uppercase', () => {
    expect(extractDomains('PAGOS-EMCALI.ST')).toEqual(['pagos-emcali.st'])
    expect(extractDomains('https://pagos-emcali.st/pagar')).toEqual(['pagos-emcali.st'])
  })

  it('keeps every candidate when a sentence is glued to a dot', () => {
    expect(extractDomains('EMCALI.Su factura vence hoy, pague en pagos-emcali.st')).toEqual([
      'emcali.su',
      'pagos-emcali.st',
    ])
  })

  it('puts the real host of a link first, past the userinfo trick and trailing punctuation', () => {
    expect(extractDomains('Pague aquí: https://emcali.com.co@pagos-emcali.st/pago.')[0]).toBe(
      'pagos-emcali.st',
    )
    expect(extractDomains('pague en pagos-emcali.st, hoy')).toEqual(['pagos-emcali.st'])
  })

  it('returns nothing when there is no domain in the text', () => {
    expect(extractDomains('hola como estas')).toEqual([])
    expect(extractDomains('')).toEqual([])
  })
})

describe('defang', () => {
  it('disables scheme and dots and is idempotent', () => {
    expect(defang('https://pago-emcali.com.co/login')).toBe('hxxps://pago-emcali[.]com[.]co/login')
    const once = defang('https://pago-emcali.com.co')
    expect(defang(once)).toBe(once)
  })
})

describe('reactivateDefanged', () => {
  it('restores scheme and dots', () => {
    expect(reactivateDefanged('hxxps://fake-bank[.]com/login')).toBe('https://fake-bank.com/login')
  })
})
