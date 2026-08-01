"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { NetConfig, PriceBreakdown, calculatePrice } from "./pricing";

export interface CartLine {
  id: string;
  config: NetConfig;
  breakdown: PriceBreakdown;
  addedAt: number;
}

interface CartState {
  lines: CartLine[];
  promoCode: string | null;
  promoDiscountPercent: number;
  isDrawerOpen: boolean;
  addLine: (config: NetConfig) => void;
  removeLine: (id: string) => void;
  updateLineConfig: (id: string, config: NetConfig) => void;
  applyPromo: (code: string) => boolean;
  clearPromo: () => void;
  clearCart: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
  toggleDrawer: () => void;
}

const VALID_PROMOS: Record<string, number> = {
  BIENVENUE10: 10,
  ETE15: 15,
};

function makeId() {
  return `line_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      promoCode: null,
      promoDiscountPercent: 0,
      isDrawerOpen: false,
      addLine: (config) =>
        set((state) => ({
          lines: [
            ...state.lines,
            {
              id: makeId(),
              config,
              breakdown: calculatePrice(config),
              addedAt: Date.now(),
            },
          ],
          isDrawerOpen: true,
        })),
      removeLine: (id) =>
        set((state) => ({ lines: state.lines.filter((l) => l.id !== id) })),
      updateLineConfig: (id, config) =>
        set((state) => ({
          lines: state.lines.map((l) =>
            l.id === id ? { ...l, config, breakdown: calculatePrice(config) } : l
          ),
        })),
      applyPromo: (code) => {
        const normalized = code.trim().toUpperCase();
        const discount = VALID_PROMOS[normalized];
        if (discount) {
          set({ promoCode: normalized, promoDiscountPercent: discount });
          return true;
        }
        return false;
      },
      clearPromo: () => set({ promoCode: null, promoDiscountPercent: 0 }),
      clearCart: () => set({ lines: [], promoCode: null, promoDiscountPercent: 0 }),
      openDrawer: () => set({ isDrawerOpen: true }),
      closeDrawer: () => set({ isDrawerOpen: false }),
      toggleDrawer: () => set((state) => ({ isDrawerOpen: !state.isDrawerOpen })),
    }),
    {
      name: "airnet-cart",
      partialize: (state) => ({
        lines: state.lines,
        promoCode: state.promoCode,
        promoDiscountPercent: state.promoDiscountPercent,
      }),
    }
  )
);

export function cartSubtotal(lines: CartLine[]): number {
  return lines.reduce((sum, l) => sum + l.breakdown.subtotal, 0);
}

export function cartItemCount(lines: CartLine[]): number {
  return lines.reduce((sum, l) => sum + l.config.quantity, 0);
}
