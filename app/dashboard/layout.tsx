import { getServerClient } from "@/lib/supabase/server"
import { Navbar } from "@/components/dashboard/navbar"
import { AuroraBackground } from "@/components/dashboard/aurora-background"
import { redirect } from "next/navigation"
import { requireApproved } from "@/lib/auth/guard"

const themeScript = `(function(){try{var t=localStorage.getItem("fkos-theme");var d=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",d);}catch(e){}})();`

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const sb = await getServerClient()
  const { data: { user } } = await sb.auth.getUser()
  
  if (!user) redirect("/login")
  await requireApproved()

  let profile = null
  const { data } = await sb.from("profiles").select("*").eq("id", user.id).single()
  profile = data

  return (
    <div className="relative isolate min-h-screen bg-gray-50/50 dark:bg-zinc-950">
      <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      <AuroraBackground />
      <Navbar profile={profile} />
      <main className="container mx-auto max-w-7xl px-4 py-6 md:px-6">
        {children}
      </main>
    </div>
  )
}
