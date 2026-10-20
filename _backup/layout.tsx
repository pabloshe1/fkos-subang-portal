import "@/app/globals.css"
import type { Metadata } from "next"
import { Plus_Jakarta_Sans } from "next/font/google"

const font = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "600", "700", "800"] })

export const metadata: Metadata = {
  title: "FKOS Subang",
  description: "Forum Komunikasi OSIS Kabupaten Subang",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id">
      <body className={`${font.className} min-h-screen bg-white text-[#0E3B2A]`}>
        {children}
      </body>
    </html>
  )
}
