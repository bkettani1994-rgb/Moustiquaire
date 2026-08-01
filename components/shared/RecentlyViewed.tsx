"use client";

import Image from "next/image";
import { useRecentlyViewed } from "@/lib/recently-viewed";
import { formatMAD } from "@/lib/utils";
import { Section, SectionHeading } from "@/components/ui/Section";

export function RecentlyViewed({ excludeId }: { excludeId?: string }) {
  const items = useRecentlyViewed(excludeId);

  if (items.length === 0) return null;

  return (
    <Section className="pt-0">
      <SectionHeading eyebrow="Historique" title="Récemment consultés" align="left" className="mx-0" />
      <div className="mt-8 flex gap-4 overflow-x-auto pb-2">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex w-40 flex-shrink-0 flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white"
          >
            <div className="relative aspect-square">
              <Image src={item.image} alt={item.name} fill sizes="160px" className="object-cover" />
            </div>
            <div className="p-3">
              <p className="truncate text-xs font-medium text-ink-700">{item.name}</p>
              <p className="mt-0.5 text-xs font-bold text-brand-700">{formatMAD(item.price)}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
