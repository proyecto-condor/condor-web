import { expect, test, type Page } from '@playwright/test'
import { es } from '../../src/i18n/es'

const search = async (page: Page, text: string) => {
  await page.goto('/search/')
  const box = page.getByRole('searchbox', { name: es.search.label })
  await box.fill(text)
  await box.press('Enter')
  return page.locator('output')
}

const REPORTED = es.verdict.reported.label

// WS-1: whatever is pasted, the reported domain inside it is found
const finds: [string, string, string][] = [
  [
    'the SMS of acceptance criterion 2',
    'EMCALI informa: su factura vence hoy. Evite la suspension pagando en pagos-emcali.st',
    'pagos-emcali[.]st',
  ],
  ['a defanged URL', 'hxxps://pagos-emcali[.]st/factura', 'pagos-emcali[.]st'],
  ['upper case and www', 'WWW.PAGOS-EMCALI.ST', 'pagos-emcali[.]st'],
  ['a subdomain with a path', 'https://login.pagos-emcali.st/pago?ref=123', 'pagos-emcali[.]st'],
  ['the userinfo trick', 'https://emcali.com.co@pagos-emcali.st/pago', 'pagos-emcali[.]st'],
  [
    'an SMS with no space after a period',
    'EMCALI.Su factura vence hoy, pague en pagos-emcali.st',
    'pagos-emcali[.]st',
  ],
  [
    'another SMS with no space after a period',
    'Bancolombia.Tu cuenta fue bloqueada, valida en emcalipagos.st ya',
    'emcalipagos[.]st',
  ],
  [
    'an SMS whose first link is legitimate',
    'Hola! Revisa www.google.com y luego paga en pagos-emcali.st hoy',
    'pagos-emcali[.]st',
  ],
]

for (const [name, text, domain] of finds) {
  test(`finds the reported domain in ${name}`, async ({ page }) => {
    const verdict = await search(page, text)
    await expect(verdict).toContainText(REPORTED)
    await expect(verdict).toContainText(domain)
  })
}

test('searches what was typed before the page finished loading', async ({ page }) => {
  let load = () => {}
  const held = new Promise<void>((resolve) => (load = resolve))
  await page.route('**/assets/*.js', async (route) => {
    await held
    await route.continue()
  })
  await page.goto('/search/', { waitUntil: 'commit' })
  const box = page.getByRole('searchbox', { name: es.search.label })
  await box.fill('pagos-emcali.st')
  load()
  await page.waitForLoadState('networkidle')
  await box.press('Enter')
  await expect(page.locator('output')).toContainText(REPORTED)
})

test('acceptance criterion 2: the result shows the brand and the source', async ({ page }) => {
  await search(page, finds[0]![1])
  const result = page.locator('section').filter({ has: page.locator('output') })
  await expect(result).toContainText(es.site.props.brand)
  await expect(result).toContainText('Emcali')
  await expect(result).toContainText(es.site.props.sources)
  await expect(result.getByRole('link', { name: 'lumu.io' })).toHaveAttribute('href', /^https:\/\//)
})

test('a site that went down says so', async ({ page }) => {
  await expect(await search(page, 'bonomujergov.co')).toContainText(es.verdict.down.label)
})

test('a domain with no reports warns and offers to report it, defanged', async ({ page }) => {
  await expect(await search(page, 'google.com')).toContainText(es.verdict.unknown.label)
  await expect(page.getByRole('link', { name: es.searchPage.reportCta })).toHaveAttribute(
    'href',
    `/report?link=${encodeURIComponent('google[.]com')}`,
  )
})

for (const [name, text] of [
  ['text without a link', 'hola me llego un mensaje raro del banco'],
  ['an empty search', ''],
] as const) {
  test(`${name} asks for the link instead of judging a site`, async ({ page }) => {
    await expect(await search(page, text)).toContainText(es.verdict.noLink.label)
    await expect(page.getByRole('link', { name: es.searchPage.reportCta })).toHaveCount(0)
  })
}

test('the result never links to the reported site (WS-5)', async ({ page }) => {
  await search(page, 'pagos-emcali.st')
  await expect(page.getByRole('link', { name: es.searchPage.seeSite })).toBeVisible()
  // the site's own record page is the one link allowed to carry the domain
  await expect(page.locator('a[href*="pagos-emcali"]:not([href^="/site/"])')).toHaveCount(0)
})
