import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import type { ReactNode } from "react";
import { PHOTOS, business } from "@/data/config";
import { StoreProvider } from "@/hooks/useStore";
import { photoUrl } from "@/lib/format";
import "@/styles/globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

const title = `${business.name} · ${business.tagline}`;
const description = `${business.headline} ${business.subheadline} Carta digital y pedidos por WhatsApp.`;
const ogImage = photoUrl(PHOTOS.og, 1200, 630);

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: business.name,
  keywords: ["heladería", "helado artesanal", "delivery de helado", business.name],
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: business.name,
    title,
    description,
    images: [{ url: ogImage, width: 1200, height: 630, alt: `${business.name} — ${business.tagline}` }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage],
  },
};

export const viewport: Viewport = {
  themeColor: "#090a10",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-AR" className={`${cormorant.variable} ${manrope.variable}`}>
      <body>
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
