"use server"

import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { getServerClient } from "@/lib/supabase/server"

export async function signInWithGoogle() {
  const h = await headers()
  const origin = h.get("origin") ?? process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  const supabase = await getServerClient()
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: `${origin}/auth/callback`, queryParams: { prompt: "select_account" } },
  })
  if (error || !data.url) redirect("/login?error=oauth")
  redirect(data.url)
}
