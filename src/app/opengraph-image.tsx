import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { getContent } from "@/content/getContent";

/** Image d'aperçu affichée quand le lien du site est partagé (LinkedIn, WhatsApp, X…). */
export const alt = "Mohamed DOUKOURE — Portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
// Suit le nom et le titre du profil Sanity, au même rythme que la page d'accueil.
export const revalidate = 3600;

export default async function Image() {
  const [{ profile }, logo] = await Promise.all([
    getContent("fr"),
    readFile(join(process.cwd(), "public/apple-touch-icon.png")),
  ]);
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  const [role, ...rest] = profile.title.split("|").map((part) => part.trim());

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          color: "#ffffff",
          background: "linear-gradient(135deg, #05060a 0%, #0b1220 60%, #1e1b4b 100%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} alt="" width={88} height={88} style={{ borderRadius: 44 }} />
          <div style={{ fontSize: 30, color: "#9ca3af" }}>Portfolio</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -2 }}>{profile.name}</div>
          <div style={{ fontSize: 40, color: "#c4b5fd" }}>{role}</div>
          {rest.length > 0 && <div style={{ fontSize: 32, color: "#9ca3af" }}>{rest.join(" · ")}</div>}
        </div>

        <div style={{ display: "flex", fontSize: 28, color: "#9ca3af" }}>{profile.location}</div>
      </div>
    ),
    size
  );
}
