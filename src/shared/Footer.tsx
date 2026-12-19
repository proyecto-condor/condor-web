import { es } from '@/i18n/es'
import Logo from '@/ds/Logo'
import { useCountryPath } from './country'
import { withBase } from './base'
import { LINKS, PATHS } from './paths'

const YEAR = new Date().getFullYear()

/**
 * Talkia's footer: dark, and a wide soft arc lifts into it from the white page as it scrolls into view. The mark and the
 * slogan beside three columns of links, a hairline with the year and the privacy promise, and the name, giant and a
 * hair lighter than the ground, bleeding off the bottom.
 */
export default function Footer() {
  const t = es.footer
  const n = es.nav
  const to = useCountryPath()
  const head = 'text-[13px] font-semibold tracking-[-0.01em] text-white'
  const link =
    'self-start rounded-md text-[15px] tracking-[-0.01em] text-night-text outline-none transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white/30'
  const columns = [
    [
      t.product,
      [
        [withBase(PATHS.search), n.search],
        [withBase(to(PATHS.report)), n.report],
        [withBase(to(PATHS.companies)), n.companies],
        [withBase(PATHS.downloads), es.downloads.title],
      ],
    ],
    [t.data, [[LINKS.openData, t.openData]]],
    [
      t.project,
      [
        [withBase(PATHS.howItWorks), t.howItWorks],
        [withBase(to(PATHS.learn)), t.learn],
        [withBase(PATHS.privacy), t.privacyLink],
        [LINKS.code, t.code],
        [LINKS.security, t.security],
      ],
    ],
  ] as const

  return (
    <footer className="relative mt-[clamp(3rem,8vw,7.5rem)] overflow-hidden bg-night text-white">
      <svg
        aria-hidden
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="absolute bottom-[calc(100%-1px)] left-0 block h-[clamp(3rem,8vw,7.5rem)] w-full unfold-on-scroll origin-bottom"
      >
        <path
          d="M0 120 C 300 18 600 0 720 0 C 840 0 1140 18 1440 120 L 1440 121 L 0 121 Z"
          className="fill-night"
        />
      </svg>
      <div className="mx-auto w-full max-w-[1200px] px-5 pt-16 md:px-10 md:pt-24">
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-[1.6fr_1fr_1fr_1fr] md:gap-8">
          <div className="col-span-2 md:col-span-1">
            <Logo className="h-10 w-auto text-white" />
            <p className="mt-5 text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.05] font-semibold tracking-[-0.035em] text-white">
              {es.slogan}
            </p>
          </div>
          {columns.map(([title, links]) => (
            <nav key={title} aria-label={title} className="flex flex-col gap-3.5">
              <p className={head}>{title}</p>
              {links.map(([href, label]) => (
                <a key={href} href={href} className={link}>
                  {label}
                </a>
              ))}
            </nav>
          ))}
        </div>
        <div className="mt-16 flex flex-col gap-2 border-t border-white/10 py-6 text-[13px] text-night-dim sm:flex-row sm:items-center sm:justify-between md:mt-24">
          <span>{t.rights(YEAR)}</span>
          <span>{t.privacy}</span>
        </div>
      </div>
      <div className="mx-auto max-w-[1200px] px-5 md:px-10">
        <Logo mono className="-mb-[2%] h-auto w-full text-white/[.07]" />
      </div>
    </footer>
  )
}
