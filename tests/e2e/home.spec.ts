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

  test('WD-1: the first screen offers the Android installer or truthful availability', async ({
    page,
  }) => {
    await page.goto('/')
    if (!primaryInstaller(installers, 'android')) {
      await expect(page.getByRole('link', { name: es.downloads.seeDownloads })).toBeInViewport()
      await expect(page.locator('a[href$=".apk"]')).toHaveCount(0)
      return
    }
    const links = page.locator('a[href$=".apk"], a[href^="https://play.google.com/"]')
    await expect(links).toHaveCount(1)
    await expect(links).toBeInViewport()
  })
})
