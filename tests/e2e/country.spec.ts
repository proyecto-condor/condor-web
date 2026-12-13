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
