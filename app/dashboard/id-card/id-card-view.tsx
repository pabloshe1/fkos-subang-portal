"use client"
import { QRCodeSVG } from "qrcode.react"

export function IdCard({ profile }: { profile: any }) {
  const displayName = profile?.nickname || profile?.full_name || "Pengurus"
  const deptLabel = profile?.department_slug?.toUpperCase() || "FKOS SUBANG"
  const position = profile?.position_title || "Pengurus"
  const school = profile?.school || "-"
  const nisn = profile?.nisn || "-"
  const qrPayload = profile?.qr_token ? `fkos://checkin/${profile.qr_token}` : `fkos://member/${nisn}`

  return (
    <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#0E3B2A] via-[#143422] to-[#0a2d20] p-1 shadow-2xl ring-1 ring-white/10">
      <div className="rounded-[22px] bg-[#0F241A] p-6 text-white">
        {/* Header strip */}
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F2B705] font-display text-base font-extrabold text-[#0E3B2A]">FK</div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#F2B705]">FKOS Subang</p>
              <p className="text-[10px] text-emerald-100/60">Generasi 9 · 2024/2025</p>
            </div>
          </div>
          <span className="rounded-full bg-[#F2B705]/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-[#F2B705]">{deptLabel}</span>
        </div>

        {/* Body: foto + info */}
        <div className="flex gap-4">
          <div className="h-28 w-24 shrink-0 overflow-hidden rounded-xl bg-white/10 ring-2 ring-[#F2B705]/40">
            {profile?.avatar_url ? (
              <img src={profile.avatar_url} alt={displayName} className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-4xl font-bold text-[#F2B705]">
                {displayName[0]}
              </div>
            )}
          </div>
          <div className="flex-1 space-y-1">
            <p className="text-[10px] uppercase tracking-wider text-emerald-100/50">Nama</p>
            <h2 className="font-display text-lg font-extrabold leading-tight">{displayName}</h2>
            <p className="text-sm text-[#F2B705]">{position}</p>
            <div className="mt-2 space-y-0.5 text-[11px] text-emerald-100/70">
              <p><span className="text-emerald-100/40">NISN:</span> <span className="font-mono">{nisn}</span></p>
              <p><span className="text-emerald-100/40">Sekolah:</span> {school}</p>
            </div>
          </div>
        </div>

        {/* QR Section */}
        <div className="mt-5 flex items-center gap-4 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
          <div className="rounded-lg bg-white p-2">
            <QRCodeSVG value={qrPayload} size={96} level="M" fgColor="#0E3B2A" bgColor="#ffffff" />
          </div>
          <div className="flex-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F2B705]">Token Kehadiran</p>
            <p className="mt-1 break-all font-mono text-[10px] text-emerald-100/60">{profile?.qr_token || "(belum ter-generate)"}</p>
            <p className="mt-2 text-[10px] text-emerald-100/50">Scan QR ini saat presensi event untuk mencatat kehadiranmu secara otomatis.</p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-[9px] uppercase tracking-wider text-emerald-100/40">
          <span>Pelajar Subang Jawara</span>
          <span>ID #{nisn.slice(-4)}</span>
        </div>
      </div>
    </div>
  )
}
