import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { defang } from '../src/shared/defang'
import {
  assertDefanged,
  buildSiteIndex,
  siteStats,
  type SourceThreat,
} from '../src/search/rules/build-index'
import { normalizeDomain } from '../src/search/rules/normalize-query'

// The search index and the home's counts come from the same export and change together: written in one run.

const SOURCE =
  process.env.CONDOR_THREATS_JSON ?? resolve(process.cwd(), '../condor-datos/exports/threats.json')
const INDEX = resolve(process.cwd(), 'src/search/data/sites.json')
const STATS = resolve(process.cwd(), 'src/shared/data/site-stats.json')

async function main(): Promise<void> {
  const raw = JSON.parse(await readFile(SOURCE, 'utf8')) as
    | SourceThreat[]
    | { threats: SourceThreat[] }
  const threats = Array.isArray(raw) ? raw : raw.threats
  const index = buildSiteIndex(threats, normalizeDomain, defang)

  assertDefanged(index)
  await writeFile(INDEX, `${JSON.stringify(index, null, 2)}\n`, 'utf8')
  await writeFile(STATS, `${JSON.stringify(siteStats(index), null, 2)}\n`, 'utf8')

  const down = index.filter((entry) => entry.status === 'down').length
  console.log(`Wrote ${index.length} sites (${down} down) to ${INDEX}`)
}

await main()
