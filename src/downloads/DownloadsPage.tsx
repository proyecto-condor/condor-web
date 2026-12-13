import { PageHero } from '@/ds/Headline'
import { InkPill } from '@/ds/Pill'
import { Prop, PropList } from '@/ds/Props'
import { es } from '@/i18n/es'
import { installers } from '@/shared/downloads/catalog'

export default function DownloadsPage() {
  const t = es.downloads
  return (
    <>
      <PageHero title={[t.title]} line={t.line} compact />
      <div className="mx-auto mt-12 w-full max-w-[760px] px-5">
        {(['android', 'windows'] as const).map((platform) => {
          const available = installers.filter((installer) => installer.platform === platform)
          return (
            <section
              key={platform}
              aria-labelledby={`platform-${platform}`}
              className="border-t border-black/[.06] py-8"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h2 id={`platform-${platform}`} className="text-2xl font-semibold tracking-tight">
                  {t.platforms[platform]}
                </h2>
                {available.length === 0 && (
                  <span className="text-[15px] text-ink-soft">{t.soon}</span>
                )}
              </div>
              {available.map((installer) => (
                <div key={installer.url} className="mt-6">
                  <h3 className="break-all text-lg font-medium">{installer.name}</h3>
                  <PropList className="my-5">
                    <Prop label={t.version}>{installer.version}</Prop>
                    <Prop label={t.date}>
                      {new Intl.DateTimeFormat('es-CO', {
                        dateStyle: 'long',
                        timeZone: 'UTC',
                      }).format(new Date(installer.publishedAt))}
                    </Prop>
                    <Prop label={t.size}>
                      {t.megabytes(
                        new Intl.NumberFormat('es-CO', { maximumFractionDigits: 1 }).format(
                          installer.size / 1_000_000,
                        ),
                      )}
                    </Prop>
                    <Prop label={t.hash}>
                      <span className="font-mono break-all">{installer.sha256}</span>
                    </Prop>
                  </PropList>
                  <InkPill href={installer.url}>{t.downloadFor[platform]}</InkPill>
                </div>
              ))}
              {available.length > 0 && (
                <details className="mt-6">
                  <summary className="cursor-pointer py-3 font-medium">{t.install}</summary>
                  <ol className="list-decimal space-y-3 pl-6 text-ink-soft">
                    {t.steps[platform].map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </details>
              )}
            </section>
          )
        })}
        <section aria-labelledby="future-platforms" className="border-t border-black/[.06] py-8">
          <h2 id="future-platforms" className="text-xl font-semibold">
            {t.otherPlatforms}
          </h2>
          <ul className="mt-5 space-y-4">
            {t.future.map((platform) => (
              <li key={platform} className="flex justify-between gap-4">
                <span>{platform}</span>
                <span className="text-ink-soft">{t.soon}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  )
}
