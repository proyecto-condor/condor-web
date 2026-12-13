import { useSyncExternalStore } from 'react'
import { InkPill } from '@/ds/Pill'
import { es } from '@/i18n/es'
import { installers } from '@/shared/downloads/catalog'
import { detectPlatform, primaryInstaller } from '@/shared/downloads/rules/releases'
import { PATHS } from '@/shared/paths'

const subscribe = () => () => {}
const getPlatform = () => detectPlatform(navigator.userAgent)
const serverPlatform = () => null

export default function DownloadAction() {
  const platform = useSyncExternalStore(subscribe, getPlatform, serverPlatform)
  const installer = primaryInstaller(installers, platform)
  const t = es.downloads
  return (
    <div className="flex flex-col items-center gap-3">
      <InkPill href={installer?.url ?? PATHS.downloads}>
        {installer ? t.downloadFor[installer.platform] : t.seeDownloads}
      </InkPill>
      {installer && (
        <a className="text-[14px] text-ink-soft underline" href={PATHS.downloads}>
          {t.details}
        </a>
      )}
    </div>
  )
}
