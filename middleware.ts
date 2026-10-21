import { createServerClient } from "@supabase/ssr"
import { NextResponse, type NextRequest } from "next/server"

type Cookie = {
  name: string
  value: string
  options?: { domain?: string; expires?: Date; httpOnly?: boolean; maxAge?: number; path?: string; sameSite?: "lax" | "strict" | "none"; secure?: boolean }
}

export async function middleware(req: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  const path = req.nextUrl.pathname
  const guarded = path.startsWith("/dashboard")
  if (!url || !key) return guarded ? NextResponse.redirect(new URL("/login", req.url)) : NextResponse.next()

  let res = NextResponse.next({ request: req })
  const sb = createServerClient(url, key, {
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll: (list: Cookie[]) => {
        list.forEach(({ name, value }) => req.cookies.set(name, value))
        res = NextResponse.next({ request: req })
        list.forEach(({ name, value, options }) => {
          if (options) res.cookies.set(name, value, options)
          else res.cookies.set(name, value)
        })
      },
    },
  })

  const { data: { user } } = await sb.auth.getUser()

  if (guarded) {
    if (!user) return NextResponse.redirect(new URL("/login", req.url))
    const { data: profile } = await sb.from("profiles").select("status").eq("id", user.id).single()
    if (profile?.status === "pending") return NextResponse.redirect(new URL("/menunggu", req.url))
  }

  return res
}

export const config = { matcher: ["/dashboard/:path*"] }
