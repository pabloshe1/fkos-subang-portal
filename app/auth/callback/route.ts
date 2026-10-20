import { NextResponse } from "next/server"
import { getServerClient } from "@/lib/supabase/server"

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get("code")
  if (code) {
    const supabase = await getServerClient()
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    if (!error) {
      const { data: { user } } = await supabase.auth.getUser()
      const { data: p } = user
        ? await supabase.from("profiles").select("approval_status, is_active").eq("id", user.id).maybeSingle()
        : { data: null }
      const dest = !p ? "/daftar/lengkapi" : p.approval_status === "approved" && p.is_active ? "/dashboard" : "/menunggu"
      return NextResponse.redirect(`${origin}${dest}`)
    }
  }
  return NextResponse.redirect(`${origin}/login?error=oauth`)
}
