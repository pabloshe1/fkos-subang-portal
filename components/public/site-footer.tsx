import Link from "next/link"
import { NAV, ORG } from "@/lib/content"
import { FOOTER_EDGE } from "@/lib/hills"
import { Mail } from "lucide-react"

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
          <div><b>Kontak</b>
            <a href={ORG.instagram} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" /></svg> @fkosubang</a>
            <a href={`mailto:${ORG.email}`} style={{ display: "inline-flex", alignItems: "center", gap: 8 }}><Mail size={18} /> {ORG.email}</a>
            <span>{ORG.address}</span>
          </div>
        </div>
        <p className="copy">© {new Date().getFullYear()} {ORG.short} Subang · Generasi {ORG.generation}</p>
      </div>
    </footer>
  )
}
