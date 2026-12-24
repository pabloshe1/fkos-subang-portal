import { ThemeScope } from "@/components/theme-scope"
import { Analytics } from "@vercel/analytics/next"
import type { Metadata } from "next"
import Script from "next/script"
import { Bricolage_Grotesque, Figtree } from "next/font/google"
import "./globals.css"
import "./landing.css"
import "./hero-fix.css"
import "./hero-gradient.css"
import "./login.css"
import { ORG } from "@/lib/content"

const bricolage = Bricolage_Grotesque({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-bricolage" })
const figtree = Figtree({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-figtree" })

export const metadata: Metadata = {
  title: `${ORG.short} | ${ORG.slogan}`,
  description: `${ORG.name}: forum pengurus OSIS se-Kabupaten Subang.`,
}

const themeInit = "(function(){try{var t=localStorage.getItem(\"fkos-theme\");var d=location.pathname.indexOf('/dashboard')===0&&(t?t===\"dark\":window.matchMedia(\"(prefers-color-scheme: dark)\").matches);document.documentElement.classList.toggle(\"dark\",d);}catch(e){}})();"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning className={`${bricolage.variable} ${figtree.variable}`}>
      <body>
        <Script id="theme-init" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: themeInit }} /><ThemeScope />{children}<Analytics /></body>
    </html>
  )
}
