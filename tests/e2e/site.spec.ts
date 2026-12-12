import { expect, test } from '@playwright/test'
import sites from '../../src/search/data/sites.json' with { type: 'json' }
import { es } from '../../src/i18n/es'

const listed = sites.map((site) => site.domain)
const isListed = (host: string) =>
  listed.some((domain) => host === domain || host.endsWith(`.${domain}`))

test('a site page shows the verdict, the brand and an https source (WS-4)', async ({ page }) => {
  await page.goto('/site/pagos-emcali.st/')
  await expect(page).toHaveTitle(es.site.meta.title('pagos-emcali.st', 'Emcali'))
  await expect(page.locator('output')).toContainText(es.verdict.reported.label)
  await expect(page.getByText('Emcali', { exact: true })).toBeVisible()
  await expect(page.getByRole('link', { name: 'lumu.io' })).toHaveAttribute('href', /^https:\/\//)
})

test('a site that went down has its own title', async ({ page }) => {
  await page.goto('/site/bonomujergov.co/')
  await expect(page).toHaveTitle(es.site.meta.titleDown('bonomujergov.co'))
  await expect(page.locator('output')).toContainText(es.verdict.down.label)
})

// WS-5, over every prerendered site page: reading the HTML is enough and keeps it fast
test('no site page links to a listed domain, and every outside link is https', async ({
  request,
}) => {
  const offending: string[] = []
  for (const domain of listed) {
    const html = await (await request.get(`/site/${domain}/`)).text()
    for (const [, href] of html.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)) {
      if (!href || href.startsWith('/') || href.startsWith('#')) continue
      const url = URL.parse(href)
      if (url === null || url.protocol !== 'https:' || isListed(url.hostname)) {
        offending.push(`${domain}: ${href}`)
      }
    }
  }
  expect(offending).toEqual([])
})
