import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { LegalContent } from "@/components/ui/LegalContent";

export const metadata: Metadata = {
  title: "Conditions générales de vente",
  description: "Conditions générales de vente applicables aux commandes passées sur Airnet.",
  alternates: { canonical: "/cgv" },
};

const SECTIONS = [
  {
    heading: "1. Objet",
    body: [
      "Les présentes conditions générales de vente (CGV) régissent les relations contractuelles entre Airnet et toute personne effectuant un achat sur le site airnet.ma, ci-après le « Client ».",
    ],
  },
  {
    heading: "2. Produits et configuration sur mesure",
    body: [
      "Les moustiquaires proposées sont fabriquées sur mesure selon les dimensions, couleurs et options sélectionnées par le Client dans le configurateur en ligne. Le Client est seul responsable de l'exactitude des mesures renseignées.",
      "Le prix affiché est calculé automatiquement en fonction de la surface, de la couleur et des options choisies, et inclut la fabrication du produit configuré.",
    ],
  },
  {
    heading: "3. Commande",
    body: [
      "Toute commande passée sur le site vaut acceptation sans réserve des présentes CGV. Un email de confirmation est envoyé au Client après validation du paiement.",
    ],
  },
  {
    heading: "4. Prix et paiement",
    body: [
      "Les prix sont indiqués en dirhams marocains (DH), toutes taxes comprises. Le paiement peut être effectué par carte bancaire, virement ou à la livraison, selon les modalités présentées lors du passage de commande.",
    ],
  },
  {
    heading: "5. Livraison",
    body: [
      "Les délais de fabrication et de livraison sont indiqués sur la page dédiée. Ils sont donnés à titre indicatif et peuvent varier selon la charge de production et les conditions de transport.",
    ],
  },
  {
    heading: "6. Garantie",
    body: [
      "Les produits sont garantis 2 ans contre les défauts de fabrication de la toile, de la couture et de la bande magnétique, dans des conditions d'usage normales.",
    ],
  },
  {
    heading: "7. Droit de rétractation",
    body: [
      "Conformément à la réglementation applicable aux produits personnalisés, le droit de rétractation ne s'applique pas aux moustiquaires fabriquées sur mesure, sauf défaut de conformité du produit livré.",
    ],
  },
  {
    heading: "8. Litiges",
    body: [
      "Les présentes CGV sont soumises au droit marocain. En cas de litige, une solution amiable sera recherchée avant toute action judiciaire.",
    ],
  },
];

export default function CgvPage() {
  return (
    <>
      <PageHero eyebrow="Informations légales" title="Conditions générales de vente" />
      <LegalContent sections={SECTIONS} updatedAt="1 août 2026" />
    </>
  );
}
