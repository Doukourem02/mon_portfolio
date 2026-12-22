import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/metadata";

/** Indique aux moteurs de recherche quoi explorer : tout le site, sauf le Studio et les routes techniques. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/studio", "/api/"] },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
