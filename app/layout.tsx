import type { Metadata } from "next";
import { Playfair_Display, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import "./performance.css";
import { ScrollReveal } from "./components/ScrollReveal";
import { VirtualAssistant } from "./components/VirtualAssistant";

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-source-sans",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ario-co-advocates.annakwaach.chatgpt.site"),
  title: "Ario & Co Advocates | Nairobi Law Firm",
  description: "A full-service Nairobi law firm offering tax law, family law, procurement law, and general commercial and civil legal representation.",
  alternates: { canonical: "/" },
  icons: {
    icon: [{ url: "/designphox-favicon.png?v=1", type: "image/png" }],
    shortcut: "/designphox-favicon.png?v=1",
    apple: "/designphox-favicon.png?v=1",
  },
  openGraph: {
    title: "Ario & Co Advocates | Full-service legal support.",
    description: "Tax, family, procurement, commercial and civil legal services in Nairobi, Kenya.",
    type: "website",
    images: [{ url: "/og-v5.png", width: 1200, height: 630, alt: "Ario & Co Advocates" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ario & Co Advocates | Full-service legal support.",
    description: "Tax, family, procurement, commercial and civil legal services in Nairobi, Kenya.",
    images: ["/og-v5.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${sourceSans.variable} ${playfair.variable}`}><body><ScrollReveal />{children}<VirtualAssistant /></body></html>;
}
