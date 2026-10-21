import type { Pengurus } from "@/lib/struktur"
import { Photo } from "./photo"

type Tone = { color: string; tint: string }
const GREEN: Tone = { color: "#1F7A4D", tint: "#DDEFD8" }

// Kartu satu pengurus: foto 3:4, jabatan, nama, asal sekolah. `big` untuk Trimitra.
export function MemberCard({ m, tone = GREEN, big = false }: { m: Pengurus; tone?: Tone; big?: boolean }) {
  return (
    <article className={`mem${big ? " big" : ""}`} style={{ ["--c" as string]: tone.color, ["--t" as string]: tone.tint }}>
      <Photo src={m.photo_url} name={m.full_name} color={tone.color} tint={tone.tint} />
      <div className="mx">
        <small>{m.position}</small>
        <h3 className={`d${m.full_name ? "" : " empty"}`}>{m.full_name ?? "Segera diumumkan"}</h3>
        {m.school && <p>{m.school}</p>}
      </div>
    </article>
  )
}
