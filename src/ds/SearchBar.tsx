import { useEffect, useRef } from 'react'

/**
 * The site's search, Talkia's capsule: a white field with a hairline and a soft shadow (its border darkens on focus,
 * no glow), a large magnifier, a clear button while typing and the "/" key hint (pressing "/" anywhere focuses it);
 * Esc clears. `lg` under a headline, `md` in a bar. Inside a `<form>`, Enter submits it.
 */
export default function SearchBar({
  value,
  onChange,
  label,
  clearLabel,
  name,
  size = 'lg',
  className = '',
}: {
  value: string
  onChange: (value: string) => void
  /** Accessible name and placeholder */
  label: string
  clearLabel: string
  /** The query parameter it submits as */
  name?: string
  size?: 'md' | 'lg'
  className?: string
}) {
  const input = useRef<HTMLInputElement>(null)
  const lg = size === 'lg'
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement
      if (e.key !== '/' || el.closest('input, textarea, [contenteditable]')) return
      e.preventDefault()
      input.current?.focus()
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [])
  return (
    <label
      className={`flex w-full items-center rounded-full bg-white text-left shadow-[0_0_0_1px_rgba(0,0,0,.09),0_24px_50px_-30px_rgba(0,0,0,.35)] transition-shadow duration-300 focus-within:shadow-[0_0_0_1.5px_rgba(0,0,0,.55),0_24px_50px_-26px_rgba(0,0,0,.4)] ${
        lg ? 'h-16 gap-3.5 pr-4 pl-6' : 'h-12 gap-2.5 pr-2.5 pl-4'
      } ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden
        className={`shrink-0 fill-none stroke-tertiary stroke-[2.25] ${lg ? 'h-[22px] w-[22px]' : 'h-[18px] w-[18px]'}`}
        strokeLinecap="round"
      >
        <circle cx="11" cy="11" r="6.5" />
        <path d="M16 16l4.5 4.5" />
      </svg>
      <input
        ref={input}
        type="search"
        name={name}
        enterKeyHint="search"
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.key === 'Escape' && onChange('')}
        placeholder={label}
        aria-label={label}
        className={`h-full min-w-0 flex-1 bg-transparent tracking-[-0.015em] text-ink outline-none placeholder:text-tertiary [&::-webkit-search-cancel-button]:hidden ${
          lg ? 'text-[17px] sm:text-[19px]' : 'text-[16px]'
        }`}
      />
      {value ? (
        <button
          type="button"
          aria-label={clearLabel}
          onClick={() => {
            onChange('')
            input.current?.focus()
          }}
          className="grid h-7 w-7 shrink-0 cursor-pointer place-items-center rounded-full bg-control text-secondary transition hover:bg-control-hover"
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden
            className="h-3.5 w-3.5 fill-none stroke-current stroke-[2.6]"
          >
            <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
          </svg>
        </button>
      ) : (
        <kbd className="hidden h-7 min-w-7 shrink-0 place-items-center rounded-md bg-key px-2 font-sans text-[13px] font-medium text-tertiary md:grid">
          /
        </kbd>
      )}
    </label>
  )
}
