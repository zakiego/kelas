import { Link } from "@tanstack/react-router"

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <rect x="1" y="1" width="22" height="22" rx="7" fill="currentColor" />
      <path
        d="M6 17.5h4v-4h4v-4h3"
        fill="none"
        stroke="var(--background)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="17.6" cy="6.4" r="1.9" fill="var(--ok)" />
    </svg>
  )
}

export function Brand() {
  return (
    <Link
      to="/"
      className="inline-flex items-center gap-2 text-sm font-semibold"
    >
      <BrandMark className="size-[1.375rem] text-foreground" />
      Kelas
    </Link>
  )
}
