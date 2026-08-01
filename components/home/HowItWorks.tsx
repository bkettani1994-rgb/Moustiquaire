import { Ruler, Factory, Truck, CheckCircle2 } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

const STEPS = [
  {
    icon: Ruler,
    title: "Choisissez vos dimensions",
    description: "Renseignez la largeur et la hauteur de votre ouverture dans notre configurateur.",
  },
  {
    icon: Factory,
    title: "Nous fabriquons",
    description: "Votre moustiquaire est découpée et assemblée sur mesure dans notre atelier.",
  },
  {
    icon: Truck,
    title: "Nous livrons",
    description: "Livraison partout au Maroc en 2 à 4 jours, offerte dès 800 DH d'achat.",
  },
  {
    icon: CheckCircle2,
    title: "Vous installez",
    description: "Fixation simple sans perçage complexe, en 10 à 15 minutes avec notre guide illustré.",
  },
];

export function HowItWorks() {
  return (
    <Section id="comment-ca-marche" className="bg-ink-50/50">
      <SectionHeading
        eyebrow="Comment ça marche"
        title="De la commande à l'installation en 4 étapes"
      />
      <div className="relative mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className="pointer-events-none absolute left-0 right-0 top-8 hidden h-px bg-ink-200 lg:block" />
        {STEPS.map((step, i) => (
          <Reveal key={step.title} delay={i * 0.1} className="relative text-center">
            <div className="relative z-10 mx-auto flex h-16 w-16 items-center justify-center rounded-full border-4 border-white bg-ink-900 text-white shadow-soft">
              <step.icon className="h-6 w-6" />
            </div>
            <span className="mx-auto mt-4 flex h-6 w-6 items-center justify-center rounded-full bg-brand-500 text-xs font-bold text-ink-900">
              {i + 1}
            </span>
            <h3 className="mt-3 text-base font-bold text-ink-900">{step.title}</h3>
            <p className="mx-auto mt-2 max-w-[220px] text-sm leading-relaxed text-ink-500">
              {step.description}
            </p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
