import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-ink-900 py-20 text-center text-white sm:py-24">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-brand-500/20 blur-3xl" />
      <div className="container-p relative">
        <h2 className="mx-auto max-w-xl text-balance text-3xl font-bold tracking-tight sm:text-4xl">
          Protégez votre maison aujourd&apos;hui
        </h2>
        <p className="mx-auto mt-4 max-w-md text-balance text-white/60">
          Configurez votre moustiquaire magnétique sur mesure en 2 minutes et recevez-la sous quelques jours.
        </p>
        <div className="mt-8 flex justify-center">
          <Button href="/produit" size="lg" variant="brand">
            Commander <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
