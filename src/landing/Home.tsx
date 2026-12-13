import { es } from '@/i18n/es'
import SoftPill from '@/ds/SoftPill'
import Nav from '@/shared/Nav'
import { LINKS } from '@/shared/paths'
import BlockScene from '@/shared/BlockScene'
import IconHeadline from '@/shared/IconHeadline'
import Stat from './Stat'
import { SCENES } from '@/shared/data/brands'
import { useCountry } from '@/shared/country'
import { SITE_STATS } from '@/shared/siteStats'

const PhoneGlyph = () => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden
    className="h-[18px] w-[18px] fill-none stroke-current stroke-[1.9]"
  >
    <rect x="6.5" y="2.5" width="11" height="19" rx="2.6" />
    <path d="M10.5 18.5h3" strokeLinecap="round" />
  </svg>
)

const BlockedGlyph = () => (
  <svg viewBox="0 0 24 24" className="h-8 w-8 text-danger">
    <path
      d="M12 2.5 4.5 5.2v6c0 4.8 3.2 8.6 7.5 10.3 4.3-1.7 7.5-5.5 7.5-10.3v-6L12 2.5Z"
      fill="currentColor"
    />
    <path d="m9.5 9.5 5 5m0-5-5 5" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
  </svg>
)

const SavedGlyph = () => (
  <svg viewBox="0 0 24 24" className="h-8 w-8 text-safe">
    <path
      d="M12 2.5 4.5 5.2v6c0 4.8 3.2 8.6 7.5 10.3 4.3-1.7 7.5-5.5 7.5-10.3v-6L12 2.5Z"
      fill="currentColor"
    />
    <path
      d="m8.8 12.2 2.3 2.3 4.2-4.6"
      stroke="#fff"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </svg>
)

const ComputerGlyph = () => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden
    className="h-[18px] w-[18px] fill-none stroke-current stroke-[1.9]"
  >
    <rect x="3" y="4" width="18" height="12" rx="2" />
    <path d="M8.5 20h7M12 16v4" strokeLinecap="round" />
  </svg>
)

/**
 * The home is one screen, no scroll (Wabi-like): the nav, the headline, one pill per kind of device, and the phone
 * where Cóndor stops a fake SMS rising from the bottom edge, with two more phones blurred behind it, floating. Little
 * on screen, all of it moving.
 */
export default function Home() {
  const t = es.home
  const scenes = SCENES[useCountry()]
  const rise = (ms: number) => ({ animationDelay: `${ms}ms` })
  return (
    <div className="flex h-dvh flex-col overflow-hidden">
      <Nav page="home" />
      <main className="relative flex min-h-0 flex-1 flex-col items-center px-5 pt-[clamp(0.5rem,4vh,3rem)]">
        <div style={rise(60)} className="animate-text-in motion-reduce:animate-none">
          <IconHeadline lines={t.lines} label={t.title} />
        </div>
        <div
          style={rise(260)}
          className="mt-[clamp(1.25rem,4vh,2.25rem)] flex animate-text-in flex-wrap items-center justify-center gap-3 motion-reduce:animate-none"
        >
          <SoftPill href={LINKS.appsReleases} icon={<PhoneGlyph />}>
            {t.phone}
          </SoftPill>
          <SoftPill href={LINKS.desktopReleases} icon={<ComputerGlyph />}>
            {t.computer}
          </SoftPill>
        </div>

        <Stat
          value={SITE_STATS.sites}
          label={t.stats.sites}
          glyph={<BlockedGlyph />}
          className="top-[60%] left-[max(1.5rem,calc(50%-26rem))] max-lg:hidden"
        />
        {/* Prevented frauds come from the apps' block reports; until those exist, the brands count stands in */}
        <Stat
          value={SITE_STATS.prevented ?? SITE_STATS.brands}
          label={SITE_STATS.prevented === undefined ? t.stats.brands : t.stats.prevented}
          glyph={<SavedGlyph />}
          delay={-3.5}
          className="top-[72%] right-[max(1.5rem,calc(50%-26rem))] max-lg:hidden"
        />
        <figure
          aria-label={t.scenes.label}
          style={rise(420)}
          className="relative mt-[clamp(1.5rem,5vh,3.5rem)] w-[min(74vw,300px,30dvh)] min-h-0 flex-1 animate-text-in motion-reduce:animate-none"
        >
          <div
            aria-hidden
            className="absolute top-[9%] right-[62%] w-[88%] animate-drift opacity-60 blur-[3px] motion-reduce:animate-none max-sm:hidden"
          >
            <div className="-rotate-6">
              <BlockScene sms={scenes.left} />
            </div>
          </div>
          <div
            aria-hidden
            className="absolute top-[9%] left-[62%] w-[88%] animate-drift opacity-60 blur-[3px] [animation-delay:-3.5s] motion-reduce:animate-none max-sm:hidden"
          >
            <div className="rotate-6">
              <BlockScene sms={scenes.right} />
            </div>
          </div>
          <div className="relative">
            <BlockScene sms={scenes.live} live />
          </div>
        </figure>
      </main>
    </div>
  )
}
