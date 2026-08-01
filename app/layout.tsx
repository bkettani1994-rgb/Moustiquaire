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
    default: "Airnet — Moustiquaire magnétique sur mesure",
    template: "%s | Airnet",
  },
  description:
    "Commandez votre moustiquaire magnétique sur mesure en 2 minutes : dimensions personnalisées, prix calculé instantanément, pose adhésive sans perçage, fabrication au Maroc, garantie 2 ans.",
  keywords: [
    "moustiquaire magnétique",
    "moustiquaire magnétique sur mesure",
    "moustiquaire porte",
    "moustiquaire fenêtre",
    "moustiquaire Maroc",
  ],
  authors: [{ name: "Airnet" }],
  openGraph: {
    type: "website",
    locale: "fr_MA",
    url: SITE_URL,
    siteName: "Airnet",
    title: "Airnet — Moustiquaire magnétique sur mesure",
    description:
      "Se referme automatiquement grâce aux aimants. Protection efficace contre les insectes, sans jamais bloquer l'air. Configurez votre moustiquaire en quelques clics.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Airnet — Moustiquaire magnétique sur mesure",
    description:
      "Configurez et commandez votre moustiquaire magnétique sur mesure en 2 minutes. Fabrication au Maroc, pose adhésive sans perçage.",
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
                "Fabricant de moustiquaires magnétiques sur mesure au Maroc, pour portes et fenêtres.",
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
