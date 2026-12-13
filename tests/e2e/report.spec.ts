import { expect, test } from '@playwright/test'
import { es } from '../../src/i18n/es'
import { LINKS } from '../../src/shared/paths'

// Until the backend's report form exists (WR-1…WR-4, acceptance criterion 3), /report is a bridge to the open data.
test('a link sent from the search arrives defanged and never as a link', async ({ page }) => {
  await page.goto(`/report/?link=${encodeURIComponent('https://pagos-falsos.test/login')}`)
  await expect(page.getByText('pagos-falsos[.]test', { exact: false })).toBeVisible()
  await expect(page.locator('a[href*="pagos-falsos"]')).toHaveCount(0)
  await expect(page.getByRole('link', { name: es.reportPage.cta })).toHaveAttribute(
    'href',
    LINKS.reportIssue,
  )
})

// WR-4: who already handed over data finds where to file a complaint, in their own country only
for (const [timezoneId, own, other] of [
  ['America/Bogota', 'CO', 'EC'],
  ['America/Guayaquil', 'EC', 'CO'],
] as const) {
  test.describe(timezoneId, () => {
    test.use({ timezoneId })

    test(`the report page links to the complaint office of ${own} only`, async ({ page }) => {
      await page.goto('/report/')
      await expect(page.getByRole('link', { name: es.reportPage.complaint[own] })).toHaveAttribute(
        'href',
        LINKS.complaint[own],
      )
      await expect(page.getByRole('link', { name: es.reportPage.complaint[other] })).toHaveCount(0)
    })
  })
}
