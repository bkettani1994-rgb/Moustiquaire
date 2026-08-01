import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { LegalContent } from "@/components/ui/LegalContent";

export const metadata: Metadata = {
  title: "Politique de retour",
  description: "Conditions de retour et de remboursement pour vos moustiquaires sur mesure Airnet.",
  alternates: { canonical: "/retours" },
};

const SECTIONS = [
  {
    heading: "1. Délai de retour",
    body: [
      "Vous disposez de 30 jours calendaires à compter de la réception de votre commande pour demander un retour, si le produit ne correspond pas à votre commande initiale (erreur de fabrication, dimensions incorrectes de notre fait, défaut de matériau).",
    ],
  },
  {
    heading: "2. Produits sur mesure",
    body: [
      "Nos moustiquaires étant fabriquées sur mesure selon les dimensions que vous avez renseignées, elles ne peuvent être reprises pour cause de simple changement d'avis une fois la fabrication lancée, sauf défaut avéré du produit livré.",
      "Si l'erreur de dimensions provient d'une erreur de saisie de votre part, une nouvelle fabrication peut être proposée avec des frais de matière réduits.",
    ],
  },
  {
    heading: "3. Comment initier un retour",
    body: [
      "Contactez notre service client via le formulaire de contact ou par téléphone en indiquant votre numéro de commande et le motif du retour, accompagné de photos si le produit est défectueux.",
      "Notre équipe vous confirmera l'éligibilité du retour et vous communiquera la marche à suivre sous 48h ouvrées.",
    ],
  },
  {
    heading: "4. Remboursement",
    body: [
      "Après réception et contrôle du produit retourné, le remboursement est effectué sous 7 jours ouvrés via le moyen de paiement utilisé lors de la commande, ou par virement bancaire pour les paiements à la livraison.",
    ],
  },
  {
    heading: "5. Produits non retournables",
    body: [
      "Les toiles découpées sur mesure endommagées après installation par une mauvaise manipulation ne sont pas éligibles au retour ou au remboursement.",
    ],
  },
];

export default function RetoursPage() {
  return (
    <>
      <PageHero eyebrow="Service client" title="Politique de retour" />
      <LegalContent sections={SECTIONS} updatedAt="1 août 2026" />
    </>
  );
}
