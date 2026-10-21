import type { Metadata } from "next"
import { Bricolage_Grotesque, Figtree } from "next/font/google"
import "./globals.css"
import "./landing.css"
import "./login.css"
import { ORG } from "@/lib/content"

const bricolage = Bricolage_Grotesque({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-bricolage" })
const figtree = Figtree({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-figtree" })

export const metadata: Metadata = {
  title: `${ORG.short} Subang | ${ORG.slogan}`,
  description: `${ORG.name}: forum pengurus OSIS se-Kabupaten Subang.`,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning className={`${bricolage.variable} ${figtree.variable}`}>
      <body>{children}</body>
    </html>
  )
}
