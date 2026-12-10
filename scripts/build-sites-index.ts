import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { assertDefanged, buildSiteIndex, type SourceThreat } from '../app/features/search/rules/build-index';
import { defang, normalizeDomain } from '../app/features/search/rules/normalize-query';

const SOURCE =
  process.env.CONDOR_THREATS_JSON ??
  resolve(process.cwd(), '../condor-datos/exports/threats.json');
const TARGET = process.env.CONDOR_SITES_INDEX ?? resolve(process.cwd(), 'app/features/search/data/sites.json');

async function main(): Promise<void> {
  const raw = JSON.parse(await readFile(SOURCE, 'utf8')) as SourceThreat[] | { threats: SourceThreat[] };
  const threats = Array.isArray(raw) ? raw : raw.threats;
  const index = buildSiteIndex(threats, normalizeDomain, defang);

  assertDefanged(index);
  await writeFile(TARGET, `${JSON.stringify(index, null, 2)}\n`, 'utf8');

  const down = index.filter((entry) => entry.status === 'down').length;
  console.log(`Wrote ${index.length} sites (${down} down) to ${TARGET}`);
}

await main();
