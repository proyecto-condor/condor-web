import type { ReactNode } from 'react'

/** A big tight headline, one line per item; `words` makes each word rise in after the one before */
function Lines({ lines, words }: { lines: readonly string[]; words: boolean }) {
  let w = 0
  return lines.map((row, i) => (
    <span key={i} className="block">
      {words
        ? row.split(' ').map((word, k, all) => (
            <span
              key={k}
              style={{ animationDelay: `${80 + w++ * 70}ms` }}
              className="inline-block animate-text-in motion-reduce:animate-none"
            >
              {word}
              {k < all.length - 1 && ' '}
            </span>
          ))
        : row}
    </span>
  ))
}

/**
 * The top of a page: no eyebrow, a big tight headline whose words rise in, its line under it, then whatever the page
 * puts below (a search, the two buttons). `compact` = less room above, for pages whose content should come up sooner.
 */
export function PageHero({
  title,
  line,
  compact = false,
  serif = false,
  children,
}: {
  title: readonly string[]
  line: string
  compact?: boolean
  /** The home's display serif, for pages that present Cóndor */
  serif?: boolean
  children?: ReactNode
}) {
  return (
    <header
      className={`flex flex-col items-center px-5 text-center ${compact ? 'pt-[clamp(2.5rem,7vh,4.5rem)]' : 'pt-[clamp(4.5rem,13vh,9rem)]'}`}
    >
      <h1
        className={`text-balance text-ink ${serif ? 'font-display text-[clamp(2.6rem,min(7.6vw,8.4vh),5.6rem)] leading-[1.04] tracking-[-0.035em]' : 'text-[clamp(2.25rem,min(6vw,8vh),4.5rem)] leading-[1] font-semibold tracking-[-0.045em]'}`}
      >
        <Lines lines={title} words />
      </h1>
      <p
        style={{ animationDelay: '420ms' }}
        className="mt-5 max-w-[36rem] animate-text-in text-[clamp(1.0625rem,1.6vw,1.375rem)] leading-[1.4] tracking-[-0.015em] text-ink-soft motion-reduce:animate-none"
      >
        {line}
      </p>
      {children}
    </header>
  )
}
