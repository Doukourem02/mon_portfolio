import { Portfolio } from "@/components/Portfolio";
import { getLocalizedContent } from "@/content/getContent";

// Le contenu vient de Sanity : la page est régénérée au plus tard toutes les heures (15 décembre 2026, quota Vercel),
// et immédiatement à chaque publication grâce au webhook (/api/revalidate).
export const revalidate = 3600;

export default async function Page() {
  return <Portfolio content={await getLocalizedContent()} />;
}
