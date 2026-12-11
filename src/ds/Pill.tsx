import type { ReactNode } from 'react'
import Arrow from './Arrow'

type Size = 'sm' | 'md' | 'lg'

/**
 * The primary action: a dark pill that, hovered, lifts with a soft shadow while a sheen sweeps across it and an arrow
 * slides in after the label (same size: nothing around it moves). `sm` = the nav's, `lg` = a hero's.
 */
export function InkPill({
  children,
  href,
  size = 'md',
}: {
  children: ReactNode
  href: string
  size?: Size
}) {
  const sm = size === 'sm'
  const lg = size === 'lg'
  return (
    <a
      href={href}
      className={`group/pill relative isolate inline-flex items-center overflow-hidden rounded-full bg-ink tracking-[-0.01em] text-white outline-none transition-[background-color,transform,box-shadow] duration-500 ease-spring hover:-translate-y-0.5 hover:bg-black hover:shadow-[0_14px_30px_-14px_rgba(0,0,0,.55)] focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-2 active:translate-y-0 active:scale-[.97] ${
        sm
          ? 'h-9 px-4 text-[14px] font-medium'
          : lg
            ? 'h-12 px-6 text-[16px] font-semibold sm:h-14 sm:px-8 sm:text-[18px]'
            : 'h-12 px-6 text-[16px] font-medium'
      }`}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 -left-1/2 -z-10 w-1/2 -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-[translate,opacity] duration-[900ms] ease-apple group-hover/pill:translate-x-[420%] group-hover/pill:opacity-100 motion-reduce:hidden"
      />
      <span
        className={`transition-transform duration-500 ease-spring ${sm ? 'group-hover/pill:-translate-x-1.5' : 'group-hover/pill:-translate-x-2'}`}
      >
        {children}
      </span>
      <Arrow
        className={`absolute -translate-x-1.5 opacity-0 transition-[opacity,translate] duration-500 ease-spring group-hover/pill:translate-x-0 group-hover/pill:opacity-100 ${
          sm ? 'right-2 h-3.5 w-3.5' : lg ? 'right-4 h-[18px] w-[18px]' : 'right-3.5 h-4 w-4'
        }`}
      />
    </a>
  )
}
