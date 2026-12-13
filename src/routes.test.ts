import { describe, expect, it } from 'vitest'
import { parseRoute } from './routes'

describe('parseRoute', () => {
  it('maps each page path, with or without a trailing slash', () => {
    expect(parseRoute('/')).toEqual({ page: 'home' })
    expect(parseRoute('/search')).toEqual({ page: 'search' })
    expect(parseRoute('/search/')).toEqual({ page: 'search' })
    expect(parseRoute('/report')).toEqual({ page: 'report' })
    expect(parseRoute('/companies')).toEqual({ page: 'companies' })
    expect(parseRoute('/how-it-works')).toEqual({ page: 'howItWorks' })
    expect(parseRoute('/privacy/')).toEqual({ page: 'privacy' })
  })

  it('reads the domain of a site page in lowercase', () => {
    expect(parseRoute('/site/Pagos-Emcali.st')).toEqual({ page: 'site', domain: 'pagos-emcali.st' })
  })

  it('sends anything else to the not-found page', () => {
    expect(parseRoute('/buscar')).toEqual({ page: 'notFound' })
    expect(parseRoute('/site/')).toEqual({ page: 'notFound' })
  })
})
