"use client"
import { useActionState } from "react"
import { submitPartnership } from "@/app/actions/partnership"
import { KINDS, KIND_LABEL, type FormState } from "@/lib/validators/partnership"

const init: FormState = { ok: false, message: "" }
const field = "w-full rounded-lg border border-kertas/25 bg-forest-950/40 px-4 py-3 text-kertas placeholder:text-kertas/40 focus:border-kuning focus:outline-none"

export function PartnershipForm() {
  const [s, action, pending] = useActionState(submitPartnership, init)
  const err = (k: string) => s.errors?.[k] && <p className="mt-1 text-xs text-kuning">{s.errors[k]}</p>
  if (s.ok) return <p className="rounded-xl bg-kuning p-6 font-display text-xl text-forest-950">{s.message}</p>
  return (
    <form action={action} className="space-y-4" noValidate>
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="grid gap-4 md:grid-cols-2">
        <div><input name="org_name" placeholder="Nama instansi" className={field} />{err("org_name")}</div>
        <div><input name="contact_name" placeholder="Nama kontak" className={field} />{err("contact_name")}</div>
        <div><input name="email" type="email" placeholder="Email" className={field} />{err("email")}</div>
        <div><input name="phone" placeholder="No. HP (opsional)" className={field} />{err("phone")}</div>
      </div>
      <div>
        <select name="kind" defaultValue="" className={field}>
          <option value="" disabled>Jenis kerja sama</option>
          {KINDS.map((k) => <option key={k} value={k} className="text-tinta">{KIND_LABEL[k]}</option>)}
        </select>{err("kind")}
      </div>
      <div><textarea name="message" rows={5} placeholder="Ceritakan maksud kerja sama" className={field} />{err("message")}</div>
      {s.message && !s.ok && <p className="text-sm text-kuning">{s.message}</p>}
      <button disabled={pending} className="rounded-full bg-kuning px-7 py-3 font-semibold text-forest-950 transition hover:brightness-110 disabled:opacity-60">
        {pending ? "Mengirim…" : "Kirim pesan"}
      </button>
    </form>
  )
}
