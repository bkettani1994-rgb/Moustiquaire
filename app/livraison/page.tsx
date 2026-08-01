import type { Metadata } from "next";
import { Package, Truck, MapPin, Clock } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Livraison",
  description:
    "Découvrez nos délais de fabrication et de livraison, les zones desservies et les frais de port pour vos moustiquaires sur mesure.",
  alternates: { canonical: "/livraison" },
};

const STEPS = [
  { icon: Package, title: "Fabrication", value: "3 à 5 jours ouvrés", desc: "Découpe et assemblage sur mesure en atelier." },
  { icon: Truck, title: "Expédition", value: "2 à 4 jours ouvrés", desc: "Remise au transporteur partenaire après contrôle qualité." },
  { icon: MapPin, title: "Zones desservies", value: "Tout le Maroc", desc: "Livraison dans les 12 régions, y compris zones périurbaines." },
  { icon: Clock, title: "Suivi de commande", value: "SMS + email", desc: "Numéro de suivi transmis dès l'expédition." },
];

export default function LivraisonPage() {
  return (
    <>
      <PageHero
        eyebrow="Informations"
        title="Livraison"
        description="Tout ce qu'il faut savoir sur la fabrication et l'acheminement de votre commande."
      />
      <Section>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s) => (
            <div key={s.title} className="rounded-2xl border border-ink-100 bg-white p-6">
              <s.icon className="h-6 w-6 text-brand-600" />
              <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-ink-400">{s.title}</p>
              <p className="mt-1 text-lg font-bold text-ink-900">{s.value}</p>
              <p className="mt-1 text-sm text-ink-500">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-14 max-w-3xl">
          <h2 className="mb-3 text-lg font-bold text-ink-900">Frais de livraison</h2>
          <p className="text-sm leading-relaxed text-ink-600">
            La livraison est offerte pour toute commande à partir de 800 DH. En dessous de ce montant,
            des frais de livraison forfaitaires de 49 DH s&apos;appliquent, quel que soit le nombre
            d&apos;articles commandés.
          </p>

          <h2 className="mb-3 mt-8 text-lg font-bold text-ink-900">Réception de votre commande</h2>
          <p className="text-sm leading-relaxed text-ink-600">
            Votre moustiquaire est livrée à l&apos;adresse indiquée lors de la commande. Vérifiez l&apos;état
            du colis à la réception : en cas d&apos;anomalie, contactez notre service client sous 48h
            avec des photos à l&apos;appui.
          </p>

          <h2 className="mb-3 mt-8 text-lg font-bold text-ink-900">Retard de livraison</h2>
          <p className="text-sm leading-relaxed text-ink-600">
            En cas de retard exceptionnel (approvisionnement, aléas transporteur), vous êtes informé
            par email ou SMS avec une nouvelle estimation de livraison.
          </p>
        </div>
      </Section>
    </>
  );
}
