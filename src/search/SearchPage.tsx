import { useEffect, useState, type FormEvent } from 'react'
import { es } from '@/i18n/es'
import Arrow from '@/ds/Arrow'
import { PageHero } from '@/ds/Headline'
import { InkPill } from '@/ds/Pill'
import SearchBar from '@/ds/SearchBar'
import { withBase } from '@/shared/base'
import { PATHS, QUERY } from '@/shared/paths'
import { useQueryParam } from '@/shared/useQueryParam'
import Verdict from './components/Verdict'
import SiteProps from './components/SiteProps'
import { hasSitePage, lookupSite, type SiteIndexEntry } from './rules/build-index'
import { defang } from '@/shared/defang'
import { extractDomains } from './rules/normalize-query'
import { searchVerdict, type Verdict as VerdictRule } from './rules/verdict'

interface Result {
  domains: string[]
  entry: SiteIndexEntry | null
  verdict: VerdictRule
}

/** The index is a chunk of its own, fetched on the first search: the page itself stays light */
const loadIndex = () =>
  import('./data/sites.json').then((m) => m.default as unknown as SiteIndexEntry[])

async function check(text: string): Promise<Result> {
  const domains = extractDomains(text)
  const entry = domains.length === 0 ? null : lookupSite(await loadIndex(), domains)
  return { domains, entry, verdict: searchVerdict(domains, entry) }
}

/**
 * `/search` (WS-1…WS-3): the headline, the search, and the answer under it as a document. `?q=` (the home's search
 * submits here) runs on arrival; each search writes its text back to the URL, so a result can be shared.
 */
export default function SearchPage() {
  const t = es.searchPage
  const initial = useQueryParam(QUERY.search)
  /** What the visitor typed; until they type, the `?q=` they arrived with */
  const [typed, setQuery] = useState<string | null>(null)
  const query = typed ?? initial ?? ''
  const [result, setResult] = useState<Result | null>(null)
  /** Each answer animates in once, not on every keystroke */
  const [runs, setRuns] = useState(0)

  const run = (text: string) => {
    void check(text).then((next) => {
      setResult(next)
      setRuns((n) => n + 1)
    })
  }

  useEffect(() => {
    if (initial?.trim()) run(initial)
  }, [initial])

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // From the box and not from state: text typed before the page hydrated never reached it
    const text = String(new FormData(e.currentTarget).get(QUERY.search) ?? '')
    setQuery(text)
    const url = new URL(location.href)
    url.searchParams.set(QUERY.search, text)
    history.replaceState(null, '', url)
    run(text)
  }

  const domain = result?.entry?.domain ?? result?.domains[0] ?? null
  const reportHref =
    result?.domains[0] === undefined
      ? withBase(PATHS.report)
      : `${withBase(PATHS.report)}?${QUERY.report}=${encodeURIComponent(defang(result.domains[0]))}`

  return (
    <>
      <PageHero title={t.title} line={t.line} compact>
        <search
          style={{ animationDelay: '560ms' }}
          className="mt-10 w-full max-w-[40rem] animate-text-in motion-reduce:animate-none"
        >
          <form onSubmit={submit}>
            <SearchBar
              name={QUERY.search}
              value={query}
              onChange={setQuery}
              label={es.search.label}
              clearLabel={es.search.clear}
            />
          </form>
        </search>
      </PageHero>

      {result && (
        <section
          key={runs}
          className="mx-auto mt-14 w-full max-w-[760px] animate-text-in px-5 motion-reduce:animate-none"
        >
          {/* the domain is shown defanged-safe: plain text, never a link */}
          <Verdict verdict={result.verdict} domain={domain === null ? null : defang(domain)} />
          {result.entry && hasSitePage(result.entry) && (
            <>
              <SiteProps entry={result.entry} />
              <a
                href={withBase(PATHS.site(result.entry.domain))}
                className="group mt-6 inline-flex items-center gap-1 rounded-md text-[15px] font-medium text-accent outline-none hover:underline focus-visible:ring-2 focus-visible:ring-accent/40"
              >
                {t.seeSite}
                <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </>
          )}
          {result.verdict.showReportCta && (
            <div className="mt-8">
              <InkPill href={reportHref}>{t.reportCta}</InkPill>
            </div>
          )}
        </section>
      )}
    </>
  )
}
