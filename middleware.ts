import { createServerClient } from "@supabase/ssr"
import { NextResponse, type NextRequest } from "next/server"

// Hanya membaca sesi untuk gating; tidak menulis cookie di sini
// (penyegaran token dilakukan oleh getServerClient saat dibutuhkan).
export async function middleware(request: NextRequest) {
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { cookies: { getAll: () => request.cookies.getAll(), setAll: () => {} } }
  )
  const { data: { user } } = await supabase.auth.getUser()
  const { pathname } = request.nextUrl
  const needsAuth = pathname.startsWith("/dashboard") || pathname.startsWith("/ubah-password")

  if (needsAuth && !user) return NextResponse.redirect(new URL("/login", request.url))
  if (pathname === "/login" && user) return NextResponse.redirect(new URL("/dashboard", request.url))
  return NextResponse.next()
}

export const config = {
  matcher: ["/dashboard/:path*", "/ubah-password", "/login"],
}
