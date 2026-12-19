import { es } from '@/i18n/es'
import Logo from '@/ds/Logo'
import SoftPill from '@/ds/SoftPill'
import { useCountryPath } from './country'
import { withBase } from './base'
import { PATHS } from './paths'

export type NavPage = 'home' | 'search' | 'report' | 'companies' | null

/**
 * The top bar, quiet: the mark and the name on the left; on the right the companies page as gray text and the search
 * as a white pill (the one thing anyone can do here today).
 */
export default function Nav({ page }: { page: NavPage }) {
  const t = es.nav
  const to = useCountryPath()
  return (
    <header className="relative z-40 shrink-0">
      <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between gap-4 px-5 md:h-20 md:px-10">
        <a
          href={withBase(to(PATHS.home))}
          aria-label={es.brandFull}
          aria-current={page === 'home' ? 'page' : undefined}
          className="flex items-center rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-black/20"
        >
          <Logo className="h-[30px] w-auto animate-logo-in text-ink md:h-[34px]" />
        </a>
        <nav aria-label={t.menu} className="flex items-center gap-6">
          <a
            href={withBase(to(PATHS.companies))}
            aria-current={page === 'companies' ? 'page' : undefined}
            className="rounded-md text-[14px] font-medium text-secondary outline-none transition-colors hover:text-ink focus-visible:ring-2 focus-visible:ring-black/20"
          >
            {t.companies}
          </a>
          {page !== 'search' && (
            <SoftPill size="sm" href={withBase(PATHS.search)}>
              {t.search}
            </SoftPill>
          )}
        </nav>
      </div>
    </header>
  )
}
