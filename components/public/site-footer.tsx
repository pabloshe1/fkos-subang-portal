import Link from "next/link"
import { NAV, ORG } from "@/lib/content"
import { FOOTER_EDGE } from "@/lib/hills"

export function SiteFooter() {
  return (
    <footer>
      <svg className="edge" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true" dangerouslySetInnerHTML={{ __html: FOOTER_EDGE }} />
      <div className="wrap">
        <p className="big d">{ORG.slogan}.</p>
        <div className="fc">
          <div><b className="d" style={{ fontSize: 20 }}>{ORG.short} Subang</b>{ORG.name}, Generasi {ORG.generation}.</div>
          <div><b>Menu</b>{NAV.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}</div>
          <div><b>Pengurus</b><Link href="/login">Login pengurus</Link><Link href="/struktur">Struktur organisasi</Link></div>
          <div><b>Kontak</b><a href={`mailto:${ORG.email}`}>{ORG.email}</a><span>{ORG.address}</span></div>
        </div>
        <p className="copy">© {new Date().getFullYear()} {ORG.short} Subang · Generasi {ORG.generation}</p>
      </div>
    </footer>
  )
}
