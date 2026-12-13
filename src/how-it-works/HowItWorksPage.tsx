import { PageHero } from '@/ds/Headline'
import { Prop, PropList } from '@/ds/Props'
import SoftPill from '@/ds/SoftPill'
import { es } from '@/i18n/es'
import BlockScene from '@/shared/BlockScene'
import { useCountry } from '@/shared/country'
import { SCENES } from '@/shared/data/brands'
import { LINKS } from '@/shared/paths'

/** `/how-it-works` (WC-1): the block shown on a phone, the steps before it as rows beside */
export default function HowItWorksPage() {
  const t = es.howItWorksPage
  const scenes = SCENES[useCountry()]
  return (
    <>
      <PageHero title={t.title} line={t.line} compact serif />
      <section
        style={{ animationDelay: '560ms' }}
        className="mx-auto mt-14 grid w-full max-w-[760px] animate-text-in items-center gap-12 px-5 motion-reduce:animate-none md:grid-cols-[240px_1fr]"
      >
        <figure aria-label={es.home.scenes.label} className="mx-auto w-full max-w-[240px]">
          <BlockScene sms={scenes.live} live />
        </figure>
        <div>
          <PropList>
            {t.steps.map((step) => (
              <Prop key={step.label} label={step.label}>
                {step.text}
              </Prop>
            ))}
          </PropList>
          <div className="mt-10 flex justify-center">
            <SoftPill href={LINKS.falsePositive}>{t.correct}</SoftPill>
          </div>
        </div>
      </section>
    </>
  )
}
