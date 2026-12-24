import { getServerClient } from "@/lib/supabase/server"
import { approveUser, rejectUser } from "@/app/actions/admin"
import Link from "next/link"

export default async function ApprovalPage() {
  const sb = await getServerClient()
  const { data: { user } } = await sb.auth.getUser()
  const { data: profile } = await sb.from("profiles").select("role").eq("id", user?.id).single()

  if (profile?.role !== "super_admin") {
    return (
      <div className="p-6">
        <div className="rounded-xl border border-red-200 bg-red-50 dark:bg-red-950/40 p-6 dark:border-white/10">
          <h1 className="text-xl font-bold text-red-800">Akses Ditolak</h1>
          <p className="mt-2 text-red-600">Hanya super_admin yang bisa mengakses halaman ini.</p>
          <Link href="/dashboard" className="mt-4 inline-block text-sm text-[#0E3B2A] dark:text-emerald-50 hover:underline">&larr; Kembali</Link>
        </div>
      </div>
    )
  }

  const { data: pendingUsers } = await sb.from("profiles").select("*").eq("status", "pending").order("created_at", { ascending: false })

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0E3B2A] dark:text-emerald-50">Approval Pendaftaran</h1>
        <p className="text-sm text-gray-600 dark:text-emerald-100/70">Pendaftar yang menunggu persetujuan Super Admin (POK & Trimitra).</p>
      </div>

      {pendingUsers && pendingUsers.length > 0 ? (
        <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#143422]">
          <table className="w-full text-sm">
            <thead className="border-b bg-gray-50 dark:bg-[#0E2A1B]">
              <tr>
                <th className="p-4 text-left font-semibold">NISN</th>
                <th className="p-4 text-left font-semibold">Nama</th>
                <th className="p-4 text-left font-semibold">Sekolah</th>
                <th className="p-4 text-left font-semibold">Tanggal</th>
                <th className="p-4 text-right font-semibold">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {pendingUsers.map((u) => (
                <tr key={u.id} className="border-b hover:bg-gray-50 dark:bg-[#0E2A1B]">
                  <td className="p-4 font-mono text-xs">{u.nisn}</td>
                  <td className="p-4 font-medium">{u.full_name}</td>
                  <td className="p-4 text-gray-600 dark:text-emerald-100/70">{u.school || "-"}</td>
                  <td className="p-4 text-gray-500 dark:text-emerald-100/60">{new Date(u.created_at).toLocaleDateString("id-ID")}</td>
                  <td className="space-x-2 p-4 text-right">
                    <form action={approveUser} className="inline">
                      <input type="hidden" name="userId" value={u.id} />
                      <button className="rounded bg-green-600 px-3 py-1 text-white hover:bg-green-700">Acc</button>
                    </form>
                    <form action={rejectUser} className="inline">
                      <input type="hidden" name="userId" value={u.id} />
                      <button className="rounded bg-red-600 px-3 py-1 text-white hover:bg-red-700">Tolak</button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#143422] p-8 text-center text-gray-500 dark:text-emerald-100/60">Tidak ada pendaftaran yang menunggu.</div>
      )}
    </div>
  )
}
