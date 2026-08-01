import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { FAQ_ITEMS } from "@/lib/faq";

export const metadata: Metadata = {
  title: "FAQ — Questions fréquentes",
  description:
    "Toutes les réponses à vos questions sur la prise de mesures, la fabrication, la livraison, l'installation et la garantie de nos moustiquaires sur mesure.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="Assistance"
        title="Questions fréquentes"
        description="Vous ne trouvez pas votre réponse ? Notre équipe est disponible par chat, téléphone ou email."
      />
      <div className="container-p py-14">
        <div className="mx-auto max-w-2xl">
          <Accordion items={FAQ_ITEMS.map((f) => ({ title: f.question, content: f.answer }))} />

          <div className="mt-12 rounded-3xl bg-ink-900 px-8 py-8 text-center text-white">
            <h2 className="text-xl font-bold">Une autre question ?</h2>
            <p className="mt-2 text-sm text-white/60">
              Notre équipe vous répond en moins de 24h.
            </p>
            <Button href="/contact" variant="brand" className="mt-5">
              Contactez-nous
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
