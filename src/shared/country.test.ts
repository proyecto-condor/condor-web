import { describe, expect, test } from 'vitest'
import { countryOf } from './country'

describe('countryOf', () => {
  test.each([
    ['America/Guayaquil', ['es-CO'], 'EC'],
    ['Pacific/Galapagos', [], 'EC'],
    ['America/Bogota', ['es-EC'], 'CO'],
    ['Europe/Madrid', ['es-EC', 'es'], 'EC'],
    ['Europe/Madrid', ['es-ES'], 'CO'],
  ])('%s with %j is %s', (zone, languages, country) => {
    expect(countryOf(null, zone, languages)).toBe(country)
  })

  test('the asked country wins, and an unknown one is ignored', () => {
    expect(countryOf('ec', 'America/Bogota', [])).toBe('EC')
    expect(countryOf('pe', 'America/Guayaquil', [])).toBe('EC')
  })
})
