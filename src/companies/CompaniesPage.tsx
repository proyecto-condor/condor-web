import SoftPill from '@/ds/SoftPill'
import { es } from '@/i18n/es'
import IconHeadline from '@/shared/IconHeadline'
import { LINKS } from '@/shared/paths'
import { SITE_STATS } from '@/shared/siteStats'
import type { ReactNode } from 'react'
import Figure from './Figure'

const Glyph = ({ children }: { children: ReactNode }) => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden
    className="h-[18px] w-[18px] fill-none stroke-current stroke-[1.9] [stroke-linecap:round] [stroke-linejoin:round]"
  >
    {children}
  </svg>
)

/**
 * `/companies`: what brands and providers can use today, all of it from the open data, as equal choices (the home's
 * voice)
 */
export default function CompaniesPage() {
  const t = es.companiesPage
  const stats = es.home.stats
  const rise = (ms: number) => ({ animationDelay: `${ms}ms` })
  const opening = 'animate-text-in motion-reduce:animate-none'
  return (
    <>
      <header className="flex flex-col items-center px-5 pt-[clamp(2.5rem,7vh,4.5rem)] text-center">
        <div style={rise(60)} className={opening}>
          <IconHeadline lines={t.lines} label={t.title} />
        </div>
        <p
          style={rise(240)}
          className={`mt-5 max-w-[34rem] text-[clamp(1.0625rem,1.6vw,1.375rem)] leading-[1.4] tracking-[-0.015em] text-balance text-ink-soft ${opening}`}
        >
          {t.line}
        </p>
        <div style={rise(380)} className={`mt-9 flex flex-wrap justify-center gap-3 ${opening}`}>
          <SoftPill
            href={LINKS.blocklist}
            icon={
              <Glyph>
                <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM6 6l12 12" />
              </Glyph>
            }
          >
            {t.blocklist}
          </SoftPill>
          <SoftPill
            href={LINKS.records}
            icon={
              <Glyph>
                <path d="M6 3h8l4 4v14H6V3Zm8 0v4h4M9 12h6M9 16h6" />
              </Glyph>
            }
          >
            {t.records}
          </SoftPill>
          <SoftPill
            href={LINKS.brandFiles}
            icon={
              <Glyph>
                <path d="M12 3 5 5.5v6c0 4.4 3 7.8 7 9.5 4-1.7 7-5.1 7-9.5v-6L12 3Zm-3 9 2 2 4-4" />
              </Glyph>
            }
          >
            {t.brand}
          </SoftPill>
        </div>
      </header>

      <section
        style={rise(520)}
        className={`mx-auto mt-[clamp(3.5rem,10vh,6rem)] grid w-full max-w-[560px] grid-cols-2 divide-x divide-black/[.06] px-5 ${opening}`}
      >
        <Figure value={SITE_STATS.sites} label={stats.sites} />
        <Figure value={SITE_STATS.brands} label={stats.brands} />
      </section>

      <p className="mt-[clamp(3rem,8vh,4.5rem)] px-5 text-center text-[14px] text-tertiary">
        {t.alerts}
      </p>
    </>
  )
}
