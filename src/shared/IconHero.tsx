import type { ReactNode } from 'react'
import IconHeadline from './IconHeadline'

const opening = 'animate-text-in motion-reduce:animate-none'

/** The top of a page that presents Cóndor, in the home's voice: the icon headline and its line */
export default function IconHero({
  lines,
  label,
  line,
  children,
}: {
  lines: readonly string[]
  label: string
  line: string
  children?: ReactNode
}) {
  return (
    <header className="flex flex-col items-center px-5 pt-[clamp(2.5rem,7vh,4.5rem)] text-center">
      <div style={{ animationDelay: '60ms' }} className={opening}>
        <IconHeadline lines={lines} label={label} />
      </div>
      <p
        style={{ animationDelay: '240ms' }}
        className={`mt-5 max-w-[34rem] text-[clamp(1.0625rem,1.6vw,1.375rem)] leading-[1.4] tracking-[-0.015em] text-balance text-ink-soft ${opening}`}
      >
        {line}
      </p>
      {children}
    </header>
  )
}
