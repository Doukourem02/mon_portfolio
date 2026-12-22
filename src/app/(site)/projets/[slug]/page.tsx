import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Portfolio } from "@/components/Portfolio";
import { getContent, getLocalizedContent } from "@/content/getContent";
import { projectPath } from "@/lib/utils";

// Même rythme que la page d'accueil : régénérée par le webhook Sanity, au plus tard toutes les heures.
export const revalidate = 3600;

type Props = { params: Promise<{ slug: string }> };

/** Une page par projet publié ; un projet ajouté plus tard est généré à sa première visite. */
export async function generateStaticParams() {
  const { projects } = await getContent("fr");
  return projects.filter((project) => project.slug).map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const content = await getContent("fr");
  const project = content.projects.find((p) => p.slug === slug);
  if (!project) return {};

  const title = `${project.title} | ${content.profile.name}`;
  // Premier paragraphe de la description, raccourci pour les aperçus.
  const firstParagraph = project.description.split("\n")[0].trim();
  const description = firstParagraph.length > 200 ? `${firstParagraph.slice(0, 197)}…` : firstParagraph;

  return {
    title,
    description,
    alternates: { canonical: projectPath(slug) },
    openGraph: {
      title,
      description,
      url: projectPath(slug),
      images: project.image ? [{ url: project.image, alt: project.title }] : undefined,
    },
  };
}

/** Adresse directe d'un projet : la page d'accueil, avec la fiche du projet ouverte. */
export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const content = await getLocalizedContent();
  if (!content.fr.projects.some((project) => project.slug === slug)) notFound();
  return <Portfolio content={content} />;
}
