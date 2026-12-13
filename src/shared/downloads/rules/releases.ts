export const RELEASE_SOURCES = {
  android: 'proyecto-condor/condor-apps',
  windows: 'proyecto-condor/condor-desktop',
} as const

export type Platform = keyof typeof RELEASE_SOURCES
export interface Installer {
  platform: Platform
  name: string
  version: string
  publishedAt: string
  size: number
  sha256: string
  url: string
}

function record(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error('Invalid GitHub release metadata')
  }
  return value as Record<string, unknown>
}

/** Only complete, uploaded installers from the latest stable release are offered. */
export function readInstallers(input: unknown, platform: Platform): Installer[] {
  if (!Array.isArray(input)) throw new Error('Expected a GitHub releases array')
  const releases = input.map(record).filter((r) => r.draft === false && r.prerelease === false)
  for (const release of releases) {
    if (
      typeof release.published_at !== 'string' ||
      !Number.isFinite(Date.parse(release.published_at))
    ) {
      throw new Error('Invalid release publication date')
    }
  }
  releases.sort((a, b) => Date.parse(String(b.published_at)) - Date.parse(String(a.published_at)))
  const release = releases[0]
  if (!release) return []
  if (typeof release.tag_name !== 'string' || !release.tag_name || !Array.isArray(release.assets)) {
    throw new Error('Invalid release metadata')
  }
  const extension = platform === 'android' ? '.apk' : '.msi'
  const prefix = `https://github.com/${RELEASE_SOURCES[platform]}/releases/download/`
  return release.assets
    .map(record)
    .filter((a) => typeof a.name === 'string' && a.name.endsWith(extension))
    .map((asset) => {
      if (
        asset.state !== 'uploaded' ||
        typeof asset.browser_download_url !== 'string' ||
        !asset.browser_download_url.startsWith(prefix) ||
        new URL(asset.browser_download_url).href !== asset.browser_download_url ||
        new URL(asset.browser_download_url).search !== '' ||
        new URL(asset.browser_download_url).hash !== '' ||
        typeof asset.size !== 'number' ||
        !Number.isSafeInteger(asset.size) ||
        asset.size <= 0 ||
        typeof asset.digest !== 'string' ||
        !/^sha256:[a-f0-9]{64}$/i.test(asset.digest)
      )
        throw new Error(`Installer metadata is incomplete: ${String(asset.name)}`)
      return {
        platform,
        name: String(asset.name),
        version: String(release.tag_name),
        publishedAt: String(release.published_at),
        size: asset.size,
        sha256: asset.digest.slice(7).toLowerCase(),
        url: asset.browser_download_url,
      }
    })
}

export function detectPlatform(userAgent: string): Platform | null {
  if (/Android/i.test(userAgent)) return 'android'
  if (/Windows NT/i.test(userAgent)) return 'windows'
  return null
}

export function primaryInstaller(
  installers: readonly Installer[],
  platform: Platform | null,
): Installer | null {
  const matches = installers.filter((installer) => installer.platform === platform)
  // Multiple architectures need an explicit choice on the downloads page.
  return matches.length === 1 ? matches[0]! : null
}
