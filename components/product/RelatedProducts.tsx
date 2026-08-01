import Image from "next/image";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Stars } from "@/components/ui/Stars";
import { RELATED_PRODUCTS } from "@/lib/products";
import { formatMAD } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

export function RelatedProducts() {
  return (
    <Section className="bg-ink-50/50">
      <SectionHeading eyebrow="Cross-sell" title="Vous aimerez aussi" align="left" className="mx-0" />
      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {RELATED_PRODUCTS.map((p) => (
          <div
            key={p.id}
            className="group flex flex-col overflow-hidden rounded-3xl border border-ink-100 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
          >
            <div className="relative aspect-square overflow-hidden">
              <Image
                src={p.image}
                alt={p.name}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <Stars rating={p.rating} size={13} />
              <h3 className="mt-2 text-sm font-semibold text-ink-900">{p.name}</h3>
              <p className="mt-1 text-sm font-bold text-brand-700">{formatMAD(p.price)}</p>
              <Button variant="secondary" size="sm" className="mt-4">
                Ajouter au panier
              </Button>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
