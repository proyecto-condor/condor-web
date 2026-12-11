import { useId } from 'react'

/** Proyecto Cóndor's app-icon mark (`public/logo.svg`), inline so it paints with the page */
export default function Logo({ className = '' }: { className?: string }) {
  const id = useId()
  const [tile, hi, lo, deep] = ['tile', 'hi', 'lo', 'deep'].map((name) => `${id}${name}`)
  return (
    <svg viewBox="0 0 120 120" aria-hidden className={className}>
      <defs>
        <linearGradient id={tile} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2b2b2e" />
          <stop offset="1" stopColor="#151517" />
        </linearGradient>
        <linearGradient id={hi} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F59792" />
          <stop offset="1" stopColor="#E4484A" />
        </linearGradient>
        <linearGradient id={lo} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E9524F" />
          <stop offset="1" stopColor="#C21F26" />
        </linearGradient>
        <linearGradient id={deep} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#B8232A" />
          <stop offset="1" stopColor="#8E151B" />
        </linearGradient>
      </defs>
      <rect
        x="1"
        y="1"
        width="118"
        height="118"
        rx="28"
        fill={`url(#${tile})`}
        stroke="#fff"
        strokeOpacity=".09"
      />
      <path d="M40 34 Q48 24 58 30 Q62 24 66 32 L60 36 Z" fill={`url(#${deep})`} />
      <circle cx="54" cy="52" r="20" fill={`url(#${hi})`} />
      <path
        d="M68 40 L86 46 Q96 50 94 62 Q93 66 90 66 Q90 58 84 57 L70 60 Z"
        fill={`url(#${lo})`}
      />
      <circle cx="60" cy="46" r="3.4" fill="#18181a" />
      <rect x="32" y="76" width="48" height="12" rx="6" fill="#F4E9E6" />
    </svg>
  )
}
