"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Stars } from "@/components/ui/Stars";
import { IMAGES } from "@/lib/images";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-50/70 via-white to-white">
      <div className="pointer-events-none absolute -top-24 right-[-10%] h-[420px] w-[420px] rounded-full bg-brand-200/40 blur-3xl" />
      <div className="pointer-events-none absolute left-[-8%] top-40 h-[300px] w-[300px] rounded-full bg-brand-100/60 blur-3xl" />

      <div className="container-p relative grid grid-cols-1 items-center gap-12 py-14 lg:grid-cols-2 lg:gap-10 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-1.5 text-xs font-semibold text-brand-700">
            🇲🇦 Fabrication sur mesure au Maroc
          </span>
          <h1 className="text-balance text-4xl font-bold leading-[1.08] tracking-tight text-ink-900 sm:text-5xl lg:text-[3.4rem]">
            Moustiquaire sur mesure fabriquée spécialement pour vos fenêtres.
          </h1>
          <p className="mt-5 max-w-lg text-balance text-lg leading-relaxed text-ink-500">
            Protection efficace contre les insectes tout en laissant entrer l&apos;air.
            Dimensions, couleur et système au choix — le prix s&apos;affiche en direct.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href="/produit" size="lg" variant="brand">
              Commander maintenant <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="#comment-ca-marche" size="lg" variant="secondary">
              <PlayCircle className="h-4 w-4" /> Découvrir
            </Button>
          </div>

          <div className="mt-9 flex items-center gap-4">
            <div className="flex -space-x-3">
              {[3, 8, 15, 22].map((n) => (
                <Image
                  key={n}
                  src={`https://i.pravatar.cc/64?img=${n}`}
                  alt=""
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-full border-2 border-white object-cover"
                />
              ))}
            </div>
            <div>
              <Stars rating={4.9} />
              <p className="mt-0.5 text-sm font-medium text-ink-600">
                Plus de 5000 clients satisfaits
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          className="relative"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-4xl shadow-lift sm:aspect-[5/5.5]">
            <Image
              src={IMAGES.heroLifestyle}
              alt="Salon lumineux protégé par une moustiquaire sur mesure Airnet"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="absolute -left-4 bottom-6 flex items-center gap-3 rounded-2xl bg-white px-4 py-3.5 shadow-lift sm:-left-8 sm:bottom-10"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-100 text-lg">
              ★
            </span>
            <div>
              <p className="text-sm font-bold leading-none text-ink-900">4.9 / 5</p>
              <p className="mt-1 text-xs text-ink-500">+5000 clients satisfaits</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.6 }}
            className="absolute -right-4 top-8 hidden animate-float items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-lift sm:-right-6 sm:flex"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink-900 text-white">
              ✓
            </span>
            <div>
              <p className="text-xs font-semibold text-ink-900">Découpe précise</p>
              <p className="text-[11px] text-ink-500">Au millimètre près</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
