"use client"
import { useActionState } from "react"
import { createTicket } from "@/app/actions/helpdesk"
import { CheckCircle2, AlertCircle } from "lucide-react"

type State = { error?: string; success?: boolean }
const init: State = {}

async function submit(_prev: State, fd: FormData): Promise<State> {
  return createTicket(fd)
}

const field = "w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#F2B705] focus:outline-none dark:border-zinc-700 dark:bg-zinc-800/50 dark:text-zinc-100 dark:placeholder-zinc-500"

export function TicketForm() {
  const [state, action, pending] = useActionState(submit, init)
  return (
    <form action={action} className="space-y-4">
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-zinc-300">Judul</label>
        <input name="title" required placeholder="Ringkasan kendala" className={field} />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-zinc-300">Kategori</label>
        <select name="category" className={field}>
          <option value="umum">Umum</option>
          <option value="teknis">Teknis / Website</option>
          <option value="administrasi">Administrasi</option>
          <option value="kegiatan">Kegiatan</option>
        </select>
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-zinc-300">Deskripsi</label>
        <textarea name="description" required rows={5} placeholder="Jelaskan kendala Anda secara detail..." className={field}></textarea>
      </div>
      {state.error && (
        <p className="flex items-center gap-2 text-sm text-red-600 dark:text-red-400"><AlertCircle className="h-4 w-4 shrink-0" /> {state.error}</p>
      )}
      {state.success && (
        <p className="flex items-center gap-2 text-sm text-green-700 dark:text-green-400"><CheckCircle2 className="h-4 w-4 shrink-0" /> Tiket berhasil dibuat.</p>
      )}
      <button disabled={pending} className="w-full rounded-lg bg-[#0E3B2A] py-2.5 text-sm font-semibold text-white transition hover:bg-[#0a2d20] disabled:opacity-60 dark:bg-[#F2B705] dark:text-[#0E3B2A] dark:hover:brightness-110 border border-white/10">
        {pending ? "Mengirim..." : "Kirim Tiket"}
      </button>
    </form>
  )
}
