import { expect, test } from '@playwright/test'
import { es } from '../../src/i18n/es'
import { LINKS } from '../../src/shared/paths'

// The tests run on Colombia's time zone: an /ec address must win over it, already in the HTML before any script
test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('/ec/ is prerendered with the brands of Ecuador only', async ({ page }) => {
    await page.goto('/ec/')
    await expect(page.getByText(es.home.scenes.sms.pichincha.link)).toBeVisible()
    await expect(page.getByText(es.home.scenes.sms.emcali.link)).toHaveCount(0)
  })
})

test('the links of a country address stay in that country', async ({ page }) => {
  await page.goto('/ec/report/')
  await expect(page.getByRole('link', { name: es.reportPage.complaint.EC })).toHaveAttribute(
    'href',
    LINKS.complaint.EC,
  )
  await expect(page.getByRole('link', { name: es.brandFull })).toHaveAttribute('href', '/ec/')
})

test('country pages keep the shared downloads entry', async ({ page }) => {
  for (const country of ['co', 'ec']) {
    await page.goto(`/${country}/`)
    await page.getByRole('link', { name: es.home.phone }).click()
    await expect(page).toHaveURL(/\/downloads\/$/)
    await expect(page.getByRole('heading', { name: es.downloads.title, exact: true })).toBeVisible()
    await page.goto(`/${country}/report/`)
    await expect(
      page.locator('footer').getByRole('link', { name: es.downloads.title, exact: true }),
    ).toHaveAttribute('href', '/downloads/')
    await expect(
      page.locator('footer').getByRole('link', { name: es.nav.companies, exact: true }),
    ).toHaveAttribute('href', `/${country}/companies`)
  }
})
