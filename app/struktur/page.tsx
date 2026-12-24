import Link from "next/link"
import { DEPARTMENTS, ORG, TRIMITRA_ROLES } from "@/lib/content"
import { getStruktur } from "@/lib/struktur"
import { SiteNav } from "@/components/public/site-nav"
import { SiteFooter } from "@/components/public/site-footer"
import { MemberCard } from "@/components/public/member-card"

export const revalidate = 300
export const metadata = { title: `Struktur Organisasi | ${ORG.short} Subang` }

export default async function StrukturPage() {
  const s = await getStruktur()
  const trimitra = s.bph.filter((m) => (TRIMITRA_ROLES as readonly string[]).includes(m.position))
  const bphRest = s.bph.filter((m) => !trimitra.includes(m))

  return (
    <div className="lp">
      <SiteNav active="/struktur" />
      <header className="sh">
        <div className="wrap">
          <p className="lbl">Struktur organisasi</p>
          <h1 className="t d">Pengurus {ORG.short} Subang{s.sample && <span className="tag">Belum diisi</span>}</h1>
          <p className="muted">Generasi {ORG.generation} · Periode {ORG.period}</p>
          <div className="dchips" aria-label="Lompat ke bagian">
            <a href="#bph" className="dchip" style={{ ["--c" as string]: "#0E3B2A" }}>BPH</a>
            <a href="#sektor" className="dchip" style={{ ["--c" as string]: "#0E3B2A" }}>Sektor</a>
            {DEPARTMENTS.map((d) => (
              <a key={d.slug} href={`#${d.slug}`} className="dchip" style={{ ["--c" as string]: d.color }}>{d.short}</a>
            ))}
          </div>
        </div>
      </header>

      <main>
        <section id="bph" className="sblock"><div className="wrap">
          <div className="band bph">
            <div><small>Pimpinan</small><h2 className="d">Trimitra</h2></div>
          </div>
          <div className="tri-grid">
            {trimitra.map((m) => <MemberCard key={m.id} m={m} big />)}
          </div>
          {bphRest.length > 0 && (
            <>
              <div className="band bph" style={{ marginTop: 40 }}>
                <div><small>Badan Pengurus Harian</small><h2 className="d">Pengurus Harian</h2></div>
              </div>
              <div className="mgrid">{bphRest.map((m) => <MemberCard key={m.id} m={m} />)}</div>
            </>
          )}
        </div></section>

        <section id="sektor" className="sblock"><div className="wrap">
          <div className="band bph" style={{ borderTop: "4px solid #F2B705" }}>
            <div><small>Koordinator Sektor</small><h2 className="d">Empat Sektor Subang</h2></div>
          </div>
          <div className="mgrid">{s.sektor.map((m) => <MemberCard key={m.id} m={m} />)}</div>
        </div></section>

        {DEPARTMENTS.map((d, i) => (
          <section key={d.slug} id={d.slug} className="sblock"
            style={{ ["--c" as string]: d.color, ["--t" as string]: d.tint, ["--on" as string]: d.on }}><div className="wrap">
            <div className="band">
              <span className="num d">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <small>Departemen {d.short}</small>
                <h2 className="d">{d.name}</h2>
                <p>{d.desc}</p>
              </div>
              <Link href={`/struktur/${d.slug}`} className="band-go">Halaman departemen <span aria-hidden="true">&rarr;</span></Link>
            </div>
            <div className="mgrid">
              {s.byDept[d.slug].map((m) => <MemberCard key={m.id} m={m} tone={d} />)}
            </div>
          </div></section>
        ))}
      </main>
      <SiteFooter />
    </div>
  )
}
