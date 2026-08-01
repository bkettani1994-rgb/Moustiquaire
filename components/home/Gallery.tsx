import { Home, Sofa, AppWindow, ZoomIn, UtensilsCrossed } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { MeshArt } from "@/components/ui/MeshArt";

const PHOTOS = [
  { icon: Home, label: "Maison", variant: "sand" as const, span: "sm:row-span-2" },
  { icon: ZoomIn, label: "Zoom produit", variant: "ink" as const, span: "" },
  { icon: AppWindow, label: "Fenêtre", variant: "brand" as const, span: "" },
  { icon: Sofa, label: "Lifestyle", variant: "sage" as const, span: "sm:col-span-2" },
  { icon: UtensilsCrossed, label: "Cuisine", variant: "dusk" as const, span: "" },
];

export function Gallery() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Galerie"
        title="Dans le quotidien de nos clients"
        description="Lifestyle, détails de fabrication et installations réelles."
      />
      <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-rows-2 lg:grid-cols-4">
        {PHOTOS.map((photo, i) => (
          <Reveal key={photo.label + i} delay={i * 0.06} className={photo.span}>
            <div className="group relative h-full min-h-[160px] w-full overflow-hidden rounded-3xl">
              <MeshArt
                icon={photo.icon}
                label={photo.label}
                variant={photo.variant}
                className="transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
