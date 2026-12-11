import { es } from '@/i18n/es'
import Verdict from './components/Verdict'
import SiteProps from './components/SiteProps'
import type { SiteIndexEntry } from './rules/build-index'
import { defang } from '@/shared/defang'
import { offersCorrection, verdictFor } from './rules/verdict'

/** `/site/<domain>`: the verdict and every field of the record, as one document */
export default function SitePage({ entry }: { entry: SiteIndexEntry }) {
  return (
    <article className="mx-auto w-full max-w-[760px] px-5 pt-[clamp(2.5rem,7vh,4.5rem)]">
      <Verdict verdict={verdictFor(entry)} domain={defang(entry.domain)} heading="h1" />
      <SiteProps entry={entry} full />
      {offersCorrection(entry) && (
        <p className="mt-6 text-[14px] text-tertiary">{es.site.correction}</p>
      )}
    </article>
  )
}
