"use client";

import { useState } from "react";
import { Check, Tag, X } from "lucide-react";
import { useCartStore } from "@/lib/cart-store";

export function PromoCodeForm() {
  const [code, setCode] = useState("");
  const [error, setError] = useState(false);
  const promoCode = useCartStore((s) => s.promoCode);
  const discount = useCartStore((s) => s.promoDiscountPercent);
  const applyPromo = useCartStore((s) => s.applyPromo);
  const clearPromo = useCartStore((s) => s.clearPromo);

  if (promoCode) {
    return (
      <div className="flex items-center justify-between rounded-2xl border border-brand-200 bg-brand-50 px-4 py-3">
        <span className="flex items-center gap-2 text-sm font-semibold text-brand-800">
          <Check className="h-4 w-4" /> Code {promoCode} appliqué (-{discount}%)
        </span>
        <button onClick={clearPromo} aria-label="Retirer le code promo" className="text-brand-700 hover:text-brand-900">
          <X className="h-4 w-4" />
        </button>
      </div>
    );
  }

  return (
    <div>
      <form
        className="flex items-center gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          const ok = applyPromo(code);
          setError(!ok);
        }}
      >
        <div className="relative flex-1">
          <Tag className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-300" />
          <input
            value={code}
            onChange={(e) => {
              setCode(e.target.value);
              setError(false);
            }}
            placeholder="Code promo (ex: BIENVENUE10)"
            className="h-11 w-full rounded-full border border-ink-200 pl-10 pr-4 text-sm focus:border-brand-400 focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="h-11 flex-shrink-0 rounded-full bg-ink-900 px-5 text-sm font-semibold text-white hover:bg-brand-600"
        >
          Appliquer
        </button>
      </form>
      {error && <p className="mt-2 text-xs text-red-500">Code invalide. Essayez BIENVENUE10.</p>}
    </div>
  );
}
