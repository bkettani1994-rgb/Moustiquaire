import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { ChatWidget } from "@/components/shared/ChatWidget";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const SITE_URL = "https://www.airnet.ma";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Airnet — Moustiquaire sur mesure fabriquée pour vos fenêtres",
    template: "%s | Airnet",
  },
  description:
    "Commandez votre moustiquaire sur mesure en 2 minutes : dimensions personnalisées, prix calculé instantanément, fabrication au Maroc, livraison rapide et garantie 2 ans.",
  keywords: [
    "moustiquaire sur mesure",
    "moustiquaire fenêtre",
    "moustiquaire porte",
    "moustiquaire enroulable",
    "moustiquaire Maroc",
  ],
  authors: [{ name: "Airnet" }],
  openGraph: {
    type: "website",
    locale: "fr_MA",
    url: SITE_URL,
    siteName: "Airnet",
    title: "Airnet — Moustiquaire sur mesure fabriquée pour vos fenêtres",
    description:
      "Protection efficace contre les insectes, sans jamais bloquer l'air ni la lumière. Configurez votre moustiquaire sur mesure en quelques clics.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Moustiquaire sur mesure Airnet",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Airnet — Moustiquaire sur mesure",
    description:
      "Configurez et commandez votre moustiquaire sur mesure en 2 minutes. Fabrication au Maroc, livraison rapide.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={inter.variable}>
      <body className="flex min-h-screen flex-col font-sans">
        <a href="#main-content" className="skip-link">
          Aller au contenu principal
        </a>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Airnet",
              url: SITE_URL,
              logo: `${SITE_URL}/favicon.svg`,
              description:
                "Fabricant de moustiquaires sur mesure au Maroc : fenêtres, portes, systèmes fixes et enroulables.",
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+212-522-00-00-00",
                contactType: "customer service",
                areaServed: "MA",
                availableLanguage: ["fr", "ar"],
              },
              sameAs: [
                "https://facebook.com",
                "https://instagram.com",
              ],
            }),
          }}
        />
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <CartDrawer />
        <ChatWidget />
      </body>
    </html>
  );
}
