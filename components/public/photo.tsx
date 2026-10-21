// Foto pengurus. Kalau belum ada foto, tampil siluet berwarna (warna departemen) supaya kartu tetap rapi.
// Pakai <img> biasa supaya URL Supabase Storage maupun /public bisa langsung jalan tanpa atur next.config.
export function Photo({ src, name, color = "#1F7A4D", tint = "#DDEFD8", className = "" }: {
  src: string | null; name: string | null; color?: string; tint?: string; className?: string
}) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className={`photo ${className}`} src={src} alt={name ? `Foto ${name}` : "Foto pengurus"} loading="lazy" decoding="async" />
  }
  return (
    <div className={`photo ph-none ${className}`} style={{ background: tint }} role="img" aria-label={name ? `Foto ${name} belum tersedia` : "Foto belum tersedia"}>
      <svg viewBox="0 0 120 160" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
        <circle cx="60" cy="62" r="26" fill={color} opacity=".85" />
        <path d="M14 160c2-34 20-54 46-54s44 20 46 54z" fill={color} opacity=".85" />
      </svg>
    </div>
  )
}
