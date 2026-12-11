import { es } from '@/i18n/es'
import StatusLine from '@/ds/StatusLine'
import type { Verdict as VerdictRule } from '../rules/verdict'

/**
 * The answer, as a document opens (DESIGN.md › Detail): the state as a dot + word (it breathes when it's fraud: the
 * one thing on screen that must be noticed), the domain as the big title, and one line of what to do.
 */
export default function Verdict({
  verdict,
  domain,
  heading: Heading = 'h2',
}: {
  verdict: VerdictRule
  domain: string | null
  heading?: 'h1' | 'h2'
}) {
  const copy = es.verdict[verdict.kind]
  return (
    <output className="block">
      <StatusLine tone={verdict.tone} pulse={verdict.tone === 'danger'}>
        {copy.label}
      </StatusLine>
      {domain !== null && (
        <Heading className="mt-3 text-[clamp(1.75rem,4vw,2.5rem)] leading-[1.1] font-bold tracking-[-0.03em] break-all text-ink">
          {domain}
        </Heading>
      )}
      <p className="mt-2 text-[17px] leading-[1.45] tracking-[-0.01em] text-ink-soft">
        {copy.detail}
      </p>
    </output>
  )
}
