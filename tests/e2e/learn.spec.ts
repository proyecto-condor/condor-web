import { expect, test } from '@playwright/test'
import { es } from '../../src/i18n/es'
import { EXAMPLES } from '../../src/learn/examples'
import { defang } from '../../src/shared/defang'

// WC-2: five guides with real cases; each country reads its own, and no case is ever a link to the site
for (const [path, country, other] of [
  ['/co/learn/', 'CO', 'EC'],
  ['/ec/learn/', 'EC', 'CO'],
] as const) {
  test(`${path} shows five guides with the cases of ${country}`, async ({ page }) => {
    await page.goto(path)
    await expect(page.getByRole('heading', { level: 2 })).toHaveCount(es.learnPage.guides.length)
    await expect(page.getByText(defang(EXAMPLES.payment[country]!.domain))).toBeVisible()
    await expect(page.getByText(defang(EXAMPLES.payment[other]!.domain))).toHaveCount(0)
    const domains = Object.values(EXAMPLES).flatMap((byCountry) =>
      Object.values(byCountry).map((example) => example.domain),
    )
    for (const domain of domains)
      await expect(page.locator(`a[href*="//${domain}"]`)).toHaveCount(0)
  })
}
