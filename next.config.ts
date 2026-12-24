import type { NextConfig } from "next"

const config: NextConfig = {
  experimental: {
    serverActions: {
      // Naikkan batas payload jadi 4MB (cukup buat foto avatar resolusi tinggi)
      bodySizeLimit: "4mb",
    },
  },
}

export default config
