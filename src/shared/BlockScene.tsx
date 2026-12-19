import { es } from '@/i18n/es'
import Logo from '@/ds/Logo'
import { brandOf } from './data/brands'
import { withBase } from './base'

type Sms = keyof typeof es.home.scenes.sms

/**
 * A phone where Cóndor stops a fake SMS: the message arrives (its link written defanged, as every malicious address
 * on the site), the link is tapped and Cóndor's block card pops up mid-screen (mid, not at the foot: the home crops the phone's bottom). `live` plays it as one CSS loop
 * (`--animate-scene-*` in `index.css`); otherwise it rests on the blocked state. Reduced motion rests too.
 */
export default function BlockScene({ sms, live = false }: { sms: Sms; live?: boolean }) {
  const t = es.home.scenes
  const m = t.sms[sms]
  const brand = brandOf(sms)
  const play = (name: string) => (live ? `${name} motion-reduce:animate-none` : '')
  return (
    <div className="relative aspect-[9/19] w-full rounded-[46px] bg-gradient-to-b from-white to-[#ececf0] p-[6px] shadow-[0_0_0_1px_rgba(0,0,0,.07),inset_0_0_0_1px_rgba(255,255,255,.9),0_30px_60px_-28px_rgba(0,0,0,.35)]">
      <div className="relative flex h-full flex-col overflow-hidden rounded-[40px] bg-white shadow-[0_0_0_1px_rgba(0,0,0,.06)]">
        <div className="absolute top-[1.6%] left-1/2 z-20 aspect-[7/2] w-[30%] -translate-x-1/2 rounded-full bg-ink" />

        <header className="flex flex-col items-center border-b border-black/[.06] bg-key pt-11 pb-3">
          <span className="grid h-11 w-11 place-items-center overflow-hidden rounded-full bg-white shadow-[0_0_0_1px_rgba(0,0,0,.06)]">
            <img
              src={withBase(brand.logo)}
              alt=""
              loading={live ? undefined : 'lazy'}
              className={
                brand.bleed ? 'h-full w-full object-cover' : 'h-[72%] w-[72%] object-contain'
              }
            />
          </span>
          <span className="mt-1.5 text-[12px] font-medium text-ink">{m.sender}</span>
        </header>

        <div className="flex-1 px-3.5 pt-4">
          <p className="text-center text-[10.5px] font-medium text-tertiary">{t.when}</p>
          <div
            className={`mt-2 max-w-[86%] rounded-[18px] rounded-bl-[6px] bg-[#e9e9eb] px-3.5 py-2.5 text-[13.5px] leading-[1.32] tracking-[-0.01em] break-words text-ink ${play('animate-scene-bubble')}`}
          >
            {m.message}{' '}
            <span
              className={`relative rounded-[4px] text-accent underline decoration-accent/40 underline-offset-2 ${play('animate-scene-link')}`}
            >
              {m.link}
              {live && (
                <span
                  aria-hidden
                  className="absolute top-1/2 left-1/2 -mt-5 -ml-5 h-10 w-10 animate-scene-tap rounded-full bg-ink/40 opacity-0 motion-reduce:hidden"
                />
              )}
            </span>
          </div>
        </div>

        <div
          aria-hidden
          className={`absolute inset-0 z-10 bg-black/25 ${play('animate-scene-veil')}`}
        />
        <div
          className={`absolute inset-x-3 top-[22%] z-10 flex flex-col items-center rounded-[26px] bg-white/95 px-5 pt-5 pb-5 text-center shadow-[0_0_0_1px_rgba(0,0,0,.05),0_24px_48px_-16px_rgba(0,0,0,.4)] backdrop-blur-xl ${play('animate-scene-sheet')}`}
        >
          <span className={`grid h-14 w-14 place-items-center ${play('animate-scene-shield')}`}>
            <svg viewBox="0 0 24 24" aria-hidden className="h-14 w-14 text-danger">
              <path
                d="M12 2.5 4.5 5.2v6c0 4.8 3.2 8.6 7.5 10.3 4.3-1.7 7.5-5.5 7.5-10.3v-6L12 2.5Z"
                fill="currentColor"
              />
              <path
                d="m9 9 6 6M15 9l-6 6"
                stroke="#fff"
                strokeWidth="2.2"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </span>
          <p className="mt-3 text-[19px] leading-tight font-bold tracking-[-0.02em] text-ink">
            {t.blocked}
          </p>
          <p className="mt-1 text-[13px] font-semibold text-danger-ink">
            {t.impersonates(brand.name)}
          </p>
          <p className="mt-2 text-[13px] leading-snug text-secondary">{t.why}</p>
          <span className="mt-4 flex items-center gap-1.5 text-[11px] font-medium text-tertiary">
            <Logo label={es.brand} className="h-4 w-auto text-tertiary" />
          </span>
        </div>
      </div>
    </div>
  )
}
