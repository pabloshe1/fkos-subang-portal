import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { DEPARTMENTS, ORG, deptBySlug } from "@/lib/content"
import { getStruktur } from "@/lib/struktur"
import { SiteNav } from "@/components/public/site-nav"
import { SiteFooter } from "@/components/public/site-footer"
import { MemberCard } from "@/components/public/member-card"

export const revalidate = 300
export const dynamicParams = false
export const generateStaticParams = () => DEPARTMENTS.map((d) => ({ slug: d.slug }))

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const d = deptBySlug((await params).slug)
  return { title: d ? `Departemen ${d.short} | ${ORG.short} Subang` : `${ORG.short} Subang` }
}

export default async function DepartemenPage({ params }: Props) {
  const { slug } = await params
  const d = deptBySlug(slug)
  if (!d) notFound()
  const s = await getStruktur()
  const members = s.byDept[d.slug]
  // Ketua departemen dicari dari jabatan (bukan urutan array), sisanya jadi anggota
  const head = members.find((m) => /ketua/i.test(m.position ?? "")) ?? members[0]
  const rest = members.filter((m) => m !== head)
  const idx = DEPARTMENTS.findIndex((x) => x.slug === d.slug)

  return (
    <div className="lp" style={{ ["--c" as string]: d.color, ["--t" as string]: d.tint, ["--on" as string]: d.on }}>
      <SiteNav active="/struktur" />
      <header className="dh">
        <div className="wrap">
          <Link href="/struktur" className="back">&larr; Struktur organisasi</Link>
          <div className="dh-in">
            <span className="num d">{String(idx + 1).padStart(2, "0")}</span>
            <div>
              <p className="kicker">Departemen {d.short}{s.sample && <span className="tag">Belum diisi</span>}</p>
              <h1 className="d">{d.name}</h1>
              <p>{d.desc}</p>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className="sblock"><div className="wrap">
          <div className="dept-lead">
            {head && <MemberCard m={head} tone={d} big />}
            <div className="mgrid">{rest.map((m) => <MemberCard key={m.id} m={m} tone={d} />)}</div>
          </div>
        </div></section>

        <section className="sblock other"><div className="wrap">
          <p className="lbl">Departemen lain</p>
          <div className="dchips">
            {DEPARTMENTS.filter((x) => x.slug !== d.slug).map((x) => (
              <Link key={x.slug} href={`/struktur/${x.slug}`} className="dchip" style={{ ["--c" as string]: x.color }}>{x.name}</Link>
            ))}
          </div>
        </div></section>
      </main>
      <SiteFooter />
    </div>
  )
}
