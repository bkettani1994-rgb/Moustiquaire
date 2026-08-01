"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { CheckCircle2, Home, Mail, PackageSearch, Truck } from "lucide-react";
import { Button } from "@/components/ui/Button";

function MerciContent() {
  const params = useSearchParams();
  const orderNumber = params.get("order") ?? "AN-000000";

  return (
    <div className="container-p flex flex-col items-center py-20 text-center lg:py-28">
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 14 }}
        className="flex h-24 w-24 items-center justify-center rounded-full bg-brand-50"
      >
        <motion.div
          initial={{ scale: 0, rotate: -45 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 220, damping: 12 }}
        >
          <CheckCircle2 className="h-12 w-12 text-brand-600" strokeWidth={1.6} />
        </motion.div>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.5 }}
        className="mt-7 text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl"
      >
        Merci pour votre commande !
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.5 }}
        className="mt-3 max-w-md text-balance text-ink-500"
      >
        Votre commande a bien été reçue et est en cours de préparation. Un email de confirmation
        vous a été envoyé.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55, duration: 0.5 }}
        className="mt-8 rounded-2xl border border-ink-100 bg-ink-50 px-8 py-5"
      >
        <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">Numéro de commande</p>
        <p className="mt-1 text-2xl font-bold tracking-wide text-ink-900">{orderNumber}</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65, duration: 0.5 }}
        className="mt-10 grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3"
      >
        {[
          { icon: Mail, title: "Confirmation envoyée", desc: "Vérifiez votre boîte mail" },
          { icon: PackageSearch, title: "Fabrication", desc: "3 à 5 jours ouvrés" },
          { icon: Truck, title: "Livraison", desc: "2 à 4 jours après expédition" },
        ].map((step) => (
          <div key={step.title} className="rounded-2xl border border-ink-100 bg-white p-5 text-left">
            <step.icon className="h-5 w-5 text-brand-600" />
            <p className="mt-3 text-sm font-semibold text-ink-900">{step.title}</p>
            <p className="text-xs text-ink-500">{step.desc}</p>
          </div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="mt-10"
      >
        <Button href="/" variant="brand">
          <Home className="h-4 w-4" /> Retour à l&apos;accueil
        </Button>
      </motion.div>
    </div>
  );
}

export default function MerciPage() {
  return (
    <Suspense fallback={null}>
      <MerciContent />
    </Suspense>
  );
}
