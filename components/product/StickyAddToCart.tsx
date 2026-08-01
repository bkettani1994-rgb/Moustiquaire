"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Stars } from "@/components/ui/Stars";
import { formatMAD } from "@/lib/utils";
import { MIN_BILLABLE_M2, PRICE_PER_M2 } from "@/lib/pricing";

export function StickyAddToCart({
  productName,
  rating,
}: {
  productName: string;
  rating: number;
}) {
  const [visible, setVisible] = useState(false);
  const startingPrice = MIN_BILLABLE_M2 * PRICE_PER_M2;

  useEffect(() => {
    const target = document.getElementById("configurateur");
    if (!target) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      { threshold: 0 }
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-ink-100 bg-white/95 backdrop-blur-md shadow-lift"
        >
          <div className="container-p flex items-center justify-between gap-4 py-3">
            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-ink-900">{productName}</p>
              <Stars rating={rating} size={12} />
            </div>
            <p className="text-sm text-ink-500">
              À partir de <span className="text-lg font-bold text-ink-900">{formatMAD(startingPrice)}</span>
            </p>
            <a
              href="#configurateur"
              className="rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-ink-900 transition-colors hover:bg-brand-600"
            >
              Configurer et acheter
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
