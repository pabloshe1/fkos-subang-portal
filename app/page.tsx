import { getLandingData } from "@/lib/data"
import { Landing } from "@/components/public/landing"

export const revalidate = 300 // data publik disegarkan tiap 5 menit

export default async function Home() {
  return <Landing d={await getLandingData()} />
}
