import type { ReactNode } from 'react'

/** A document's properties: label on the left, value on the right, a hairline between rows; no box around them */
export function PropList({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return <dl className={`border-t border-black/[.06] ${className}`}>{children}</dl>
}

export function Prop({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5 border-b border-black/[.06] py-3 sm:flex-row sm:gap-4">
      <dt className="shrink-0 text-[14px] text-tertiary sm:w-[136px] sm:pt-px">{label}</dt>
      <dd className="m-0 min-w-0 text-[15px] leading-6 tracking-[-0.01em] break-words text-ink">
        {children}
      </dd>
    </div>
  )
}
