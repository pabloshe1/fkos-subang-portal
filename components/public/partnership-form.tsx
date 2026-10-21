"use client"
import { useActionState } from "react"
import { submitPartnership } from "@/app/actions/partnership"
import { KINDS, KIND_LABEL, type FormState } from "@/lib/validators/partnership"

const init: FormState = { ok: false, message: "" }

// Gaya ada di landing.css (.fm), satu palet dengan landing.
export function PartnershipForm() {
  const [s, action, pending] = useActionState(submitPartnership, init)
  const err = (k: string) => s.errors?.[k] && <p className="fe" id={`e-${k}`}>{s.errors[k]}</p>
  const aria = (k: string) => s.errors?.[k] ? { "aria-invalid": true, "aria-describedby": `e-${k}` } : {}
  if (s.ok) return <p className="fm-ok d" role="status">{s.message}</p>
  return (
    <form action={action} className="fm" noValidate>
      <input name="website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      <div className="g2">
        <div><input name="org_name" placeholder="Nama instansi" aria-label="Nama instansi" {...aria("org_name")} />{err("org_name")}</div>
        <div><input name="contact_name" placeholder="Nama kontak" aria-label="Nama kontak" {...aria("contact_name")} />{err("contact_name")}</div>
        <div><input name="email" type="email" placeholder="Email" aria-label="Email" {...aria("email")} />{err("email")}</div>
        <div><input name="phone" inputMode="tel" placeholder="No. HP (opsional)" aria-label="No. HP" {...aria("phone")} />{err("phone")}</div>
      </div>
      <div>
        <select name="kind" defaultValue="" aria-label="Jenis kerja sama" {...aria("kind")}>
          <option value="" disabled>Jenis kerja sama</option>
          {KINDS.map((k) => <option key={k} value={k}>{KIND_LABEL[k]}</option>)}
        </select>{err("kind")}
      </div>
      <div><textarea name="message" rows={5} placeholder="Ceritakan maksud kerja sama" aria-label="Pesan" {...aria("message")} />{err("message")}</div>
      {s.message && !s.ok && <p className="fe" role="alert">{s.message}</p>}
      <button className="btn nanas" disabled={pending}>{pending ? "Mengirim…" : "Kirim pesan"}</button>
    </form>
  )
}
