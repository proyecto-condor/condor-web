/**
 * A malicious address, defanged (`hxxps://fake-bank[.]com`): monospace text that is never a link and isn't selected
 * by a stray tap. `label` names it for screen readers.
 */
export default function Defanged({ value, label }: { value: string; label: string }) {
  return (
    <span
      className="font-mono text-[14px] break-all text-ink select-none"
      aria-label={`${label}: ${value}`}
    >
      {value}
    </span>
  )
}
