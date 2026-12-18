import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Hanken_Grotesk, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Loader from "@/components/layout/Loader";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SelectionDrawer from "@/components/layout/SelectionDrawer";
import MusicDock from "@/components/layout/MusicDock";
import WhatsAppChat from "@/components/layout/WhatsAppChat";
import AudioUnlock from "@/components/layout/AudioUnlock";
import { SITE } from "@/lib/site";
import { safeJsonLd } from "@/lib/jsonld";

const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken" });
const plex = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://example.com"),
  title: { default: "Jiphi Music — Instruments, prestations & formations à Abidjan", template: "%s · Jiphi Music" },
  description:
    "Boutique d'instruments de musique à Abidjan : guitares, violons, trompettes, claviers et accessoires, neufs ou d'occasion. Prestations musicales live pour cérémonies et événements, formations et cours de musique, réparation et atelier de lutherie en Côte d'Ivoire.",
  openGraph: { locale: "fr_CI", type: "website", siteName: "Jiphi Music", images: ["/brand/jiphi-music.jpeg"] },
  twitter: { card: "summary_large_image", images: ["/brand/jiphi-music.jpeg"] },
};

export const viewport: Viewport = { themeColor: "#16110D" };

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "MusicStore",
  name: SITE.nom,
  description: "Boutique d'instruments de musique à Abidjan : guitares, violons, trompettes, claviers et accessoires. Prestations musicales live, formations et cours de musique, réparation et atelier de lutherie en Côte d'Ivoire.",
  telephone: SITE.telephone,
  email: SITE.email,
  address: { "@type": "PostalAddress", addressLocality: "Abidjan", addressCountry: "CI" },
  url: process.env.NEXT_PUBLIC_SITE_URL || undefined,
  image: "/brand/jiphi-music.jpeg",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${instrument.variable} ${hanken.variable} ${plex.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(organizationJsonLd) }} />
        <Loader />
        <SmoothScroll />
        <AudioUnlock />
        <Header />
        <main>{children}</main>
        <Footer />
        <p className="bg-ebene px-5 py-3 text-center text-xs text-velin/60">Jiphi Music · Abidjan · Catalogue et tarifs à confirmer avec l’équipe.</p>
        <MusicDock />
        <WhatsAppChat />
        <SelectionDrawer />
      </body>
    </html>
  );
}
