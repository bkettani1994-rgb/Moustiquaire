"use client";

import { motion } from "framer-motion";
import { Truck } from "lucide-react";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/pricing";
import { formatMAD } from "@/lib/utils";

export function FreeShippingProgress({ subtotal }: { subtotal: number }) {
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const percent = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const reached = remaining === 0;

  return (
    <div className="rounded-2xl border border-ink-100 bg-white p-5">
      <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-ink-800">
        <Truck className="h-4 w-4 text-brand-600" />
        {reached ? (
          <span>Livraison offerte débloquée 🎉</span>
        ) : (
          <span>
            Plus que <span className="text-brand-700">{formatMAD(remaining)}</span> pour la livraison offerte
          </span>
        )}
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-ink-100">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="h-full rounded-full bg-brand-500"
        />
      </div>
    </div>
  );
}
