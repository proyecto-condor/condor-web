import { expect, test } from '@playwright/test'
import headers from '../../security-headers.json' with { type: 'json' }

// §4: strict CSP. Every page must work under the headers the host has to send, without the browser blocking anything.
for (const path of [
  '/',
  '/search/?q=pagos-emcali.st',
  '/report/',
  '/companies/',
  '/site/pagos-emcali.st/',
]) {
  test(`${path} is served with the security headers and breaks none of them`, async ({ page }) => {
    await page.addInitScript(() => {
      const blocked: string[] = []
      Object.assign(window, { blocked })
      addEventListener('securitypolicyviolation', (event) =>
        blocked.push(`${event.violatedDirective} ${event.blockedURI}`),
      )
    })
    const response = await page.goto(path, { waitUntil: 'networkidle' })
    for (const [name, value] of Object.entries(headers))
      expect(response?.headers()[name.toLowerCase()]).toBe(value)
    expect(await page.evaluate(() => (window as unknown as { blocked: string[] }).blocked)).toEqual(
      [],
    )
  })
}
