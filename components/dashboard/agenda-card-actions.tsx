"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { deleteAgenda } from "@/app/actions/agenda"
import { Edit2, Trash2 } from "lucide-react"

export function AgendaCardActions({ id }: { id: string }) {
  const router = useRouter()
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<string | null>(null)

  const handleDelete = async () => {
    if (!confirm("Hapus kegiatan ini dari landing dan database?")) return
    setBusy(true)
    const res = await deleteAgenda(id)
    setBusy(false)
    if (res.ok) router.refresh()
    else { setMsg(res.error || "Gagal hapus"); setTimeout(() => setMsg(null), 4000) }
  }

  return (
    <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-gray-100 pt-3 dark:border-zinc-800">
      <Link href={`/dashboard/agenda?edit=${id}`} className="flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100 dark:bg-blue-950/40 dark:text-blue-400">
        <Edit2 className="h-3.5 w-3.5" /> Edit
      </Link>
      <button type="button" onClick={handleDelete} disabled={busy} className="flex items-center gap-1.5 rounded-lg bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50 dark:bg-red-950/40 dark:text-red-400">
        <Trash2 className="h-3.5 w-3.5" /> {busy ? "Menghapus..." : "Hapus"}
      </button>
      {msg && <span className="text-xs text-red-500">{msg}</span>}
    </div>
  )
}
