"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCartStore, cartSubtotal } from "@/lib/cart-store";
import { describeConfig } from "@/lib/pricing";
import { formatMAD, cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

export function CartDrawer() {
  const isOpen = useCartStore((s) => s.isDrawerOpen);
  const closeDrawer = useCartStore((s) => s.closeDrawer);
  const lines = useCartStore((s) => s.lines);
  const removeLine = useCartStore((s) => s.removeLine);
  const updateLineConfig = useCartStore((s) => s.updateLineConfig);
  const subtotal = cartSubtotal(lines);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-ink-900/40 backdrop-blur-[2px]"
            onClick={closeDrawer}
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col bg-white shadow-lift"
            role="dialog"
            aria-label="Panier"
          >
            <div className="flex items-center justify-between border-b border-ink-100 px-6 py-5">
              <h2 className="flex items-center gap-2 text-lg font-bold text-ink-900">
                <ShoppingBag className="h-5 w-5" /> Votre panier ({lines.length})
              </h2>
              <button
                onClick={closeDrawer}
                aria-label="Fermer le panier"
                className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-ink-50"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
                <ShoppingBag className="h-12 w-12 text-ink-200" />
                <p className="text-ink-500">Votre panier est vide pour le moment.</p>
                <Button href="/produit" onClick={closeDrawer} variant="brand">
                  Configurer ma moustiquaire
                </Button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-6 py-5">
                  <ul className="flex flex-col gap-5">
                    {lines.map((line) => {
                      const desc = describeConfig(line.config);
                      return (
                        <li key={line.id} className="flex gap-4 border-b border-ink-100 pb-5">
                          <div className="flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-xl bg-brand-50 text-2xl">
                            🪟
                          </div>
                          <div className="flex flex-1 flex-col gap-1">
                            <p className="text-sm font-semibold text-ink-900">
                              Moustiquaire sur mesure
                            </p>
                            <p className="text-xs text-ink-500">
                              {desc.dimensions} · {desc.color} · {desc.mesh}
                            </p>
                            <p className="text-xs text-ink-500">
                              {desc.system} · {desc.opening}
                            </p>
                            <div className="mt-1 flex items-center justify-between">
                              <div className="flex items-center gap-2 rounded-full border border-ink-200 px-1.5 py-1">
                                <button
                                  className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-ink-100 disabled:opacity-30"
                                  disabled={line.config.quantity <= 1}
                                  onClick={() =>
                                    updateLineConfig(line.id, {
                                      ...line.config,
                                      quantity: line.config.quantity - 1,
                                    })
                                  }
                                  aria-label="Diminuer la quantité"
                                >
                                  <Minus className="h-3 w-3" />
                                </button>
                                <span className="w-4 text-center text-xs font-semibold">
                                  {line.config.quantity}
                                </span>
                                <button
                                  className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-ink-100"
                                  onClick={() =>
                                    updateLineConfig(line.id, {
                                      ...line.config,
                                      quantity: line.config.quantity + 1,
                                    })
                                  }
                                  aria-label="Augmenter la quantité"
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>
                              <span className="text-sm font-bold text-ink-900">
                                {formatMAD(line.breakdown.subtotal)}
                              </span>
                            </div>
                          </div>
                          <button
                            onClick={() => removeLine(line.id)}
                            aria-label="Supprimer l'article"
                            className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-ink-400 hover:bg-red-50 hover:text-red-500"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="border-t border-ink-100 px-6 py-5">
                  <div className="mb-4 flex items-center justify-between text-base">
                    <span className="font-medium text-ink-600">Sous-total</span>
                    <span className="text-xl font-bold text-ink-900">{formatMAD(subtotal)}</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <Button href="/panier" onClick={closeDrawer} variant="secondary" className="w-full">
                      Voir le panier
                    </Button>
                    <Button href="/checkout" onClick={closeDrawer} variant="brand" className="w-full">
                      Commander
                    </Button>
                  </div>
                  <p className="mt-3 text-center text-xs text-ink-400">
                    Livraison offerte dès 800 DH · Paiement 100% sécurisé
                  </p>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
