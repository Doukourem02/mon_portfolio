import type { Metadata } from "next";

/** Adresse publique du site (réglée sur Vercel), sans barre finale. */
export const siteUrl = (process.env.NEXT_PUBLIC_CURRENT_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

export const metaData: Metadata = {
  metadataBase: new URL(siteUrl),
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Mohamed DOUKOURE Portfolio",
    title:
      "Mohamed DOUKOURE | Full Stack Developer — Web & Mobile | UI/UX Designer",
    description:
      "Découvrez Mohamed DOUKOURE, développeur Full Stack passionné par la création d'expériences numériques exceptionnelles. Spécialisé dans le développement web et mobile avec TypeScript, Node.js, Next.js, React et les technologies modernes, combinant expertise technique et sens du design pour concevoir des applications performantes, intuitives et esthétiques.",
  },
  title:
    "Mohamed DOUKOURE | Full Stack Developer — Web & Mobile | UI/UX Designer",
  description:
    "Découvrez Mohamed DOUKOURE, développeur Full Stack passionné par la création d'expériences numériques exceptionnelles. Spécialisé dans le développement web et mobile avec TypeScript, Node.js, Next.js, React et les technologies modernes, combinant expertise technique et sens du design pour concevoir des applications performantes, intuitives et esthétiques.",
  keywords:
    "Mohamed DOUKOURE, développeur Full Stack, développeur web et mobile, Abidjan, Côte d'Ivoire, Next.js, React, React Native, Expo, TypeScript, Node.js, PostgreSQL, Supabase, UI/UX, portfolio",
  robots:
    "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/apple-touch-icon.png",
  },
  authors: {
    name: "Mohamed DOUKOURE",
    url: siteUrl,
  },
};
