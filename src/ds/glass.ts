/**
 * Apple-style liquid glass: blur + saturation, rim light, specular highlight.
 * Use sparingly — floating chrome (nav, tab bar), controls over photos, transient popovers.
 */
export const GLASS = {
  /** over photos / dark surfaces (white content) */
  dark: 'border border-white/45 bg-black/15 text-white backdrop-blur-xl backdrop-saturate-[1.8] shadow-[inset_0_1px_1px_rgba(255,255,255,.9),inset_0_-1px_2px_rgba(0,0,0,.08),0_6px_16px_-4px_rgba(0,0,0,.18)]',
  /** over white surfaces (dark content) */
  light:
    'border border-black/[.06] bg-neutral-900/[.04] text-neutral-600 backdrop-blur-xl backdrop-saturate-[1.8] shadow-[inset_0_1px_1px_rgba(255,255,255,1),inset_0_-1px_2px_rgba(0,0,0,.06),0_4px_12px_-4px_rgba(0,0,0,.15)]',
  /** floating chrome over scrolling content: frosted white that stays legible over anything */
  chrome:
    'border border-white/70 bg-white/60 text-[#1d1d1f] backdrop-blur-2xl backdrop-saturate-[1.8] shadow-[inset_0_1px_1px_rgba(255,255,255,1),inset_0_-1px_1px_rgba(0,0,0,.04),0_8px_28px_-10px_rgba(0,0,0,.22),0_0_0_.5px_rgba(0,0,0,.06)]',
} as const
