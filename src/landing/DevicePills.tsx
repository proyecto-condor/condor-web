import { useSyncExternalStore } from 'react'
import SoftPill from '@/ds/SoftPill'
import { es } from '@/i18n/es'
import { installers } from '@/shared/downloads/catalog'
import { detectPlatform, primaryInstaller } from '@/shared/downloads/rules/releases'
import { withBase } from '@/shared/base'
import { PATHS } from '@/shared/paths'

const Glyph = ({ children }: { children: React.ReactNode }) => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden
    className="h-[18px] w-[18px] fill-none stroke-current stroke-[1.9]"
  >
    {children}
  </svg>
)

const PhoneGlyph = () => (
  <Glyph>
    <rect x="6.5" y="2.5" width="11" height="19" rx="2.6" />
    <path d="M10.5 18.5h3" strokeLinecap="round" />
  </Glyph>
)

const ComputerGlyph = () => (
  <Glyph>
    <rect x="3" y="4" width="18" height="12" rx="2" />
    <path d="M8.5 20h7M12 16v4" strokeLinecap="round" />
  </Glyph>
)

const subscribe = () => () => {}
const getPlatform = () => detectPlatform(navigator.userAgent)
// The prerender and the first hydrated render have no device: both pills open /downloads
const getServerPlatform = () => null

/** One equal pill per kind of device; the visitor's own opens its installer directly once there is exactly one (WD-1) */
export default function DevicePills() {
  const detected = useSyncExternalStore(subscribe, getPlatform, getServerPlatform)
  const t = es.home
  return (
    <>
      {(
        [
          ['android', t.phone, <PhoneGlyph key="android" />],
          ['windows', t.computer, <ComputerGlyph key="windows" />],
        ] as const
      ).map(([platform, label, icon]) => (
        <SoftPill
          key={platform}
          href={
            (platform === detected && primaryInstaller(installers, platform)?.url) ||
            withBase(PATHS.downloads)
          }
          icon={icon}
        >
          {label}
        </SoftPill>
      ))}
    </>
  )
}
