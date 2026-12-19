import { useEffect, useState } from 'react'
import { useCountry } from './country'
import { APPS } from './data/apps'
import { withBase } from './base'

/** How many icons a text asks for (its `{}`) */
const slotsIn = (lines: readonly string[]) => lines.join('').split('{}').length - 1

/**
 * One app icon set in the line like a word, full-bleed. When `tick` changes the next icon pops in, each slot a beat
 * after the previous one (`delay`).
 */
function AppSlot({ tick, slot, slots }: { tick: number; slot: number; slots: number }) {
  const apps = APPS[useCountry()]
  const app = apps[(tick * slots + slot) % apps.length]!
  return (
    <span className="relative mx-[0.16em] inline-block h-[0.8em] w-[0.8em] align-[-0.06em]">
      <img
        key={tick}
        src={withBase(app.icon)}
        alt=""
        style={{ animationDelay: `${slot * 140}ms` }}
        className="absolute inset-0 h-full w-full animate-tile-in rounded-[0.2em] object-cover shadow-[0_0_0_0.01em_rgba(0,0,0,.08),0_0.05em_0.14em_-0.04em_rgba(0,0,0,.35)] motion-reduce:animate-none"
      />
    </span>
  )
}

/**
 * A headline in the display serif with the official app icons of impersonated brands set between the words (its
 * `{}`, fewer than each country's `APPS` so the ones on screen differ), of the visitor's country, cycling (Mobbin-like). Starts on the same icons
 * prerendered and hydrated; the cycle begins after. Screen readers read `label`, the plain sentence.
 */
export default function IconHeadline({
  lines,
  label,
}: {
  lines: readonly string[]
  label: string
}) {
  const slots = slotsIn(lines)
  const [tick, setTick] = useState(0)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setTick((n) => n + 1), 2600)
    return () => clearInterval(id)
  }, [])
  return (
    <h1
      aria-label={label}
      className="text-center font-display text-[clamp(2.6rem,min(7.6vw,8.4vh),5.6rem)] leading-[1.04] tracking-[-0.035em] text-ink"
    >
      {lines.map((line, row) => {
        const before = slotsIn(lines.slice(0, row))
        return (
          <span key={row} aria-hidden className="block whitespace-nowrap">
            {line.split('{}').map((words, i) => (
              <span key={i}>
                {i > 0 && <AppSlot tick={tick} slot={before + i - 1} slots={slots} />}
                {words.trim()}
              </span>
            ))}
          </span>
        )
      })}
    </h1>
  )
}
