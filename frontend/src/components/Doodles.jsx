/** A hand-drawn arrow. Turn or flip it with CSS. */
export function Arrow({ className = '' }) {
  return (
    <svg className={`arrow ${className}`} viewBox="0 0 120 80" aria-hidden="true">
      <path d="M6 12C40 4 88 18 102 64M82 52l21 15 11-25" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
