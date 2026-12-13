import { Prop, PropList } from '@/ds/Props'
import { es } from '@/i18n/es'
import IconHero from '@/shared/IconHero'

/** `/privacy` (WC-3): what leaves the device and what doesn't */
export default function PrivacyPage() {
  const t = es.privacyPage
  return (
    <>
      <IconHero lines={t.lines} label={t.title} line={t.line} />
      <section
        style={{ animationDelay: '560ms' }}
        className="mx-auto mt-14 w-full max-w-[760px] animate-text-in px-5 motion-reduce:animate-none"
      >
        <PropList>
          {t.rows.map((row) => (
            <Prop key={row.label} label={row.label}>
              {row.text}
            </Prop>
          ))}
        </PropList>
      </section>
    </>
  )
}
