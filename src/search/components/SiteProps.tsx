import { es } from '@/i18n/es'
import Defanged from '@/ds/Defanged'
import { Prop, PropList } from '@/ds/Props'
import type { SiteIndexEntry } from '../rules/build-index'
import { channelLabel, dataTargetedLabel } from '../rules/field-labels'

const date = new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'long', year: 'numeric' })

/** `2026-11-22` → "22 de noviembre de 2026" (dates in words, never dd/mm/yyyy) */
function longDate(iso: string): string {
  const parsed = new Date(`${iso}T12:00:00Z`)
  return Number.isNaN(parsed.getTime()) ? iso : date.format(parsed)
}

/**
 * What the open data says about a site, as property rows. `full` = the site page (every field); otherwise the
 * search's short version: who it impersonates, since when, how it arrives, what it asks for, the source.
 */
export default function SiteProps({
  entry,
  full = false,
}: {
  entry: SiteIndexEntry
  full?: boolean
}) {
  const p = es.site.props
  const s = es.site
  const notReported = es.fields.notReported
  return (
    <PropList className="mt-8">
      <Prop label={p.site}>
        <Defanged value={entry.indicatorDefanged} label={s.defangedNote} />
      </Prop>
      <Prop label={p.brand}>{entry.brandName ?? notReported}</Prop>
      {full && <Prop label={p.type}>{s.type[entry.type]}</Prop>}
      {full && <Prop label={p.country}>{s.country[entry.country]}</Prop>}
      <Prop label={p.firstSeen}>{longDate(entry.firstSeen)}</Prop>
      {full && <Prop label={p.reportedAt}>{longDate(entry.reportedAt)}</Prop>}
      <Prop label={p.channel}>{channelLabel(entry.channel)}</Prop>
      <Prop label={p.asks}>{dataTargetedLabel(entry.dataTargeted)}</Prop>
      {(full || entry.lure !== null) && <Prop label={p.lure}>{entry.lure ?? notReported}</Prop>}
      {entry.sourceUrls.length > 0 && (
        <Prop label={p.sources}>
          <ul className="flex flex-col gap-1">
            {entry.sourceUrls.map((url) => (
              <li key={url}>
                {/* only https sources reach the index (build-index); never the reported site */}
                <a
                  href={url}
                  rel="noopener nofollow noreferrer"
                  target="_blank"
                  className="break-all text-accent hover:underline"
                >
                  {new URL(url).hostname.replace(/^www\./, '')}
                </a>
              </li>
            ))}
          </ul>
        </Prop>
      )}
      {full && (
        <Prop label={p.id}>
          <span className="font-mono text-[14px] text-secondary">{entry.id}</span>
        </Prop>
      )}
    </PropList>
  )
}
