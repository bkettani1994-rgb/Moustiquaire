import type { Metadata } from "next";
import { Factory, Heart, Leaf, Users } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { StatsBar } from "@/components/home/StatsBar";
import { MeshArt } from "@/components/ui/MeshArt";

export const metadata: Metadata = {
  title: "À propos — Notre histoire",
  description:
    "Découvrez l'histoire d'Airnet, fabricant marocain de moustiquaires sur mesure engagé pour la qualité, la précision et la satisfaction client.",
  alternates: { canonical: "/a-propos" },
};

const VALUES = [
  { icon: Factory, title: "Fabrication locale", desc: "Un atelier au Maroc, une maîtrise complète de la chaîne de production." },
  { icon: Leaf, title: "Matériaux durables", desc: "Des toiles techniques choisies pour leur longévité et leur résistance." },
  { icon: Users, title: "Proximité client", desc: "Une équipe disponible pour vous accompagner du choix des mesures à l'installation." },
  { icon: Heart, title: "Exigence qualité", desc: "Un contrôle qualité rigoureux à chaque étape de fabrication." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Notre histoire"
        title="Fabricant marocain de moustiquaires sur mesure"
        description="Depuis nos débuts, nous avons une conviction simple : chaque fenêtre est différente, chaque moustiquaire devrait donc l'être aussi."
      />

      <Section>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-4xl">
            <MeshArt icon={Factory} label="Atelier de fabrication" variant="sand" />
          </div>
          <div>
            <SectionHeading
              align="left"
              eyebrow="Notre mission"
              title="Rendre le sur-mesure accessible à tous"
              className="mx-0"
            />
            <p className="mt-5 text-sm leading-relaxed text-ink-600">
              Airnet est née d&apos;un constat simple : les moustiquaires standard s&apos;adaptent rarement
              parfaitement aux fenêtres et portes marocaines. Nous avons construit un configurateur en
              ligne qui permet à chacun de commander une moustiquaire découpée exactement à ses
              dimensions, sans compromis sur la qualité.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink-600">
              Aujourd&apos;hui, notre atelier casablancais fabrique chaque commande à la main, avec un
              contrôle qualité strict avant expédition partout au Maroc.
            </p>
          </div>
        </div>
      </Section>

      <Section className="bg-ink-50/50">
        <SectionHeading eyebrow="Nos valeurs" title="Ce qui nous anime au quotidien" />
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v) => (
            <div key={v.title} className="rounded-3xl border border-ink-100 bg-white p-7">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                <v.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-base font-bold text-ink-900">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{v.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <StatsBar />

      <Section>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Notre équipe"
              title="Des artisans passionnés"
              className="mx-0"
            />
            <p className="mt-5 text-sm leading-relaxed text-ink-600">
              Techniciens, couturiers de toile et conseillers clients : notre équipe réunit tous les
              savoir-faire nécessaires pour livrer une moustiquaire qui dure dans le temps, avec un
              service humain et réactif.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-4xl">
            <MeshArt icon={Users} label="L'équipe Airnet" variant="dusk" />
          </div>
        </div>
      </Section>
    </>
  );
}
