"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Pencil, Plus, Trash2 } from "lucide-react";
import { CartLine, useCartStore } from "@/lib/cart-store";
import { describeConfig, CONFIG_LIMITS } from "@/lib/pricing";
import { formatMAD, cn } from "@/lib/utils";

export function EditableCartLine({ line }: { line: CartLine }) {
  const [editing, setEditing] = useState(false);
  const removeLine = useCartStore((s) => s.removeLine);
  const updateLineConfig = useCartStore((s) => s.updateLineConfig);
  const desc = describeConfig(line.config);

  return (
    <div className="rounded-2xl border border-ink-100 bg-white p-5">
      <div className="flex gap-4">
        <div className="flex h-24 w-24 flex-shrink-0 items-center justify-center rounded-xl bg-brand-50 text-3xl">
          🪟
        </div>
        <div className="flex flex-1 flex-col">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[15px] font-semibold text-ink-900">Moustiquaire sur mesure</p>
              <p className="mt-0.5 text-sm text-ink-500">
                {desc.dimensions} · {desc.color} · {desc.mesh}
              </p>
              <p className="text-sm text-ink-500">
                {desc.system} · {desc.opening}
              </p>
            </div>
            <button
              onClick={() => removeLine(line.id)}
              className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-ink-400 hover:bg-red-50 hover:text-red-500"
              aria-label="Supprimer l'article"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 rounded-full border border-ink-200 px-2 py-1.5">
                <button
                  className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-ink-100 disabled:opacity-30"
                  disabled={line.config.quantity <= 1}
                  onClick={() =>
                    updateLineConfig(line.id, { ...line.config, quantity: line.config.quantity - 1 })
                  }
                  aria-label="Diminuer la quantité"
                >
                  <Minus className="h-3 w-3" />
                </button>
                <span className="w-5 text-center text-xs font-semibold">{line.config.quantity}</span>
                <button
                  className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-ink-100"
                  onClick={() =>
                    updateLineConfig(line.id, { ...line.config, quantity: line.config.quantity + 1 })
                  }
                  aria-label="Augmenter la quantité"
                >
                  <Plus className="h-3 w-3" />
                </button>
              </div>
              <button
                onClick={() => setEditing((v) => !v)}
                className={cn(
                  "flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors",
                  editing
                    ? "border-brand-500 bg-brand-50 text-brand-700"
                    : "border-ink-200 text-ink-600 hover:border-ink-400"
                )}
              >
                <Pencil className="h-3 w-3" /> Modifier les dimensions
              </button>
            </div>
            <span className="text-base font-bold text-ink-900">{formatMAD(line.breakdown.subtotal)}</span>
          </div>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {editing && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="mt-4 grid grid-cols-2 gap-4 border-t border-ink-100 pt-4">
              <label className="text-xs font-semibold text-ink-600">
                Largeur (cm)
                <input
                  type="number"
                  min={CONFIG_LIMITS.width.min}
                  max={CONFIG_LIMITS.width.max}
                  value={line.config.widthCm}
                  onChange={(e) =>
                    updateLineConfig(line.id, {
                      ...line.config,
                      widthCm: Math.min(
                        CONFIG_LIMITS.width.max,
                        Math.max(CONFIG_LIMITS.width.min, Number(e.target.value) || 0)
                      ),
                    })
                  }
                  className="mt-1 h-10 w-full rounded-lg border border-ink-200 px-3 text-sm font-medium focus:border-brand-400 focus:outline-none"
                />
              </label>
              <label className="text-xs font-semibold text-ink-600">
                Hauteur (cm)
                <input
                  type="number"
                  min={CONFIG_LIMITS.height.min}
                  max={CONFIG_LIMITS.height.max}
                  value={line.config.heightCm}
                  onChange={(e) =>
                    updateLineConfig(line.id, {
                      ...line.config,
                      heightCm: Math.min(
                        CONFIG_LIMITS.height.max,
                        Math.max(CONFIG_LIMITS.height.min, Number(e.target.value) || 0)
                      ),
                    })
                  }
                  className="mt-1 h-10 w-full rounded-lg border border-ink-200 px-3 text-sm font-medium focus:border-brand-400 focus:outline-none"
                />
              </label>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
