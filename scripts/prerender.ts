import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import type { PageMeta } from '../src/shared/meta'

// Static first (ADR 0002): every page is written as HTML at build time, then hydrated. Runs after the client build
// (`dist/`) and the SSR build of `src/entry-server.tsx` (`dist-ssr/`), which it removes when done.

const DIST = resolve('dist')
const SSR = resolve('dist-ssr')

/** `src/entry-server.tsx`, as built */
interface Server {
  pages(): { path: string; data: Record<string, unknown> }[]
  render(path: string, data: Record<string, unknown>): Promise<{ meta: PageMeta; html: string }>
}

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** JSON inside a `<script>`: `<` escaped so no value can close the tag */
const scriptJson = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c')

function head(meta: PageMeta): string {
  const tags = [
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    `<meta property="og:type" content="website" />`,
  ]
  if (meta.jsonLd)
    tags.push(`<script type="application/ld+json">${scriptJson(meta.jsonLd)}</script>`)
  return tags.join('\n    ')
}

function target(path: string): string {
  if (path === '/404') return join(DIST, '404.html')
  return join(DIST, path, 'index.html')
}

async function main() {
  const template = await readFile(join(DIST, 'index.html'), 'utf8')
  const server = (await import(pathToFileURL(join(SSR, 'entry-server.js')).href)) as Server

  const pages = server.pages()
  for (const { path, data } of pages) {
    const { meta, html } = await server.render(path, data)
    const page = template
      .replace(/<title>.*<\/title>/, `<title>${escapeHtml(meta.title)}</title>`)
      .replace('<!--head-->', head(meta))
      .replace('<!--app-->', html)
      .replace(
        '<!--data-->',
        Object.keys(data).length > 0
          ? `<script type="application/json" id="page-data">${scriptJson(data)}</script>`
          : '',
      )
    const file = target(path)
    await mkdir(dirname(file), { recursive: true })
    await writeFile(file, page, 'utf8')
  }

  await rm(SSR, { recursive: true, force: true })
  console.log(`Prerendered ${pages.length} pages to ${DIST}`)
}

await main()
