import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { LegalContent } from "@/components/ui/LegalContent";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Comment Airnet collecte, utilise et protège vos données personnelles.",
  alternates: { canonical: "/confidentialite" },
};

const SECTIONS = [
  {
    heading: "1. Données collectées",
    body: [
      "Lors de votre commande ou de votre navigation, nous collectons certaines données personnelles : nom, prénom, adresse email, numéro de téléphone, adresse de livraison, ainsi que les préférences de configuration produit.",
    ],
  },
  {
    heading: "2. Finalités du traitement",
    body: [
      "Ces données sont utilisées pour traiter vos commandes, assurer la livraison, vous contacter en cas de besoin, améliorer notre service client, et, avec votre consentement, vous envoyer notre newsletter.",
    ],
  },
  {
    heading: "3. Partage des données",
    body: [
      "Vos données ne sont jamais vendues à des tiers. Elles peuvent être partagées avec nos prestataires de livraison et de paiement, dans la seule mesure nécessaire à l'exécution de votre commande.",
    ],
  },
  {
    heading: "4. Conservation",
    body: [
      "Vos données sont conservées pendant la durée nécessaire à la gestion de la relation commerciale, augmentée des durées de conservation légales applicables.",
    ],
  },
  {
    heading: "5. Vos droits",
    body: [
      "Conformément à la loi 09-08 relative à la protection des données personnelles, vous disposez d'un droit d'accès, de rectification, d'opposition et de suppression de vos données. Vous pouvez exercer ces droits en nous contactant à contact@airnet.ma.",
    ],
  },
  {
    heading: "6. Cookies",
    body: [
      "Notre site utilise des cookies fonctionnels nécessaires au bon fonctionnement du panier et de la navigation, ainsi que des cookies de mesure d'audience. Vous pouvez gérer vos préférences via les paramètres de votre navigateur.",
    ],
  },
];

export default function ConfidentialitePage() {
  return (
    <>
      <PageHero eyebrow="Informations légales" title="Politique de confidentialité" />
      <LegalContent sections={SECTIONS} updatedAt="1 août 2026" />
    </>
  );
}
