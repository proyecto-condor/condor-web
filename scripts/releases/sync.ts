import { writeFile } from 'node:fs/promises'
import {
  readInstallers,
  RELEASE_SOURCES,
  type Platform,
} from '../../src/shared/downloads/rules/releases'

const installers = (
  await Promise.all(
    (Object.entries(RELEASE_SOURCES) as [Platform, string][]).map(
      async ([platform, repository]) => {
        const releases: unknown[] = []
        for (let page = 1; ; page++) {
          const response = await fetch(
            `https://api.github.com/repos/${repository}/releases?per_page=100&page=${page}`,
            {
              headers: {
                Accept: 'application/vnd.github+json',
                // CI sets it so shared runners don't hit the anonymous rate limit
                ...(process.env.GITHUB_TOKEN && {
                  Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
                }),
              },
              signal: AbortSignal.timeout(15000),
            },
          )
          if (!response.ok)
            throw new Error(`Cannot read ${repository} releases: HTTP ${response.status}`)
          const batch: unknown = await response.json()
          if (!Array.isArray(batch)) throw new Error(`Invalid releases response from ${repository}`)
          releases.push(...batch)
          if (batch.length < 100) break
        }
        return readInstallers(releases, platform)
      },
    ),
  )
).flat()
await writeFile(
  new URL('../../src/shared/downloads/installers.json', import.meta.url),
  `${JSON.stringify(installers, null, 2)}\n`,
)
console.log(`Prepared ${installers.length} installers from GitHub Releases`)
