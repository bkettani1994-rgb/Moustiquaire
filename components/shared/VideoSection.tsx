"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { IMAGES } from "@/lib/images";

export function VideoSection() {
  const [playing, setPlaying] = useState(false);

  return (
    <Section>
      <SectionHeading
        eyebrow="En vidéo"
        title="Voir le produit en situation"
        description="Découvrez la fabrication, l'installation et le rendu final en 90 secondes."
      />
      <div className="mx-auto mt-12 max-w-4xl">
        <div className="relative aspect-video overflow-hidden rounded-3xl bg-ink-900 shadow-lift">
          {!playing ? (
            <button
              onClick={() => setPlaying(true)}
              className="group absolute inset-0 h-full w-full"
              aria-label="Lancer la vidéo de présentation"
            >
              <Image
                src={IMAGES.aboutWorkshop}
                alt="Aperçu vidéo de fabrication Airnet"
                fill
                sizes="(max-width: 1024px) 100vw, 800px"
                className="object-cover opacity-80 transition-opacity group-hover:opacity-60"
              />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white/95 shadow-lift transition-transform group-hover:scale-110">
                  <Play className="ml-1 h-8 w-8 fill-ink-900 text-ink-900" />
                </span>
              </span>
            </button>
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-white">
              <div className="h-10 w-10 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              <p className="text-sm text-white/70">La vidéo se charge…</p>
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
