import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Hanken_Grotesk, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Loader from "@/components/layout/Loader";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SelectionDrawer from "@/components/layout/SelectionDrawer";
import AudioUnlock from "@/components/layout/AudioUnlock";

const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken" });
const plex = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex" });

export const metadata: Metadata = {
  metadataBase: new URL("https://sixcordes.ci"),
  title: { default: "Six Cordes — Maison des instruments à Abidjan", template: "%s · Six Cordes" },
  description:
    "Guitares, violons et trompettes à Abidjan. Salle d'essai, atelier de lutherie, cours et location. Réglage atelier offert sur chaque instrument.",
  openGraph: { locale: "fr_CI", type: "website", siteName: "Six Cordes" },
};

export const viewport: Viewport = { themeColor: "#16110D" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${instrument.variable} ${hanken.variable} ${plex.variable}`}>
      <body>
        <Loader />
        <SmoothScroll />
        <AudioUnlock />
        <Header />
        <main>{children}</main>
        <Footer />
        <SelectionDrawer />
      </body>
    </html>
  );
}
