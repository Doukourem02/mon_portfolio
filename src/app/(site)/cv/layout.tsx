import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CV | Mohamed DOUKOURE",
  alternates: { canonical: "/cv" },
};

export default function CVLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
