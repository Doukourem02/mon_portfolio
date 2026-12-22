import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/metadata";
import { getContent } from "@/content/getContent";
import { projectPath } from "@/lib/utils";

export const revalidate = 3600;

/** Liste des pages publiques pour les moteurs de recherche. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { projects } = await getContent("fr");
  return [
    { url: siteUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/cv`, changeFrequency: "monthly", priority: 0.6 },
    ...projects
      .filter((project) => project.slug)
      .map((project) => ({ url: `${siteUrl}${projectPath(project.slug)}`, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
