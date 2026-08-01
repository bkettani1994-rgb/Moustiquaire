import { Download, Ruler } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

const STEPS = [
  {
    title: "Mesurez la largeur",
    detail: "Trois points : haut, milieu, bas. Retenez la mesure la plus petite.",
  },
  {
    title: "Mesurez la hauteur",
    detail: "Trois points : gauche, centre, droite. Retenez la mesure la plus petite.",
  },
  {
    title: "Vérifiez le contour",
    detail: "La surface doit être plane et lisse pour une bonne adhérence des bandes.",
  },
  {
    title: "Reportez vos mesures",
    detail: "Saisissez-les directement dans le configurateur, au centimètre près.",
  },
];

export function MeasureGuide() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Guide pratique"
        title="Comment prendre vos mesures"
        description="Cinq minutes suffisent pour mesurer votre ouverture correctement."
      />
      <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2">
        {STEPS.map((step, i) => (
          <div key={step.title} className="flex gap-4 rounded-2xl border border-ink-100 bg-white p-5">
            <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-brand-50 text-sm font-bold text-brand-700">
              {i + 1}
            </span>
            <div>
              <h3 className="text-sm font-bold text-ink-900">{step.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-500">{step.detail}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-8 flex max-w-4xl flex-col items-center justify-between gap-4 rounded-2xl bg-ink-900 px-6 py-6 text-center sm:flex-row sm:text-left">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-white/10 text-brand-400">
            <Ruler className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-semibold text-white">Guide de prise de mesures illustré</p>
            <p className="text-xs text-white/60">Format PDF, à imprimer ou consulter hors ligne</p>
          </div>
        </div>
        <Button href="/guide-mesure.pdf" variant="brand" size="sm">
          <Download className="h-4 w-4" /> Télécharger le PDF
        </Button>
      </div>
    </Section>
  );
}
