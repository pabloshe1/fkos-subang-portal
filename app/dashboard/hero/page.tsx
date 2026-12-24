import { getServerClient } from "@/lib/supabase/server"
import { PageHeader } from "@/components/dashboard/page-header"
import { HeroPhotoUploader } from "@/components/dashboard/hero-photo-uploader"
import { Image as ImageIcon } from "lucide-react"

export default async function HeroPhotoPage() {
  const sb = await getServerClient()
  const { data: { user } } = await sb.auth.getUser()
  const { data: profile } = await sb.from("profiles").select("role_app, role").eq("id", user?.id).single()
  const userRole = profile?.role_app || profile?.role
  const isAdmin = userRole === "super_admin"

  const { data: hero } = await sb.from("hero_photo").select("url").order("updated_at", { ascending: false }).limit(1).maybeSingle()

  if (!isAdmin) {
    return (
      <div>
        <PageHeader title="Foto Hero" description="Halaman khusus super admin." />
        <p className="text-sm text-gray-500">Akses ditolak.</p>
      </div>
    )
  }

  return (
    <div>
      <PageHeader title="Foto Hero Landing Page" description="Foto yang tampil di halaman utama (hero). Upload 1 foto, langsung tayang." />
      <div className="rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6">
        <HeroPhotoUploader currentUrl={hero?.url ?? null} />
      </div>
      <p className="mt-4 text-xs text-gray-400 dark:text-zinc-500">
        💡 Tips: pakai foto landscape (rasio ±4:3) biar pas di kartu hero. Perubahan langsung terlihat di <code>fkosubang.id</code> setelah ±5 menit (cache ISR).
      </p>
    </div>
  )
}
