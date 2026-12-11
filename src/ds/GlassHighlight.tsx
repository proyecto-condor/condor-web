/** Specular highlight layer; the parent needs `relative`/`absolute` and a radius. */
export default function GlassHighlight({ className = '' }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute inset-0 rounded-[inherit] bg-[linear-gradient(140deg,rgba(255,255,255,.7),rgba(255,255,255,0)_45%,rgba(255,255,255,.25))] ${className}`}
    />
  )
}
