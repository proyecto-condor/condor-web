import { afterEach, describe, expect, test, vi } from 'vitest'

const underBase = async (base: string) => {
  vi.stubEnv('BASE_URL', base)
  vi.resetModules()
  return import('./base')
}

afterEach(() => {
  vi.unstubAllEnvs()
})

describe('withBase', () => {
  test('leaves addresses alone at the root', async () => {
    const { withBase } = await underBase('/')
    expect(withBase('/')).toBe('/')
    expect(withBase('/site/a.test/')).toBe('/site/a.test/')
  })

  test('puts routes and public files under a sub-path', async () => {
    const { withBase } = await underBase('/condor/')
    expect(withBase('/')).toBe('/condor/')
    expect(withBase('/search')).toBe('/condor/search')
    expect(withBase('/impersonated/nequi.webp')).toBe('/condor/impersonated/nequi.webp')
  })
})

describe('routeOf', () => {
  test.each([
    ['/condor/', '/'],
    ['/condor', '/'],
    ['/condor/ec/report', '/ec/report'],
    ['/condor/site/a.test/', '/site/a.test/'],
  ])('%s under /condor/ is %s', async (pathname, route) => {
    const { routeOf } = await underBase('/condor/')
    expect(routeOf(pathname)).toBe(route)
  })

  test('is the address itself at the root', async () => {
    const { routeOf } = await underBase('/')
    expect(routeOf('/search')).toBe('/search')
  })
})
