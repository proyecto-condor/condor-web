import type { CSSProperties } from 'react'

/** A real count, big, climbing to its value (`.count-up`), its words under it */
export default function Figure({ value, label }: { value: number; label: string }) {
  return (
    <p className="flex flex-col items-center px-4 text-center">
      <span
        aria-hidden
        style={{ '--num': value } as CSSProperties}
        className="count-up animate-count-up text-[clamp(2.75rem,8vw,4.5rem)] leading-none font-semibold tracking-[-0.045em] text-ink tabular-nums motion-reduce:animate-none"
      />
      <span className="sr-only">{value} </span>
      <span className="mt-2 text-[14px] text-tertiary">{label}</span>
    </p>
  )
}
