import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { client } from "@/config/client";
import { LangProvider } from "@/lib/lang";

const manrope = Manrope({ subsets: ["latin", "cyrillic", "cyrillic-ext"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  title: `${client.name} — ${client.city.ru}`,
  description: `${client.tagline.ru}. ${client.trust.ru}. ${client.address.ru}.`,
  openGraph: { title: client.name, description: client.tagline.ru, images: [client.images.hero] },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: client.theme.ink };

const t = client.theme;
const themeVars = {
  "--ink": t.ink, "--ink-hover": t.inkHover, "--ink-2": t.ink2, "--porcelain": t.porcelain, "--muted": t.muted, "--line": t.line,
  "--gold": t.gold, "--gold-deep": t.goldDeep, "--gold-soft": t.goldSoft, "--star": t.star, "--wa-icon": t.waIcon, "--emerald-deep": t.emerald,
} as React.CSSProperties;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={manrope.variable} style={themeVars}>
      <body>
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
