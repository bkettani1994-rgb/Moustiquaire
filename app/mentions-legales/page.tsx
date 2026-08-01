import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { LegalContent } from "@/components/ui/LegalContent";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Informations légales concernant l'éditeur du site Airnet.",
  alternates: { canonical: "/mentions-legales" },
};

const SECTIONS = [
  {
    heading: "Éditeur du site",
    body: [
      "Le site airnet.ma est édité par Airnet SARL, société immatriculée au Registre du Commerce de Casablanca, dont le siège social est situé Zone industrielle, Casablanca, Maroc.",
      "Numéro de téléphone : +212 522 00 00 00 — Email : contact@airnet.ma",
    ],
  },
  {
    heading: "Directeur de la publication",
    body: ["La direction de la publication est assurée par la direction générale d'Airnet SARL."],
  },
  {
    heading: "Hébergement",
    body: [
      "Le site est hébergé par un prestataire d'hébergement cloud sécurisé, garantissant la disponibilité et la protection des données du site.",
    ],
  },
  {
    heading: "Propriété intellectuelle",
    body: [
      "L'ensemble des contenus présents sur ce site (textes, images, logos, éléments graphiques) est protégé par le droit d'auteur et demeure la propriété exclusive d'Airnet SARL, sauf mention contraire.",
    ],
  },
  {
    heading: "Responsabilité",
    body: [
      "Airnet s'efforce d'assurer l'exactitude des informations diffusées sur le site, sans toutefois pouvoir garantir l'absence totale d'erreurs ou d'omissions.",
    ],
  },
];

export default function MentionsLegalesPage() {
  return (
    <>
      <PageHero eyebrow="Informations légales" title="Mentions légales" />
      <LegalContent sections={SECTIONS} updatedAt="1 août 2026" />
    </>
  );
}
