import { createServerClient, type CookieOptions } from "@supabase/ssr"
import { cookies } from "next/headers"

// Klien dengan sesi pengguna (dari cookie) untuk server component & server action.
// RLS tetap berlaku: user cuma bisa baca barisnya sendiri (policy prof_read).
export async function getServerClient() {
  const store = await cookies()
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => store.getAll(),
        setAll: (list: { name: string; value: string; options: CookieOptions }[]) => {
          try {
            list.forEach(({ name, value, options }) => store.set(name, value, options))
          } catch {
            // Dipanggil dari server component (cookie read-only): abaikan,
            // penyegaran sesi ditangani middleware.
          }
        },
      },
    }
  )
}
