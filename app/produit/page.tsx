import type { Metadata } from "next";
import { CheckCircle2, PackageCheck } from "lucide-react";
import { Stars } from "@/components/ui/Stars";
import { Accordion } from "@/components/ui/Accordion";
import { ImageGallery } from "@/components/product/ImageGallery";
import { Configurator } from "@/components/product/Configurator";
import { StickyAddToCart } from "@/components/product/StickyAddToCart";
import { MeasureGuide } from "@/components/product/MeasureGuide";
import { BeforeAfter } from "@/components/product/BeforeAfter";
import { MAIN_PRODUCT } from "@/lib/products";

export const metadata: Metadata = {
  title: "Moustiquaire magnétique sur mesure — configurez et commandez",
  description:
    "Configurez votre moustiquaire magnétique sur mesure : largeur, hauteur, couleur. Prix calculé instantanément, pose adhésive sans perçage, garantie 2 ans.",
  alternates: { canonical: "/produit" },
};

const ACCORDION_ITEMS = [
  {
    title: "Description",
    content:
      "Toile technique légère avec une bande d'aimants cousue sur toute la hauteur de l'ouverture. Le rideau se referme automatiquement dès que vous le traversez, empêchant les insectes d'entrer tout en laissant l'air circuler librement. Chaque moustiquaire est découpée à la commande selon vos dimensions exactes.",
  },
  {
    title: "Livraison",
    content:
      "Fabrication en 3 à 5 jours ouvrés, puis livraison en 2 à 4 jours partout au Maroc. Livraison offerte dès 800 DH d'achat, suivi de commande par SMS et email.",
  },
  {
    title: "Installation",
    content:
      "Pose 100% adhésive avec bandes auto-agrippantes fournies : aucun perçage, aucun outil nécessaire. Comptez 10 minutes pour coller le contour sur votre porte ou fenêtre. Notice illustrée incluse dans le colis.",
  },
  {
    title: "Garantie",
    content:
      "2 ans de garantie sur la toile, la couture et la bande magnétique. Retours acceptés sous 30 jours si le produit ne correspond pas à votre commande.",
  },
];

export default function ProductPage() {
  return (
    <>
      <div className="container-p py-10 lg:py-14">
        <nav aria-label="Fil d'ariane" className="mb-6 text-xs text-ink-400">
          <ol className="flex items-center gap-1.5">
            <li><a href="/" className="hover:text-ink-700">Accueil</a></li>
            <li>/</li>
            <li className="text-ink-600">Moustiquaire magnétique</li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
          <ImageGallery visuals={MAIN_PRODUCT.visuals} productName={MAIN_PRODUCT.name} />

          <div>
            <div className="mb-1 flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-semibold text-brand-700">
                <PackageCheck className="h-3 w-3" /> En stock
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-ink-100 px-2.5 py-1 text-[11px] font-semibold text-ink-600">
                🇲🇦 Fabriqué au Maroc
              </span>
            </div>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">
              {MAIN_PRODUCT.name}
            </h1>
            <p className="mt-2 text-base text-ink-500">{MAIN_PRODUCT.tagline}</p>

            <div className="mt-4 flex items-center gap-2">
              <Stars rating={MAIN_PRODUCT.rating} />
              <span className="text-sm font-semibold text-ink-800">{MAIN_PRODUCT.rating}</span>
              <span className="text-sm text-ink-400">
                ({MAIN_PRODUCT.reviewCount.toLocaleString("fr-FR")} avis)
              </span>
            </div>

            <p className="mt-5 max-w-lg text-sm leading-relaxed text-ink-600">
              {MAIN_PRODUCT.description}
            </p>

            <ul className="mt-5 flex flex-col gap-2">
              {["Fermeture automatique par aimants", "Pose adhésive, sans perçage", "Toile invisible qui laisse passer l'air"].map(
                (item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-ink-600">
                    <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-brand-500" /> {item}
                  </li>
                )
              )}
            </ul>

            <div className="mt-8">
              <Configurator />
            </div>
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-2xl">
          <h2 className="mb-4 text-lg font-bold text-ink-900">En savoir plus</h2>
          <Accordion items={ACCORDION_ITEMS} defaultOpenIndex={0} />
        </div>
      </div>

      <BeforeAfter />
      <MeasureGuide />

      <StickyAddToCart productName={MAIN_PRODUCT.name} rating={MAIN_PRODUCT.rating} />
    </>
  );
}
