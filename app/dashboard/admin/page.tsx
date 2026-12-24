import { getServerClient } from "@/lib/supabase/server"
import { createDepartment } from "@/app/actions/admin"
import Link from "next/link"
import { PageHeader } from "@/components/dashboard/page-header"
import { Building2, Users, ShieldAlert, Plus } from "lucide-react"

export default async function AdminPage() {
  const sb = await getServerClient()
  const { data: { user } } = await sb.auth.getUser()
  const { data: profile } = await sb.from("profiles").select("role_app, role").eq("id", user?.id).single()
  const userRole = profile?.role_app || profile?.role

  if (userRole !== 'super_admin') {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 dark:bg-red-950/40 p-6 dark:border-white/10">
        <div className="flex items-center gap-2">
          <ShieldAlert className="h-5 w-5 text-red-700" />
          <h1 className="text-xl font-bold text-red-800">Akses Ditolak</h1>
        </div>
        <p className="mt-2 text-sm text-red-600">Hanya super_admin yang bisa mengakses halaman ini.</p>
        <Link href="/dashboard" className="mt-4 inline-block text-sm font-semibold text-[#0E3B2A] dark:text-emerald-50 hover:underline">Kembali ke Beranda</Link>
      </div>
    )
  }

  const { data: members } = await sb.from("profiles").select("*").order("full_name")
  const { data: departments } = await sb.from("departments").select("*").order("name")

  const input = "w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#F2B705] focus:outline-none"

  return (
    <div>
      <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-[#F2B705]/50 bg-[#FFF8E1] dark:bg-[#143422] p-4 sm:flex-row sm:items-center sm:justify-between dark:border-white/10">
        <div>
          <p className="font-semibold text-[#0E3B2A] dark:text-emerald-50">Pendaftaran menunggu persetujuan</p>
          <p className="text-sm text-[#0E3B2A] dark:text-emerald-50/70">Acc atau tolak akun pengurus baru yang mendaftar lewat halaman daftar.</p>
        </div>
        <Link href="/dashboard/admin/approval" className="rounded-full bg-[#0E3B2A] px-5 py-2 text-sm font-semibold text-white hover:bg-[#0a2d20] border border-white/10">Buka Approval</Link>
      </div>
      <PageHeader title="Admin POK" description="Manajemen anggota dan departemen organisasi." />
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#143422] p-6">
          <h2 className="mb-4 flex items-center gap-2 font-bold text-[#0E3B2A] dark:text-emerald-50"><Building2 className="h-4 w-4" /> Departemen</h2>
          <form action={async (fd: FormData) => { "use server"; await createDepartment(fd) }} className="space-y-3">
            <input name="name" placeholder="Nama departemen" required className={input} />
            <input name="description" placeholder="Deskripsi singkat" className={input} />
            <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0E3B2A] py-2 text-sm font-semibold text-white transition hover:bg-[#0a2d20] border border-white/10">
              <Plus className="h-4 w-4" /> Tambah Departemen
            </button>
          </form>
          <div className="mt-5 space-y-2">
            {departments?.map((d: any) => (
              <div key={d.id} className="rounded-lg border border-gray-100 dark:border-white/10 bg-gray-50 dark:bg-[#0E2A1B] p-3">
                <p className="text-sm font-semibold text-[#0E3B2A] dark:text-emerald-50">{d.name}</p>
                <p className="text-xs text-gray-500 dark:text-emerald-100/60">{d.description}</p>
              </div>
            ))}
            {(!departments || departments.length === 0) && <p className="text-sm text-gray-500 dark:text-emerald-100/60">Belum ada departemen.</p>}
          </div>
        </div>
        <div className="rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#143422] p-6">
          <h2 className="mb-4 flex items-center gap-2 font-bold text-[#0E3B2A] dark:text-emerald-50">
            <Users className="h-4 w-4" /> Daftar Anggota
            <span className="ml-auto rounded-full bg-gray-100 dark:bg-white/10 dark:bg-white/5 px-2.5 py-1 text-xs font-normal text-gray-600 dark:text-emerald-100/70 border border-white/10">{members?.length || 0} orang</span>
          </h2>
          <div className="max-h-96 space-y-2 overflow-y-auto pr-1">
            {members?.map((m: any) => (
              <div key={m.id} className="flex items-center justify-between rounded-lg border border-gray-100 dark:border-white/10 bg-gray-50 dark:bg-[#0E2A1B] p-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F2B705] dark:bg-[#143422] text-sm font-bold text-[#0E3B2A] dark:text-emerald-50 border border-white/10">
                    {(m.full_name || "U").charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#0E3B2A] dark:text-emerald-50">{m.full_name}</p>
                    <p className="font-mono text-xs text-gray-500 dark:text-emerald-100/60">{m.nisn}</p>
                  </div>
                </div>
                <span className="rounded-full bg-[#0E3B2A]/5 px-2.5 py-1 text-xs font-semibold capitalize text-[#0E3B2A] dark:text-emerald-50 border border-white/10">{m.role_app || m.role || 'pengurus'}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
