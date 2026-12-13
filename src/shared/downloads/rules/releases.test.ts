import { describe, expect, it } from 'vitest'
import { detectPlatform, primaryInstaller, readInstallers } from './releases'

const asset = {
  name: 'condor.apk',
  state: 'uploaded',
  size: 1234567,
  browser_download_url:
    'https://github.com/proyecto-condor/condor-apps/releases/download/v1/condor.apk',
  digest: `sha256:${'a'.repeat(64)}`,
}
const release = {
  draft: false,
  prerelease: false,
  tag_name: 'v1',
  published_at: '2026-12-01T00:00:00Z',
  assets: [asset],
}

describe('release catalog', () => {
  it('exposes all required metadata from uploaded installers', () => {
    expect(readInstallers([release], 'android')).toEqual([
      {
        platform: 'android',
        name: 'condor.apk',
        version: 'v1',
        publishedAt: release.published_at,
        size: asset.size,
        url: asset.browser_download_url,
        sha256: 'a'.repeat(64),
      },
    ])
  })
  it('does not offer draft, prerelease or nonexistent downloads', () => {
    expect(readInstallers([], 'android')).toEqual([])
    expect(
      readInstallers(
        [
          { ...release, draft: true },
          { ...release, prerelease: true },
        ],
        'android',
      ),
    ).toEqual([])
  })
  it('selects the latest stable release regardless of input order, without falling back to old binaries', () => {
    expect(
      readInstallers(
        [release, { ...release, published_at: '2026-12-02T00:00:00Z', assets: [] }],
        'android',
      ),
    ).toEqual([])
  })
  it.each([
    { digest: null },
    { digest: 'sha256:bad' },
    { size: 0 },
    { state: 'new' },
    { browser_download_url: 'https://example.com/condor.apk' },
    {
      browser_download_url:
        'https://github.com/proyecto-condor/condor-apps.evil/releases/download/v1/condor.apk',
    },
  ])('rejects incomplete or foreign installer metadata: %j', (change) => {
    expect(() =>
      readInstallers([{ ...release, assets: [{ ...asset, ...change }] }], 'android'),
    ).toThrow()
  })
  it('fails on malformed responses and dates instead of silently hiding downloads', () => {
    expect(() => readInstallers({ message: 'rate limited' }, 'android')).toThrow()
    expect(() => readInstallers([{ ...release, published_at: 'invalid' }], 'android')).toThrow()
  })
  it('reads Windows MSI assets from the desktop repository', () => {
    expect(
      readInstallers(
        [
          {
            ...release,
            assets: [
              {
                ...asset,
                name: 'condor.msi',
                browser_download_url:
                  'https://github.com/proyecto-condor/condor-desktop/releases/download/v1/condor.msi',
              },
            ],
          },
        ],
        'windows',
      )[0]?.platform,
    ).toBe('windows')
  })
})

describe('home installer selection', () => {
  it.each([
    ['Mozilla/5.0 (Linux; Android 13)', 'android'],
    ['Mozilla/5.0 (Windows NT 10.0; Win64; x64)', 'windows'],
    ['Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)', null],
    ['Mozilla/5.0 (Macintosh; Intel Mac OS X)', null],
    ['', null],
  ])('recognizes %s without choosing a different platform', (ua, expected) => {
    expect(detectPlatform(ua)).toBe(expected)
  })
  it('links directly only when there is exactly one matching installer', () => {
    const installers = readInstallers([release], 'android')
    expect(primaryInstaller(installers, 'android')).toEqual(installers[0])
    expect(primaryInstaller(installers, 'windows')).toBeNull()
    expect(primaryInstaller(installers, null)).toBeNull()
    expect(primaryInstaller([...installers, ...installers], 'android')).toBeNull()
  })
})
