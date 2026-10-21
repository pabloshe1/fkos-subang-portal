import Link from "next/link"
import type { LandingData } from "@/lib/data"
import { DEPARTMENTS, MANIFESTO, MEETING_LABEL, NAV, ORG, PILLARS, STATS } from "@/lib/content"
import { dayOf, longDate, monthOf, timeOf } from "@/lib/format"
import { PartnershipForm } from "./partnership-form"
import { LandingFx } from "./fx"
import { getPublicClient } from "@/lib/supabase/public"
import { DEPARTMENTS as STRUKTUR_DEPS } from "@/lib/struktur"

const Sample = () => <span className="tag">Contoh</span>

export async function Landing({ d }: { d: LandingData }) {
  const sb = getPublicClient()
  let bph: any[] = []
  let depCounts: Record<string, number> = {}
  let totalRoster = 0
  if (sb) {
    const { data: roster } = await sb.from("gen9_roster").select("unit, position, full_name, department, school")
    if (roster) { totalRoster = roster.length;
      bph = roster.filter((r: any) => r.unit === 'bph' && ['Ketua Umum', 'Sekretaris Umum', 'Bendahara Umum'].includes(r.position))
      roster.forEach((r: any) => {
        if (r.department) {
          depCounts[r.department] = (depCounts[r.department] || 0) + 1
        }
      })
    }
  }

  const TRIMITRA_ROLES = [
    { label: "Ketua Umum", db: "Ketua Umum" },
    { label: "Ketua 1", db: "Ketua 1" },
    { label: "Ketua 2", db: "Ketua 2" },
  ]

  const nSektor = d.sectors.length || STATS.sektor
  const half = Math.ceil(d.sectors.length / 2)
  const rows = [d.sectors.slice(0, half), d.sectors.slice(half)]
  const [feat, ...rest] = d.news
  return (
    <div className="lp">
      <LandingFx />
      <nav id="nav"><div className="wrap">
        <Link className="d" href="/" style={{ fontWeight: 800, fontSize: 19 }}>{ORG.short} Subang</Link>
        <div className="menu">
          {NAV.map((n) => <a key={n.href} className="h" href={n.href}>{n.label}</a>)}
          <Link className="h" href="/struktur" style={{fontWeight: 600}}>Struktur</Link>
          <Link className="btn" href="/login">Login pengurus</Link>
        </div>
      </div></nav>

      <header className="hero" id="hero">
        <h1 className="giant d" aria-label={ORG.short}>
          {ORG.short.split("").map((c, i) => <span className="ov" key={i}><span style={{ ["--i" as string]: i }}>{c}</span></span>)}
        </h1>
        <div className="blob ph" aria-hidden="true">Foto kegiatan</div>
        <div className="sub"><b>{ORG.name.toUpperCase()}</b><span>{ORG.slogan}. Generasi {ORG.generation}.</span></div>
        <div className="glass g1"><b>{nSektor}</b>Sektor sekolah</div>
        <div className="glass g2"><b>Gen {ORG.generation}</b>Kepengurusan aktif</div>
        <div className="hills" id="hills" />
      </header>

      <main>
        <section id="tentang"><div className="wrap">
          <p className="lbl">Tentang kami</p>
          <p className="wr d" id="wr">{MANIFESTO}</p>
          <div className="cols3">
            <div className="bub c1 r" data-a="z"><b className="d" data-n={nSektor}>0</b><p>Sektor sekolah</p></div>
            <div className="bub c2 r" data-a="z" style={{ ["--d" as string]: ".15s" }}><b className="d" data-n={totalRoster || STATS.pengurus}>0</b><p>Pengurus Generasi {ORG.generation}</p></div>
            <div className="bub c3 r" data-a="z" style={{ ["--d" as string]: ".3s" }}><b className="d" data-n={STATS.proker}>0</b><p>Program kerja tahun ini</p></div>
          </div>
        </div></section>

      <section id="trimitra" style={{ paddingTop: 20 }}><div className="wrap">
        <div className="head"><div><p className="lbl">Trimitra</p><h2 className="t d">Tiga pimpinan, satu arah</h2></div></div>
        <div className="cols3">
          {d.trimitra.map((p, i) => (
            <article className="tri r" data-a="z" key={p.role} style={{ ["--d" as string]: `${i * 0.15}s` }}>
              <div className="av d">{p.name ? p.name[0] : "?"}</div>
              <small>{p.role}</small>
              <h3 className={`d${p.name && p.name !== "Segera diumumkan" ? "" : " empty"}`}>{p.name ?? "Segera diumumkan"}</h3>
              {p.school && <p style={{fontSize: 13, color: "var(--muted)", marginTop: 6}}>{p.school}</p>}
            </article>
          ))}
        </div>
      </div></section>

        <section id="kegiatan" style={{ paddingTop: 20 }}>
          <div className="wrap head"><div><p className="lbl">Agenda</p><h2 className="t d">Kegiatan terdekat{d.agendaSample && <Sample />}</h2></div>
            <div className="arr"><button id="prev" aria-label="Sebelumnya">&larr;</button><button id="next" aria-label="Berikutnya">&rarr;</button></div></div>
          <div className="track" id="track">
            {d.agenda.map((a, i) => (
              <article className="ev r" data-a="r" key={a.id} style={{ ["--d" as string]: `${i * 0.1}s` }}>
                <div className={`ph${i % 2 ? " b" : ""}`}>Foto kegiatan</div>
                <div className="dt">{dayOf(a.starts_at)}<small>{monthOf(a.starts_at)}</small></div>
                <div className="x"><h3>{a.title}</h3><p>{MEETING_LABEL[a.type] ?? a.type} · {timeOf(a.starts_at)} WIB{a.location ? ` · ${a.location}` : ""}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section id="kabar" style={{ paddingTop: 20 }}><div className="wrap">
          <div className="head"><div><p className="lbl">Kabar</p><h2 className="t d">Cerita dari lapangan{d.newsSample && <Sample />}</h2></div></div>
          <div className="news">
            {feat && (
              <article className="feat r" data-a="l">
                <div className="ph" style={feat.cover_url ? { backgroundImage: `url(${feat.cover_url})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}>{feat.cover_url ? "" : "Foto utama"}</div>
                <div className="x"><time>{longDate(feat.published_at)}</time><h3 className="d">{feat.title}</h3></div>
              </article>
            )}
            {rest.map((n, i) => (
              <article className="card r" key={n.slug} style={{ ["--d" as string]: `${i * 0.12}s` }}>
                <div className={`ph${i % 2 === 0 ? " b" : ""}`} style={n.cover_url ? { backgroundImage: `url(${n.cover_url})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}>{n.cover_url ? "" : "Foto"}</div>
                <div className="x"><time>{longDate(n.published_at)}</time><h3>{n.title}</h3></div>
              </article>
            ))}
          </div>
        </div></section>

        <section id="departemen" style={{ paddingTop: 20 }}><div className="wrap">
          <div className="head"><div><p className="lbl">Departemen</p><h2 className="t d">Delapan ladang kerja</h2></div></div>
          <div className="dep">
            {STRUKTUR_DEPS.map((x, i) => (
              <article className="r" key={x.slug} style={{ ["--d" as string]: `${(i % 3) * 0.1}s`, position: 'relative' }}>
                <Link href={`/struktur/${x.slug}`} style={{position: 'absolute', inset: 0, zIndex: 1}} aria-label={`Lihat departemen ${x.name}`} />
                <span>{String(i + 1).padStart(2, "0")}</span><h3 className="d">{x.short}</h3><p>{x.name}</p>
                <p style={{fontSize: 13, marginTop: 8, opacity: 0.7, position: 'relative', zIndex: 2}}>{depCounts[x.name] || 0} Pengurus &rarr;</p>
              </article>
            ))}
          </div>
        </div></section>

        <section id="sektor" style={{ padding: "40px 0 20px" }}>
          <div className="wrap head"><div><p className="lbl">Sektor</p><h2 className="t d">Satu forum, banyak sekolah</h2></div></div>
          {d.sectors.length === 0 ? (
            <div className="wrap"><p style={{ color: "var(--muted)", fontSize: 15 }}>Daftar sektor anggota akan tampil di sini.</p></div>
          ) : rows.map((names, ri) => names.length > 0 && (
            <div className={`mq${ri ? " rev" : ""}`} key={ri}><div>
              {names.map((n, i) => <span key={n + i} className={`pill${(i + ri) % 3 === 1 ? " g" : ""}`}>{n}</span>)}
            </div></div>
          ))}
        </section>

        <section><div className="wrap"><div className="cols3">
          {PILLARS.map((p, i) => (
            <div className="pil r" key={p.t} style={{ ["--d" as string]: `${i * 0.15}s` }}><h3 className="d">{p.t}</h3><p>{p.d}</p></div>
          ))}
        </div></div></section>

        <section id="kerjasama" style={{ paddingTop: 20 }}><div className="wrap">
          <div className="kerja r" data-a="z"><div className="g2c">
            <div>
              <p className="lbl" style={{ color: "#B7CFC2" }}>Kerja sama</p>
              <h2 className="t d">Ajak FKOS berkolaborasi.</h2>
              <p style={{ color: "#B7CFC2", marginTop: 18 }}>Audiensi, sponsorship, atau media partner. Kirim pesan, kami balas lewat email.</p>
              <p style={{ color: "#B7CFC2", fontSize: 14 }}>{ORG.email}</p>
            </div>
            <PartnershipForm />
          </div></div>
        </div></section>
      </main>

      <footer>
        <svg className="edge" id="edge" preserveAspectRatio="none" aria-hidden="true" />
        <div className="wrap">
          <p className="big d">Pelajar Subang<br />Jawara.</p>
          <div className="fc">
            <div><b className="d" style={{ fontSize: 20 }}>{ORG.short} Subang</b>{ORG.name}, Generasi {ORG.generation}.</div>
            <div><b>Menu</b>{NAV.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}</div>
            <div><b>Pengurus</b><Link href="/login">Login pengurus</Link><Link href="/struktur" style={{marginTop: 4, display: 'block'}}>Struktur Organisasi</Link></div>
            <div><b>Kontak</b><a href={`mailto:${ORG.email}`}>{ORG.email}</a><a>{ORG.address}</a></div>
          </div>
          <p style={{ margin: "28px 0 0", fontSize: 13 }}>© {new Date().getFullYear()} {ORG.short} Subang</p>
        </div>
      </footer>
    </div>
  )
}
