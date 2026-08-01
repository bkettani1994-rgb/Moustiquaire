import { Factory, ShieldCheck, Sparkles, Wrench } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

const CARDS = [
  {
    icon: Factory,
    title: "Fabrication locale",
    description: "Chaque moustiquaire est produite dans notre atelier au Maroc, sous contrôle qualité strict.",
  },
  {
    icon: Sparkles,
    title: "Découpe ultra précise",
    description: "Vos dimensions exactes, au centimètre près, pour un ajustement parfait à votre ouverture.",
  },
  {
    icon: Wrench,
    title: "Installation facile",
    description: "Kit de fixation inclus et notice illustrée : posez votre moustiquaire en moins de 15 minutes.",
  },
  {
    icon: ShieldCheck,
    title: "Garantie 2 ans",
    description: "Cadre, mécanisme et toile garantis. Nous restons à vos côtés après l'achat.",
  },
];

export function WhyUs() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Pourquoi nous choisir"
        title="Une fabrication pensée pour durer"
        description="Du choix de la toile à l'installation, chaque détail est conçu pour vous simplifier la vie."
      />
      <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {CARDS.map((card, i) => (
          <Reveal key={card.title} delay={i * 0.08}>
            <div className="group h-full rounded-3xl border border-ink-100 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-500 group-hover:text-ink-900">
                <card.icon className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-base font-bold text-ink-900">{card.title}</h3>
              <p className="text-sm leading-relaxed text-ink-500">{card.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
