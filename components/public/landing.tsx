import { ClickableCard } from "./clickable-card"
import Link from "next/link"
import type { LandingData } from "@/lib/data"
import { DEPARTMENTS, MANIFESTO, MEETING_LABEL, ORG, PILLARS, STATS, terbilang } from "@/lib/content"
import { dayOf, longDate, monthOf, timeOf } from "@/lib/format"
import { HERO_LAYERS, hillsMarkup } from "@/lib/hills"
import { PartnershipForm } from "./partnership-form"
import { LandingFx } from "./fx"
import { SiteNav } from "./site-nav"
import { SiteFooter } from "./site-footer"
import { Photo } from "./photo"

const Sample = () => <span className="tag">Contoh</span>
const cover = (url: string | null) => url ? { backgroundImage: `url(${url})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined
// Marquee butuh baris yang lebih lebar dari layar, jadi daftar pendek diulang dulu.
const fill = (a: string[]) => { let o = [...a]; while (a.length && o.length < 12) o = [...o, ...a]; return o }
const HILLS = HERO_LAYERS.map((L) => hillsMarkup(L, 1440, 300))

export function Landing({ d }: { d: LandingData }) {
  const nSektor = d.sectors.length || STATS.sektor
  const marquee = d.sectors.length >= 8
  const half = Math.ceil(d.sectors.length / 2)
  const rows = [d.sectors.slice(0, half), d.sectors.slice(half)]
  const [feat, ...rest] = d.news
  return (
    <div className="lp">
      <LandingFx />
      <SiteNav />

      <header className="hero" id="hero">
        <h1 className="giant d" aria-label={ORG.short}>
          {ORG.short.split("").map((c, i) => <span className="ov" key={i} aria-hidden="true"><span style={{ ["--i" as string]: i }}>{c}</span></span>)}
        </h1>
        <div className="blob ph" aria-hidden="true" style={d.heroPhoto ? { backgroundImage: `url(${d.heroPhoto})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}>{d.heroPhoto ? "" : "Foto kegiatan"}</div>
        <div className="sub"><b>{ORG.name.toUpperCase()}</b><span>{ORG.slogan}. Generasi {ORG.generation}.</span></div>
        <div className="glass g1"><b>{nSektor}</b>Sektor sekolah</div>
        <div className="glass g2"><b>Gen {ORG.generation}</b>Kepengurusan aktif</div>
        <div className="hills" id="hills" aria-hidden="true">
          {HILLS.map((h, i) => <svg key={i} viewBox="0 0 1440 300" preserveAspectRatio="none" dangerouslySetInnerHTML={{ __html: h }} />)}
        </div>
      </header>

      <main>
        <section id="tentang"><div className="wrap">
          <p className="lbl">Tentang kami</p>
          <p className="wr d" id="wr">{MANIFESTO.split(" ").map((w, i) => <span key={i}>{w} </span>)}</p>
          <div className="cols3">
            <div className="bub c1 r" data-a="z"><b className="d" data-n={nSektor}>{nSektor}</b><p>Sektor sekolah</p></div>
            <div className="bub c2 r" data-a="z" style={{ ["--d" as string]: ".15s" }}><b className="d" data-n={STATS.pengurus}>{STATS.pengurus}</b><p>Pengurus Generasi {ORG.generation}</p></div>
            <div className="bub c3 r" data-a="z" style={{ ["--d" as string]: ".3s" }}><b className="d" data-n={STATS.proker}>{STATS.proker}</b><p>Program kerja tahun ini</p></div>
          </div>
        </div></section>

        <section id="trimitra" className="tight"><div className="wrap">
          <div className="head">
            <div><p className="lbl">Trimitra</p><h2 className="t d">Tiga pimpinan, satu arah</h2></div>
            <Link className="btn o" href="/struktur">Lihat struktur lengkap</Link>
          </div>
          <div className="tri-grid">
            {d.trimitra.map((p, i) => (
              <article className={`tri r${i === 0 ? " lead" : ""}`} data-a="z" key={p.role} style={{ ["--d" as string]: `${i * 0.15}s` }}>
                <Photo src={p.photo_url} name={p.name} color="#1F7A4D" tint="#DDEFD8" />
                <div className="tx">
                  <small>{p.role}</small>
                  <h3 className={`d${p.name ? "" : " empty"}`}>{p.name ?? "Segera diumumkan"}</h3>
                  {p.school && <p>{p.school}</p>}
                </div>
              </article>
            ))}
          </div>
        </div></section>

        <section id="kegiatan" className="tight">
          <div className="wrap head"><div><p className="lbl">Agenda</p><h2 className="t d">Kegiatan terdekat{d.agendaSample && <Sample />}</h2></div>
            <div className="arr"><button type="button" id="prev" aria-label="Sebelumnya">&larr;</button><button type="button" id="next" aria-label="Berikutnya">&rarr;</button></div></div>
          <div className="track" id="track">
            {d.agenda.map((a, i) => (
              <ClickableCard key={a.id} className="ev-wrap" item={{ title: a.title, kicker: MEETING_LABEL[a.type] ?? a.type, date: longDate(a.starts_at) + " · " + timeOf(a.starts_at) + " WIB", meta: a.location ?? undefined, image: a.cover_url, body: a.description }}><article className="ev r" data-a="r" style={{ ["--d" as string]: `${i * 0.1}s` }}>
                <div className={`ph${i % 2 ? " b" : ""}`} style={cover(a.cover_url ?? null)}>{a.cover_url ? "" : "Foto kegiatan"}</div>
                <div className="dt">{dayOf(a.starts_at)}<small>{monthOf(a.starts_at)}</small></div>
                <div className="x"><h3>{a.title}</h3><p>{MEETING_LABEL[a.type] ?? a.type} · {timeOf(a.starts_at)} WIB{a.location ? ` · ${a.location}` : ""}</p></div>
              </article></ClickableCard>
            ))}
          </div>
        </section>

        <section id="kabar" className="tight"><div className="wrap">
          <div className="head"><div><p className="lbl">Kabar</p><h2 className="t d">Cerita dari lapangan{d.newsSample && <Sample />}</h2></div></div>
          <div className="news">
            {feat && (
              <ClickableCard className="feat-wrap" item={{ title: feat.title, kicker: "Kabar utama", date: longDate(feat.published_at), image: feat.cover_url, body: feat.excerpt }}>
                <article className="feat r" data-a="l">
                  <div className="ph" style={cover(feat.cover_url)}>{feat.cover_url ? "" : "Foto utama"}</div>
                  <div className="x"><time>{longDate(feat.published_at)}</time><h3 className="d">{feat.title}</h3></div>
                </article>
              </ClickableCard>
            )}
            {rest.map((n, i) => (
              <ClickableCard key={n.slug} className="card-wrap" item={{ title: n.title, kicker: "Kabar", date: longDate(n.published_at), image: n.cover_url, body: n.excerpt }}>
                <article className="card r" style={{ ["--d" as string]: `${i * 0.12}s` }}>
                  <div className={`ph${i % 2 === 0 ? " b" : ""}`} style={cover(n.cover_url)}>{n.cover_url ? "" : "Foto"}</div>
                  <div className="x"><time>{longDate(n.published_at)}</time><h3>{n.title}</h3></div>
                </article>
              </ClickableCard>
            ))}
          </div>
        </div></section>

        <section id="departemen" className="tight"><div className="wrap">
          <div className="head"><div><p className="lbl">Departemen</p><h2 className="t d">{terbilang(DEPARTMENTS.length)} ladang kerja</h2></div></div>
          <div className="dep">
            {DEPARTMENTS.map((x, i) => (
              <Link href={`/struktur/${x.slug}`} className="dcard r" key={x.slug}
                style={{ ["--c" as string]: x.color, ["--t" as string]: x.tint, ["--on" as string]: x.on, ["--d" as string]: `${(i % 4) * 0.08}s` }}>
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <span className="chip">{x.short}</span>
                <h3 className="d">{x.name}</h3>
                <p>{x.desc}</p>
                <span className="go">Lihat pengurus <span aria-hidden="true">&rarr;</span></span>
              </Link>
            ))}
          </div>
        </div></section>

        <section id="sektor" className="sektor">
          <div className="wrap head"><div><p className="lbl">Sektor</p><h2 className="t d">Satu forum, banyak sekolah</h2></div></div>
          {d.sectors.length === 0 ? (
            <div className="wrap"><p className="muted">Daftar sektor anggota akan tampil di sini.</p></div>
          ) : marquee ? rows.map((names, ri) => (
            <div className={`mq${ri ? " rev" : ""}`} key={ri}><div>
              {[0, 1].map((dup) => fill(names).map((n, i) => (
                <span key={`${dup}-${i}`} aria-hidden={dup ? true : undefined} className={`pill${(i + ri) % 3 === 1 ? " g" : ""}`}>{n}</span>
              )))}
            </div></div>
          )) : (
            <div className="wrap pills">
              {d.sectors.map((n, i) => <span key={n + i} className={`pill${i % 3 === 1 ? " g" : ""}`}>{n}</span>)}
            </div>
          )}
        </section>

        <section><div className="wrap"><div className="cols3">
          {PILLARS.map((p, i) => (
            <div className="pil r" key={p.t} style={{ ["--d" as string]: `${i * 0.15}s` }}><h3 className="d">{p.t}</h3><p>{p.d}</p></div>
          ))}
        </div></div></section>

        <section id="kerjasama" className="tight"><div className="wrap">
          <div className="kerja r" data-a="z"><div className="g2c">
            <div>
              <p className="lbl">Kerja sama</p>
              <h2 className="t d">Ajak FKOS berkolaborasi.</h2>
              <p className="lead">Audiensi, sponsorship, atau media partner. Kirim pesan, kami balas lewat email.</p>
              <a className="mail" href={`mailto:${ORG.email}`}>{ORG.email}</a>
            </div>
            <PartnershipForm />
          </div></div>
        </div></section>
      </main>

      <SiteFooter />
    </div>
  )
}
