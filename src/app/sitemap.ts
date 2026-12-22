import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/metadata";

/** Liste des pages publiques pour les moteurs de recherche. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/cv`, changeFrequency: "monthly", priority: 0.6 },
  ];
}
