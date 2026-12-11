import { useEffect, useState } from 'react'
import { es } from '@/i18n/es'
import { APPS } from './data/brands'

/** How many lines (and icons) the headline has; `APPS.length` must not divide by it so the three always differ */
const SLOTS = 3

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
 * "Un mundo sin fraude para todos", three lines with the official app icon of an impersonated brand between the two
 * words of each, cycling (Mobbin-like). Starts on the same icons prerendered and hydrated; the cycle begins after.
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
      {es.home.lines.map(([before, after], slot) => (
        <span key={slot} aria-hidden className="block whitespace-nowrap">
          {before}
          <AppSlot tick={tick} slot={slot} />
          {after}
        </span>
      ))}
    </h1>
  )
}
