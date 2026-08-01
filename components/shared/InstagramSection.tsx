import { Instagram, Home, Sofa, AppWindow, BedDouble, UtensilsCrossed, DoorOpen } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { MeshArt } from "@/components/ui/MeshArt";

const POSTS = [
  { icon: Home, variant: "brand" as const },
  { icon: UtensilsCrossed, variant: "sage" as const },
  { icon: Sofa, variant: "sand" as const },
  { icon: BedDouble, variant: "dusk" as const },
  { icon: AppWindow, variant: "ink" as const },
  { icon: DoorOpen, variant: "brand" as const },
];

export function InstagramSection() {
  return (
    <Section className="pt-0">
      <div className="flex flex-col items-center text-center">
        <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-brand-50 text-brand-600">
          <Instagram className="h-5 w-5" />
        </span>
        <h2 className="text-2xl font-bold text-ink-900">@airnet.ma</h2>
        <p className="mt-2 text-sm text-ink-500">Suivez-nous pour de l&apos;inspiration déco et nos coulisses d&apos;atelier.</p>
      </div>
      <div className="mt-8 grid grid-cols-3 gap-3 sm:grid-cols-6">
        {POSTS.map((post, i) => (
          <a
            key={i}
            href="#"
            className="group relative aspect-square overflow-hidden rounded-2xl"
            aria-label="Voir la publication Instagram"
          >
            <MeshArt icon={post.icon} variant={post.variant} className="transition-transform duration-500 group-hover:scale-110" />
            <div className="absolute inset-0 flex items-center justify-center bg-ink-900/0 transition-colors group-hover:bg-ink-900/30">
              <Instagram className="h-5 w-5 text-white opacity-0 transition-opacity group-hover:opacity-100" />
            </div>
          </a>
        ))}
      </div>
    </Section>
  );
}
