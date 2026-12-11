import { es } from '@/i18n/es'
import Logo from '@/ds/Logo'
import SoftPill from '@/ds/SoftPill'
import { LINKS, PATHS } from './paths'

export type NavPage = 'home' | 'search' | 'report' | null

/**
 * The top bar, quiet: the mark and the name on the left; on the right the open data as gray text and the search as a
 * white pill (the one thing anyone can do here today).
 */
export default function Nav({ page }: { page: NavPage }) {
  const t = es.nav
  return (
    <header className="relative z-40 shrink-0">
      <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between gap-4 px-5 md:h-20 md:px-10">
        <a
          href={PATHS.home}
          aria-label={es.brandFull}
          aria-current={page === 'home' ? 'page' : undefined}
          className="flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-black/20"
        >
          <Logo className="h-8 w-8 animate-logo-in" />
          <span className="text-[19px] font-semibold tracking-[-0.03em] text-ink">{es.brand}</span>
        </a>
        <nav aria-label={t.menu} className="flex items-center gap-6">
          <a
            href={LINKS.openData}
            className="hidden rounded-md text-[14px] font-medium text-secondary outline-none transition-colors hover:text-ink focus-visible:ring-2 focus-visible:ring-black/20 sm:inline"
          >
            {t.openData}
          </a>
          {page !== 'search' && (
            <SoftPill size="sm" href={PATHS.search}>
              {t.search}
            </SoftPill>
          )}
        </nav>
      </div>
    </header>
  )
}
