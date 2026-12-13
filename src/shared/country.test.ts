import { describe, expect, test } from 'vitest'
import { countryOf, countryPath } from './country'

describe('countryOf', () => {
  test.each([
    ['America/Guayaquil', ['es-CO'], 'EC'],
    ['Pacific/Galapagos', [], 'EC'],
    ['America/Bogota', ['es-EC'], 'CO'],
    ['Europe/Madrid', ['es-EC', 'es'], 'EC'],
    ['Europe/Madrid', ['es-ES'], 'CO'],
  ])('%s with %j is %s', (zone, languages, country) => {
    expect(countryOf(zone, languages)).toBe(country)
  })
})

describe('countryPath', () => {
  test('prefixes the path only on a country address', () => {
    expect(countryPath('EC', '/report')).toBe('/ec/report')
    expect(countryPath('CO', '/')).toBe('/co/')
    expect(countryPath(undefined, '/report')).toBe('/report')
  })
})
