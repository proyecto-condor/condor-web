import { PageHero } from '@/ds/Headline'
import StatusLine from '@/ds/StatusLine'
import { es } from '@/i18n/es'
import { useCountry, type Country } from '@/shared/country'
import { defang } from '@/shared/defang'
import { EXAMPLES } from './examples'

type Guide = (typeof es.learnPage.guides)[number]

/**
 * One scam, laid out like a site's verdict (`search/components/Verdict`): the kind as dot + word, the address of a real
 * case as the title, what happened and what to do. Without a case in the visitor's country, the sign takes its place.
 */
function GuideEntry({ guide }: { guide: Guide }) {
  const country = useCountry()
  const example = EXAMPLES[guide.id][country]
  const happened = (guide.cases as Partial<Record<Country, string>>)[country]
  return (
    <section aria-labelledby={guide.id} className="border-t border-black/[.06] py-10">
      <h2 id={guide.id}>
        <StatusLine tone="danger">{guide.title}</StatusLine>
      </h2>
      {example && (
        <p className="mt-3 text-[clamp(1.5rem,3.5vw,2rem)] leading-[1.15] font-bold tracking-[-0.03em] break-all text-ink select-none">
          {defang(example.domain)}
        </p>
      )}
      <p className="mt-2 text-[17px] leading-[1.45] tracking-[-0.01em] text-ink-soft">
        {happened ?? ('sign' in guide ? guide.sign : null)}
      </p>
      <p className="mt-1 text-[17px] leading-[1.45] font-semibold tracking-[-0.01em] text-ink">
        {guide.action}
      </p>
      {example && (
        <a
          href={example.source}
          rel="noopener nofollow noreferrer"
          target="_blank"
          className="mt-3 inline-block text-[14px] text-accent hover:underline"
        >
          {es.learnPage.source}
          {': '}
          {new URL(example.source).hostname.replace(/^www\./, '')}
        </a>
      )}
    </section>
  )
}

/** `/learn` (WC-2): five short guides, each with a real case from the open data */
export default function LearnPage() {
  const t = es.learnPage
  return (
    <>
      <PageHero title={t.title} line={t.line} compact serif />
      <div
        style={{ animationDelay: '560ms' }}
        className="mx-auto mt-14 w-full max-w-[760px] animate-text-in px-5 motion-reduce:animate-none"
      >
        {t.guides.map((guide) => (
          <GuideEntry key={guide.id} guide={guide} />
        ))}
      </div>
    </>
  )
}
