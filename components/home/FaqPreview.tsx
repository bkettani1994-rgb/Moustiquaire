import Link from "next/link";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Accordion } from "@/components/ui/Accordion";
import { FAQ_ITEMS } from "@/lib/faq";
import { ArrowRight } from "lucide-react";

export function FaqPreview() {
  return (
    <Section>
      <SectionHeading eyebrow="FAQ" title="Vos questions, nos réponses" />
      <div className="mx-auto mt-12 max-w-2xl">
        <Accordion items={FAQ_ITEMS.slice(0, 5).map((f) => ({ title: f.question, content: f.answer }))} />
        <div className="mt-8 text-center">
          <Link
            href="/faq"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-800"
          >
            Voir toutes les questions <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </Section>
  );
}
