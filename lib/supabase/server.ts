import { createServerClient, type CookieOptions } from "@supabase/ssr"
import { cookies } from "next/headers"

// Klien dengan sesi pengguna (cookie) untuk server component dan server action. RLS tetap berlaku.
export async function getServerClient() {
  const store = await cookies()
  return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list: { name: string; value: string; options: CookieOptions }[]) => { try { list.forEach(({ name, value, options }) => store.set(name, value, options)) } catch { /* dipanggil dari server component: abaikan, middleware yang menyegarkan sesi */ } },
    },
  })
}
