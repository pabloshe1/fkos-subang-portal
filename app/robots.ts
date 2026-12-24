import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/dashboard/", "/login", "/menunggu", "/ditolak", "/ubah-password"],
    },
    sitemap: "https://www.fkosubang.id/sitemap.xml",
  };
}
