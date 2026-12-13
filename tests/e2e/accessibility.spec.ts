import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import { es } from '../../src/i18n/es'

const WCAG_AA = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']

const pages: [string, (page: Page) => Promise<void>][] = [
  ['home', (page) => page.goto('/').then(() => undefined)],
  ['search', (page) => page.goto('/search/').then(() => undefined)],
  [
    'search with a result',
    async (page) => {
      await page.goto('/search/')
      const box = page.getByRole('searchbox', { name: es.search.label })
      await box.fill('pagos-emcali.st')
      await box.press('Enter')
      await page.locator('output').waitFor()
    },
  ],
  ['site page', (page) => page.goto('/site/pagos-emcali.st/').then(() => undefined)],
  [
    'site page of a site that went down',
    (page) => page.goto('/site/bonomujergov.co/').then(() => undefined),
  ],
  ['report', (page) => page.goto('/report/').then(() => undefined)],
  ['how it works', (page) => page.goto('/how-it-works/').then(() => undefined)],
  ['privacy', (page) => page.goto('/privacy/').then(() => undefined)],
]

const scan = (page: Page) => new AxeBuilder({ page }).withTags(WCAG_AA)

for (const [name, open] of pages) {
  test(`${name} meets WCAG 2.1 AA, apart from color contrast`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await open(page)
    const { violations } = await scan(page).disableRules(['color-contrast']).analyze()
    expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([])
  })

  test(`${name} meets WCAG 2.1 AA color contrast`, async ({ page }) => {
    // Inner pages still have contrast failures tracked in #11; the home now passes.
    test.fail(name !== 'home', 'https://github.com/proyecto-condor/condor-web/issues/11')
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await open(page)
    const { violations } = await scan(page).withRules(['color-contrast']).analyze()
    expect(violations).toEqual([])
  })
}
