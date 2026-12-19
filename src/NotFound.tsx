import { es } from '@/i18n/es'
import { PageHero } from '@/ds/Headline'
import { InkPill } from '@/ds/Pill'
import { withBase } from '@/shared/base'
import { PATHS } from '@/shared/paths'

export default function NotFound() {
  const t = es.notFound
  return (
    <PageHero title={t.title} line={t.line}>
      <div className="mt-10">
        <InkPill size="lg" href={withBase(PATHS.home)}>
          {t.home}
        </InkPill>
      </div>
    </PageHero>
  )
}
