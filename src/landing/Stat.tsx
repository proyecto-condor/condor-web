import type { CSSProperties, ReactNode } from 'react'
import GlassHighlight from '@/ds/GlassHighlight'

/**
 * A figure floating beside the phones: a glyph, the number counting up (CSS, `.count-up`) and its words. The number
 * is also in the text for readers and for browsers without `@property` it just lands on its value.
 */
export default function Stat({
  value,
  label,
  glyph,
  className = '',
  delay = 0,
}: {
  value: number
  label: string
  glyph: ReactNode
  className?: string
  delay?: number
}) {
  return (
    <div
      style={{ animationDelay: `${delay}s` }}
      className={`absolute z-20 animate-drift motion-reduce:animate-none ${className}`}
    >
      <p className="relative flex items-center gap-3 overflow-hidden rounded-[26px] border border-white/80 bg-white/30 py-3.5 pr-6 pl-4 shadow-[inset_0_1px_1px_rgba(255,255,255,1),inset_0_-1px_1px_rgba(0,0,0,.05),inset_0_0_18px_rgba(255,255,255,.55),0_0_0_.5px_rgba(0,0,0,.08),0_20px_44px_-20px_rgba(0,0,0,.35)] backdrop-blur-[14px] backdrop-saturate-[1.9]">
        <GlassHighlight />
        <span aria-hidden className="relative shrink-0">
          {glyph}
        </span>
        <span className="relative flex flex-col">
          <span
            aria-hidden
            style={{ '--num': value } as CSSProperties}
            className="count-up animate-count-up text-[28px] leading-none font-semibold tracking-[-0.03em] text-ink tabular-nums motion-reduce:animate-none"
          />
          <span className="sr-only">{value} </span>
          <span className="mt-1 text-[13px] font-medium text-secondary">{label}</span>
        </span>
      </p>
    </div>
  )
}
