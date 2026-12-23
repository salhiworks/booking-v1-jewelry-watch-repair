/** The mark: a fine ring with one ruby dot at twelve. Decorative: the business name beside it is the real label. */
export function BrandMark({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <circle cx="20" cy="22" r="14.5" fill="none" stroke="rgb(var(--ink))" strokeWidth="1.6" />
      <circle cx="20" cy="22" r="11" fill="none" stroke="rgb(var(--ink) / 0.35)" strokeWidth="0.8" />
      <circle cx="20" cy="7.5" r="4.4" fill="rgb(var(--primary))" />
    </svg>
  )
}
