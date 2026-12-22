import type { Metadata } from "next";
import { Portfolio } from "@/components/Portfolio";
import { siteUrl } from "@/config/metadata";
import { getLocalizedContent } from "@/content/getContent";

// Le contenu vient de Sanity : la page est régénérée au plus tard toutes les heures (15 décembre 2026, quota Vercel),
// et immédiatement à chaque publication grâce au webhook (/api/revalidate).
export const revalidate = 3600;

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function Page() {
  const content = await getLocalizedContent();
  const { profile } = content.fr;

  // Données structurées : disent aux moteurs de recherche qui est la personne présentée.
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title,
    url: siteUrl,
    image: profile.avatar.startsWith("http") ? profile.avatar : `${siteUrl}${profile.avatar}`,
    address: profile.location ? { "@type": "PostalAddress", addressLocality: profile.location } : undefined,
    sameAs: profile.githubUsername ? [`https://github.com/${profile.githubUsername}`] : undefined,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
      />
      <Portfolio content={content} />
    </>
  );
}
