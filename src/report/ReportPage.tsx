import { es } from '@/i18n/es'
import Defanged from '@/ds/Defanged'
import { PageHero } from '@/ds/Headline'
import { InkPill } from '@/ds/Pill'
import { Prop, PropList } from '@/ds/Props'
import SoftPill from '@/ds/SoftPill'
import { defang } from '@/shared/defang'
import { LINKS, QUERY } from '@/shared/paths'
import { useQueryParam } from '@/shared/useQueryParam'

/**
 * `/report`: until the backend's report form exists, a report goes to the open data's issue template. `?link=` (the
 * search's "Reportar este sitio") shows what's being reported, always defanged; it arrives right after hydration,
 * since the page is prerendered without it.
 */
export default function ReportPage() {
  const t = es.reportPage
  const raw = useQueryParam(QUERY.report)?.trim()
  const link = raw ? defang(raw) : null
  return (
    <>
      <PageHero title={t.title} line={t.line} compact>
        <div
          style={{ animationDelay: '560ms' }}
          className="mt-10 flex animate-text-in flex-col items-center gap-4 motion-reduce:animate-none"
        >
          <InkPill size="lg" href={LINKS.reportIssue}>
            {t.cta}
          </InkPill>
          <p className="text-[14px] text-tertiary">{t.privacy}</p>
        </div>
      </PageHero>
      {link && (
        <section className="mx-auto mt-14 w-full max-w-[760px] px-5">
          <PropList>
            <Prop label={t.site}>
              <Defanged value={link} label={es.site.defangedNote} />
            </Prop>
          </PropList>
        </section>
      )}
      <section className="mx-auto mt-16 flex flex-col items-center gap-4 px-5 text-center">
        <p className="text-[17px] leading-[1.45] text-ink-soft">{t.scammed}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <SoftPill href={LINKS.complaintColombia}>{t.complaintColombia}</SoftPill>
          <SoftPill href={LINKS.complaintEcuador}>{t.complaintEcuador}</SoftPill>
        </div>
      </section>
    </>
  )
}
