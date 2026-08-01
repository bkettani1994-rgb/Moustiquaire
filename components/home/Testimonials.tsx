"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, BadgeCheck } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Stars } from "@/components/ui/Stars";
import { TESTIMONIALS } from "@/lib/testimonials";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const perPage = 3;
  const pageCount = Math.ceil(TESTIMONIALS.length / perPage);

  const page = TESTIMONIALS.slice(index * perPage, index * perPage + perPage);
  const visible = page.length ? page : TESTIMONIALS.slice(0, perPage);

  function go(dir: 1 | -1) {
    setIndex((i) => (i + dir + pageCount) % pageCount);
  }

  return (
    <Section className="bg-ink-50/50">
      <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
        <SectionHeading
          align="left"
          eyebrow="Avis clients"
          title="Ce que disent nos clients"
          className="mx-0"
        />
        <div className="flex items-center gap-2">
          <button
            onClick={() => go(-1)}
            aria-label="Avis précédents"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-200 bg-white hover:border-brand-400"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={() => go(1)}
            aria-label="Avis suivants"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-200 bg-white hover:border-brand-400"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="wait">
          {visible.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="flex flex-col rounded-3xl border border-ink-100 bg-white p-6 shadow-soft"
            >
              <Stars rating={t.rating} />
              <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-600">
                &ldquo;{t.comment}&rdquo;
              </p>
              <div className="mt-6 flex items-center gap-3">
                <Image
                  src={t.avatar}
                  alt={t.name}
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-full object-cover"
                />
                <div>
                  <p className="flex items-center gap-1 text-sm font-semibold text-ink-900">
                    {t.name}
                    {t.verified && <BadgeCheck className="h-3.5 w-3.5 text-brand-500" />}
                  </p>
                  <p className="text-xs text-ink-400">{t.city}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </Section>
  );
}
