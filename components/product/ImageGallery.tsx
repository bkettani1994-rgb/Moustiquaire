"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ZoomIn } from "lucide-react";
import { cn } from "@/lib/utils";
import { MeshArt } from "@/components/ui/MeshArt";
import { ICON_MAP } from "@/lib/icon-map";
import type { ProductVisual } from "@/lib/products";

export function ImageGallery({ visuals, productName }: { visuals: ProductVisual[]; productName: string }) {
  const [active, setActive] = useState(0);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const [zooming, setZooming] = useState(false);
  const current = visuals[active];

  return (
    <div>
      <div
        className="relative aspect-square w-full overflow-hidden rounded-3xl bg-ink-50"
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          setZoomPos({
            x: ((e.clientX - rect.left) / rect.width) * 100,
            y: ((e.clientY - rect.top) / rect.height) * 100,
          });
        }}
        onMouseEnter={() => setZooming(true)}
        onMouseLeave={() => setZooming(false)}
      >
        <motion.div
          key={active}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0"
          style={
            zooming
              ? { transform: "scale(1.5)", transformOrigin: `${zoomPos.x}% ${zoomPos.y}%` }
              : undefined
          }
        >
          <MeshArt
            icon={ICON_MAP[current.iconKey]}
            label={`${productName} — ${current.label}`}
            variant={current.variant}
            className="transition-transform duration-200"
          />
        </motion.div>
        <span className="pointer-events-none absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-medium text-ink-600 backdrop-blur">
          <ZoomIn className="h-3.5 w-3.5" /> Survoler pour zoomer
        </span>
      </div>

      <div className="mt-4 grid grid-cols-5 gap-3">
        {visuals.map((visual, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={cn(
              "relative aspect-square overflow-hidden rounded-xl border-2 transition-all",
              active === i ? "border-brand-500" : "border-transparent hover:border-ink-200"
            )}
            aria-label={`Voir : ${visual.label}`}
            aria-current={active === i}
          >
            <MeshArt icon={ICON_MAP[visual.iconKey]} variant={visual.variant} />
          </button>
        ))}
      </div>
    </div>
  );
}
