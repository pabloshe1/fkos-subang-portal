import { createClient } from "@supabase/supabase-js"
// Klien anon tanpa sesi untuk data publik di server component. Keamanan dijaga RLS.
export function getPublicClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !key) return null
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } })
}
