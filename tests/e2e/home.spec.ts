import { devices, expect, test } from '@playwright/test'
import { installers } from '../../src/shared/downloads/catalog'
import { es } from '../../src/i18n/es'
import { primaryInstaller } from '../../src/shared/downloads/rules/releases'

const BUDGET_BYTES = 100 * 1024

test('the home transfers less than 100 KB (§4)', async ({ page }) => {
  // Known since the React rebuild: about 133 KB with gzip. When #11 is fixed this test passes,
  // Playwright reports it as an unexpected pass, and this line must go.
  test.fail(true, 'https://github.com/proyecto-condor/condor-web/issues/11')
  const requests: Promise<number>[] = []
  page.on('requestfinished', (request) =>
    requests.push(request.sizes().then((s) => s.responseHeadersSize + s.responseBodySize)),
  )
  await page.goto('/', { waitUntil: 'networkidle' })
  const transferred = (await Promise.all(requests)).reduce((total, bytes) => total + bytes, 0)
  expect(transferred).toBeLessThan(BUDGET_BYTES)
})

test.describe('from an Android phone', () => {
  test.use({ userAgent: devices['Pixel 5'].userAgent })

  test('WD-1: the phone pill opens the Android installer, or the downloads page while there is none', async ({
    page,
  }) => {
    await page.goto('/')
    await expect(page.getByRole('link', { name: es.home.phone })).toHaveAttribute(
      'href',
      primaryInstaller(installers, 'android')?.url ?? '/downloads/',
    )
    await expect(page.getByRole('link', { name: es.home.computer })).toHaveAttribute(
      'href',
      '/downloads/',
    )
  })
})

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('both device pills open the downloads page', async ({ page }) => {
    await page.goto('/')
    for (const name of [es.home.phone, es.home.computer]) {
      await expect(page.getByRole('link', { name })).toHaveAttribute('href', '/downloads/')
    }
  })
})
