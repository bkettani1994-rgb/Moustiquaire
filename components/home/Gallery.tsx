import Image from "next/image";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { IMAGES } from "@/lib/images";

const PHOTOS = [
  { src: IMAGES.galleryHouse, label: "Maison", span: "sm:row-span-2" },
  { src: IMAGES.productZoom, label: "Zoom produit", span: "" },
  { src: IMAGES.heroWindow, label: "Fenêtre", span: "" },
  { src: IMAGES.galleryLiving, label: "Lifestyle", span: "sm:col-span-2" },
  { src: IMAGES.galleryKitchen, label: "Cuisine", span: "" },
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
              <Image
                src={photo.src}
                alt={photo.label}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink-900 opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
                {photo.label}
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
