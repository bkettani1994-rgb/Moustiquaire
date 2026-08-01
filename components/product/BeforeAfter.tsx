"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { GitCompareArrows } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { IMAGES } from "@/lib/images";

export function BeforeAfter() {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  function updateFromClientX(clientX: number) {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, pct)));
  }

  return (
    <Section>
      <SectionHeading
        eyebrow="Comparateur"
        title="Avant / Après installation"
        description="Faites glisser le curseur pour voir la différence."
      />
      <div
        ref={containerRef}
        className="relative mx-auto mt-12 aspect-[16/9] w-full max-w-4xl select-none overflow-hidden rounded-3xl shadow-lift"
        onMouseMove={(e) => dragging.current && updateFromClientX(e.clientX)}
        onMouseUp={() => (dragging.current = false)}
        onMouseLeave={() => (dragging.current = false)}
        onTouchMove={(e) => updateFromClientX(e.touches[0].clientX)}
      >
        <Image
          src={IMAGES.afterClean}
          alt="Fenêtre avec moustiquaire installée"
          fill
          sizes="(max-width: 1024px) 100vw, 900px"
          className="object-cover"
        />
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${position}%` }}
        >
          <Image
            src={IMAGES.beforeMessy}
            alt="Fenêtre sans moustiquaire"
            fill
            sizes="(max-width: 1024px) 100vw, 900px"
            className="object-cover"
          />
        </div>

        <span
          className="absolute bottom-4 left-4 rounded-full bg-ink-900/70 px-3 py-1 text-xs font-semibold text-white"
          style={{ opacity: position > 15 ? 1 : 0 }}
        >
          Avant
        </span>
        <span
          className="absolute bottom-4 right-4 rounded-full bg-brand-500 px-3 py-1 text-xs font-semibold text-ink-900"
          style={{ opacity: position < 85 ? 1 : 0 }}
        >
          Après
        </span>

        <div
          className="absolute inset-y-0 z-10 flex w-0.5 -translate-x-1/2 cursor-ew-resize items-center bg-white"
          style={{ left: `${position}%` }}
          onMouseDown={() => (dragging.current = true)}
        >
          <span className="flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full bg-white shadow-lift">
            <GitCompareArrows className="h-4 w-4 text-ink-900" />
          </span>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          className="absolute inset-x-0 bottom-2 z-20 mx-auto w-[90%] opacity-0"
          aria-label="Curseur de comparaison avant/après"
        />
      </div>
    </Section>
  );
}
