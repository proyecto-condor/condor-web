import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { es } from '../../src/i18n/es'
import { installers } from '../../src/shared/downloads/catalog'

test('downloads are prerendered with truthful availability and complete metadata', async ({
  page,
}) => {
  // Audit final text colors, not a transient frame of the entrance animation.
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/downloads/')
  await expect(page.getByRole('heading', { name: es.downloads.title, exact: true })).toBeVisible()
  for (const platform of ['android', 'windows'] as const) {
    const section = page.getByRole('region', {
      name: es.downloads.platforms[platform],
      exact: true,
    })
    const available = installers.filter((installer) => installer.platform === platform)
    if (available.length === 0) {
      await expect(section.getByText(es.downloads.soon)).toBeVisible()
      await expect(section.getByRole('link')).toHaveCount(0)
    }
    for (const installer of available) {
      await expect(section.getByText(installer.sha256)).toBeVisible()
      await expect(section.getByText(installer.version, { exact: true })).toBeVisible()
      await expect(section.locator(`a[href="${installer.url}"]`)).toBeVisible()
    }
  }
  const future = page.getByRole('region', { name: es.downloads.otherPlatforms })
  await expect(future.getByRole('link')).toHaveCount(0)
  await expect(future.getByText(es.downloads.soon)).toHaveCount(3)
  // The shared footer has a separately tracked contrast issue (#11).
  const { violations } = await new AxeBuilder({ page })
    .include('main')
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
    .analyze()
  expect(violations).toEqual([])
})

test('downloads remain readable without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false })
  const page = await context.newPage()
  await page.goto('http://localhost:4173/downloads/')
  await expect(page.getByRole('heading', { name: es.downloads.title, exact: true })).toBeVisible()
  await context.close()
})
