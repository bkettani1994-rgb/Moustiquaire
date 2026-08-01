"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const STATS = [
  { value: 5280, suffix: "+", label: "Clients satisfaits" },
  { value: 8600, suffix: "+", label: "Moustiquaires livrées" },
  { value: 4.9, suffix: "/5", label: "Note moyenne", decimals: 1 },
  { value: 24, suffix: "h", label: "Réponse moyenne" },
];

function Counter({ value, decimals = 0 }: { value: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1400;
    const start = performance.now();
    let frame: number;
    function tick(now: number) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {decimals ? display.toFixed(decimals) : Math.round(display).toLocaleString("fr-FR")}
    </span>
  );
}

export function StatsBar() {
  return (
    <section className="border-y border-ink-100 bg-white py-12">
      <div className="container-p grid grid-cols-2 gap-8 sm:grid-cols-4">
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            className="text-center"
          >
            <p className="text-3xl font-bold text-ink-900 sm:text-4xl">
              <Counter value={stat.value} decimals={stat.decimals} />
              {stat.suffix}
            </p>
            <p className="mt-1 text-xs font-medium text-ink-500 sm:text-sm">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
