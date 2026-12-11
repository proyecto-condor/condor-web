/**
 * A state as a dot + word in its meaning color (DESIGN.md › Color: never a chip with a background). `pulse` makes the
 * dot breathe, for the one thing on screen that must be noticed.
 */
const TONE = {
  danger: 'text-danger-ink',
  muted: 'text-secondary',
  safe: 'text-safe-ink',
  unknown: 'text-secondary',
} as const

const DOT = {
  danger: 'bg-danger text-danger',
  muted: 'bg-muted text-muted',
  safe: 'bg-safe text-safe',
  unknown: 'bg-faint text-faint',
} as const

export type Tone = keyof typeof TONE

export default function StatusLine({
  tone,
  children,
  pulse = false,
}: {
  tone: Tone
  children: string
  pulse?: boolean
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-[15px] font-semibold tracking-[-0.01em] ${TONE[tone]}`}
    >
      <span
        aria-hidden
        className={`h-2.5 w-2.5 rounded-full ${DOT[tone]} ${pulse ? 'animate-pulse-dot' : ''}`}
      />
      {children}
    </span>
  )
}
