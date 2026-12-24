"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { deleteNews } from "@/app/actions/admin"
import Link from "next/link"
import { Edit2, Trash2 } from "lucide-react"

export function NewsCardActions({ id }: { id: string }) {
  const router = useRouter()
  const [deleting, setDeleting] = useState(false)
  const [msg, setMsg] = useState<string | null>(null)

  const handleDelete = async () => {
    if (!confirm("Yakin hapus berita ini? Galeri fotonya juga akan dihapus permanen.")) return
    setDeleting(true)
    const res = await deleteNews(id)
    setDeleting(false)
    if (res?.ok) {
      router.refresh()
    } else {
      setMsg(res?.error || "Gagal hapus")
      setTimeout(() => setMsg(null), 3000)
    }
  }

  return (
    <div className="mt-4 flex items-center gap-2 border-t border-gray-100 dark:border-zinc-800 pt-3">
      <Link href={`/dashboard/berita?edit=${id}`} className="flex items-center gap-1.5 rounded-lg bg-blue-50 dark:bg-blue-950/40 px-3 py-1.5 text-xs font-semibold text-blue-700 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/40 transition">
        <Edit2 className="h-3.5 w-3.5" /> Edit
      </Link>
      <button type="button" onClick={handleDelete} disabled={deleting} className="flex items-center gap-1.5 rounded-lg bg-red-50 dark:bg-red-950/40 px-3 py-1.5 text-xs font-semibold text-red-700 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/40 transition disabled:opacity-50">
        <Trash2 className="h-3.5 w-3.5" /> {deleting ? "Menghapus..." : "Hapus"}
      </button>
      {msg && <span className="text-xs text-red-500">{msg}</span>}
    </div>
  )
}
