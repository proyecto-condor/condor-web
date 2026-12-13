import { devices, expect, test } from '@playwright/test'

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

  test('acceptance criterion 1: the first screen offers the Android installer', async ({
    page,
  }) => {
    // The home shows equal pills per device by design (DESIGN.md), WD-1 asks for one main button with the right
    // installer, and no installer is published yet (#3). When both are settled this test passes and this line goes.
    test.fail(true, 'https://github.com/proyecto-condor/condor-web/issues/3')
    await page.goto('/')
    const installers = page.locator('a[href$=".apk"], a[href^="https://play.google.com/"]')
    await expect(installers).toHaveCount(1)
    await expect(installers).toBeInViewport()
  })
})
