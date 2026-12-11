import { PageHero } from '@/ds/Headline'
import { InkPill } from '@/ds/Pill'
import { Prop, PropList } from '@/ds/Props'
import { es } from '@/i18n/es'
import { LINKS } from '@/shared/paths'

/** `/companies`: what brands and providers can use today, all of it from the open data */
export default function CompaniesPage() {
  const t = es.companiesPage
  const links = [
    [t.rows.records, LINKS.records],
    [t.rows.brand, LINKS.brandFiles],
  ] as const
  return (
    <>
      <PageHero title={t.title} line={t.line} compact>
        <div
          style={{ animationDelay: '560ms' }}
          className="mt-10 animate-text-in motion-reduce:animate-none"
        >
          <InkPill size="lg" href={LINKS.blocklist}>
            {t.cta}
          </InkPill>
        </div>
      </PageHero>
      <section className="mx-auto mt-14 w-full max-w-[760px] px-5">
        <PropList>
          {links.map(([row, href]) => (
            <Prop key={href} label={row.label}>
              <a href={href} className="text-accent hover:underline">
                {row.link}
              </a>
            </Prop>
          ))}
          <Prop label={t.rows.alerts.label}>{t.rows.alerts.value}</Prop>
        </PropList>
      </section>
    </>
  )
}
