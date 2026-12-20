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
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: client.accent };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={manrope.variable} style={{ ["--accent" as string]: client.accent }}>
      <body>
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
