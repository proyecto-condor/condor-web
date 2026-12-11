import { useEffect, useState } from 'react'
import { es } from '@/i18n/es'
import { APPS } from './data/brands'

/** Icons in the headline (the `{}` of `es.home.lines`); fewer than `APPS.length` so the ones on screen always differ */
const SLOTS = es.home.lines.join('').split('{}').length - 1

/**
 * One app icon set in the line like a word, full-bleed. When `tick` changes the next icon pops in, each slot a beat
 * after the previous one (`delay`).
 */
function AppSlot({ tick, slot }: { tick: number; slot: number }) {
  const app = APPS[(tick * SLOTS + slot) % APPS.length]!
  return (
    <span className="relative mx-[0.16em] inline-block h-[0.8em] w-[0.8em] align-[-0.06em]">
      <img
        key={tick}
        src={app.icon}
        alt=""
        style={{ animationDelay: `${slot * 140}ms` }}
        className="absolute inset-0 h-full w-full animate-tile-in rounded-[0.2em] object-cover shadow-[0_0_0_0.01em_rgba(0,0,0,.08),0_0.05em_0.14em_-0.04em_rgba(0,0,0,.35)] motion-reduce:animate-none"
      />
    </span>
  )
}

/**
 * "Un mundo sin fraude" in two lines with the official app icons of impersonated brands set between the words,
 * cycling (Mobbin-like). Starts on the same icons prerendered and hydrated; the cycle begins after.
 * Screen readers read the plain sentence.
 */
export default function Headline() {
  const [tick, setTick] = useState(0)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setTick((n) => n + 1), 2600)
    return () => clearInterval(id)
  }, [])
  return (
    <h1
      aria-label={es.home.title}
      className="text-center font-display text-[clamp(2.6rem,min(7.6vw,8.4vh),5.6rem)] leading-[1.04] tracking-[-0.035em] text-ink"
    >
      {es.home.lines.map((line, row) => {
        const before = es.home.lines.slice(0, row).join('').split('{}').length - 1
        return (
          <span key={row} aria-hidden className="block whitespace-nowrap">
            {line.split('{}').map((words, i) => (
              <span key={i}>
                {i > 0 && <AppSlot tick={tick} slot={before + i - 1} />}
                {words.trim()}
              </span>
            ))}
          </span>
        )
      })}
    </h1>
  )
}
