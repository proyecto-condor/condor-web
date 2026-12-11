import type { ReactNode } from 'react'

/**
 * A white pill floating on a soft shadow, an icon before its label; hovered it lifts a little. Several side by side
 * read as equal choices (none is the "primary" one).
 */
export default function SoftPill({
  href,
  icon,
  children,
  size = 'md',
}: {
  href: string
  icon?: ReactNode
  children: ReactNode
  size?: 'sm' | 'md'
}) {
  return (
    <a
      href={href}
      className={`inline-flex items-center gap-2 rounded-full bg-white font-medium tracking-[-0.01em] text-ink shadow-[0_0_0_1px_rgba(0,0,0,.05),0_1px_2px_rgba(0,0,0,.05),0_10px_24px_-10px_rgba(0,0,0,.25)] outline-none transition-[translate,box-shadow] duration-300 ease-spring hover:-translate-y-0.5 hover:shadow-[0_0_0_1px_rgba(0,0,0,.06),0_2px_4px_rgba(0,0,0,.05),0_16px_32px_-12px_rgba(0,0,0,.3)] focus-visible:ring-2 focus-visible:ring-accent/50 active:translate-y-0 active:scale-[.98] ${
        size === 'sm' ? 'h-10 px-5 text-[14px]' : 'h-12 px-6 text-[15px] sm:h-[52px] sm:px-7'
      }`}
    >
      {icon}
      {children}
    </a>
  )
}
