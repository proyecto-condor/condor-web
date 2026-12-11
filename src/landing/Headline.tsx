import { useEffect, useState } from 'react'
import { es } from '@/i18n/es'
import { BRANDS } from './data/brands'

/**
 * Each impersonated brand takes the "a" of "fraude" in turn: its real mark pops in on a white tile and a red ✕ stamps
 * it, then the next. Starts on the first brand both prerendered and hydrated; the cycle begins after.
 */
function FraudTile() {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setI((n) => (n + 1) % BRANDS.length), 2400)
    return () => clearInterval(id)
  }, [])
  const brand = BRANDS[i] ?? BRANDS[0]!
  return (
    <span
      key={i}
      className="relative mx-[0.03em] inline-grid h-[0.7em] w-[0.7em] animate-tile-in place-items-center rounded-[0.19em] bg-white align-[-0.02em] shadow-[0_0_0_0.012em_rgba(0,0,0,.08),0_0.06em_0.16em_-0.04em_rgba(0,0,0,.3)] motion-reduce:animate-none"
    >
      <img src={brand.logo} alt="" className="h-[78%] w-[78%] object-contain" />
      <svg
        viewBox="0 0 24 24"
        className="absolute -right-[0.14em] -bottom-[0.12em] h-[0.36em] w-[0.36em] animate-stamp motion-reduce:animate-none"
      >
        <circle cx="12" cy="12" r="11" fill="var(--color-danger)" stroke="#fff" strokeWidth="2" />
        <path d="m8 8 8 8M16 8l-8 8" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
    </span>
  )
}

/**
 * "Un mundo sin fraude", where the "a" of "fraude" is played by the brand fraud impersonates, stamped out. Screen
 * readers read the plain sentence.
 */
export default function Headline() {
  return (
    <h1
      aria-label={es.home.title}
      className="text-center font-display text-[clamp(2.9rem,min(8.5vw,10vh),6rem)] leading-[1.02] tracking-[-0.035em] text-ink"
    >
      <span aria-hidden className="block">
        Un mundo
      </span>
      <span aria-hidden className="block">
        sin fr
        <FraudTile />
        ude
      </span>
    </h1>
  )
}
