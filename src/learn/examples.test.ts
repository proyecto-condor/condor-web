import { describe, expect, it } from 'vitest'
import { es } from '@/i18n/es'
import sites from '@/search/data/sites.json'
import { EXAMPLES, type GuideId } from './examples'

const cases = Object.entries(EXAMPLES).flatMap(([guide, byCountry]) =>
  Object.entries(byCountry).map(([country, example]) => ({
    guide: guide as GuideId,
    country,
    ...example,
  })),
)

describe('guide examples', () => {
  it.each(cases)('$guide ($country) is a case of the open data', ({ country, domain, source }) => {
    const record = sites.find((site) => site.domain === domain)
    expect(record?.country).toBe(country)
    expect(record?.sourceUrls).toContain(source)
  })

  it('tells every case, and only the cases there are', () => {
    for (const guide of es.learnPage.guides) {
      expect(Object.keys(guide.cases)).toEqual(Object.keys(EXAMPLES[guide.id]))
    }
  })
})
