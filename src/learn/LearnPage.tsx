import Defanged from '@/ds/Defanged'
import { PageHero } from '@/ds/Headline'
import { Prop, PropList } from '@/ds/Props'
import { es } from '@/i18n/es'
import { useCountry, type Country } from '@/shared/country'
import { defang } from '@/shared/defang'
import { EXAMPLES } from './examples'

type Guide = (typeof es.learnPage.guides)[number]

/** The case of the visitor's country; a guide without one there shows the other country's, naming it */
function RealCase({ guide }: { guide: Guide }) {
  const t = es.learnPage
  const own = useCountry()
  const country: Country = EXAMPLES[guide.id][own] ? own : own === 'CO' ? 'EC' : 'CO'
  const example = EXAMPLES[guide.id][country]
  const text = (guide.cases as Partial<Record<Country, string>>)[country]
  if (!example || !text) return null
  return (
    <Prop label={country === own ? t.labels.case : t.labels.caseIn[country]}>
      <p>{text}</p>
      <p className="mt-1">
        <Defanged value={defang(example.domain)} label={es.site.defangedNote} />
      </p>
      <a
        href={example.source}
        rel="noopener nofollow noreferrer"
        target="_blank"
        className="text-[14px] text-accent hover:underline"
      >
        {t.labels.source}
        {': '}
        {new URL(example.source).hostname.replace(/^www\./, '')}
      </a>
    </Prop>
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
        className="mx-auto mt-14 flex w-full max-w-[760px] animate-text-in flex-col gap-14 px-5 motion-reduce:animate-none"
      >
        {t.guides.map((guide) => (
          <section key={guide.id} aria-labelledby={guide.id}>
            <h2
              id={guide.id}
              className="mb-4 text-[clamp(1.75rem,4vw,2.5rem)] font-bold tracking-[-0.03em]"
            >
              {guide.title}
            </h2>
            <PropList>
              <Prop label={t.labels.arrives}>{guide.arrives}</Prop>
              <Prop label={t.labels.sign}>{guide.sign}</Prop>
              <Prop label={t.labels.action}>{guide.action}</Prop>
              <RealCase guide={guide} />
            </PropList>
          </section>
        ))}
      </div>
    </>
  )
}
