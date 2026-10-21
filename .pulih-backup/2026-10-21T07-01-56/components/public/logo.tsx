// PLACEHOLDER: ganti dengan <img src="/logo.svg"> setelah file logo FKOS masuk ke /public.
export function Logo({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <span className={`inline-grid place-items-center rounded-full bg-kuning font-display font-bold text-forest-950 ${className}`} aria-hidden>
      F
    </span>
  )
}
