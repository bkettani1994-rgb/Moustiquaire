"use client";

import Link from "next/link";
import { ShoppingBag, ArrowLeft, Lock, Truck, ShieldCheck } from "lucide-react";
import { useCartStore, cartSubtotal } from "@/lib/cart-store";
import { FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING_FEE } from "@/lib/pricing";
import { formatMAD } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { EditableCartLine } from "@/components/cart/EditableCartLine";
import { FreeShippingProgress } from "@/components/cart/FreeShippingProgress";
import { PromoCodeForm } from "@/components/cart/PromoCodeForm";

export default function CartPage() {
  const lines = useCartStore((s) => s.lines);
  const promoDiscountPercent = useCartStore((s) => s.promoDiscountPercent);
  const promoCode = useCartStore((s) => s.promoCode);

  const subtotal = cartSubtotal(lines);
  const discountAmount = (subtotal * promoDiscountPercent) / 100;
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : STANDARD_SHIPPING_FEE;
  const total = Math.max(0, subtotal - discountAmount + shipping);

  if (lines.length === 0) {
    return (
      <div className="container-p flex flex-col items-center justify-center gap-5 py-24 text-center">
        <ShoppingBag className="h-14 w-14 text-ink-200" />
        <h1 className="text-2xl font-bold text-ink-900">Votre panier est vide</h1>
        <p className="max-w-sm text-sm text-ink-500">
          Configurez votre première moustiquaire sur mesure : dimensions, couleur et prix en direct.
        </p>
        <Button href="/produit" variant="brand">
          Configurer ma moustiquaire
        </Button>
      </div>
    );
  }

  return (
    <div className="container-p py-10 lg:py-14">
      <Link href="/produit" className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-ink-500 hover:text-ink-800">
        <ArrowLeft className="h-4 w-4" /> Continuer mes achats
      </Link>

      <h1 className="text-3xl font-bold tracking-tight text-ink-900">Votre panier</h1>
      <p className="mt-1 text-sm text-ink-500">{lines.length} article{lines.length > 1 ? "s" : ""}</p>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_380px]">
        <div className="flex flex-col gap-4">
          <FreeShippingProgress subtotal={subtotal} />
          {lines.map((line) => (
            <EditableCartLine key={line.id} line={line} />
          ))}
        </div>

        <div className="h-fit rounded-3xl border border-ink-100 bg-white p-6">
          <h2 className="mb-4 text-lg font-bold text-ink-900">Résumé de la commande</h2>

          <div className="mb-4">
            <PromoCodeForm />
          </div>

          <div className="flex flex-col gap-2.5 border-t border-ink-100 pt-4 text-sm">
            <div className="flex justify-between text-ink-600">
              <span>Sous-total</span>
              <span>{formatMAD(subtotal)}</span>
            </div>
            {promoCode && (
              <div className="flex justify-between text-brand-700">
                <span>Réduction ({promoDiscountPercent}%)</span>
                <span>-{formatMAD(discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between text-ink-600">
              <span>Livraison</span>
              <span>{shipping === 0 ? "Offerte" : formatMAD(shipping)}</span>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-ink-100 pt-4">
            <span className="text-base font-semibold text-ink-900">Total</span>
            <span className="text-2xl font-bold text-ink-900">{formatMAD(total)}</span>
          </div>

          <Button href="/checkout" variant="brand" className="mt-6 w-full">
            Passer la commande
          </Button>

          <div className="mt-5 flex flex-col gap-2 text-xs text-ink-500">
            <span className="flex items-center gap-2"><Lock className="h-3.5 w-3.5 text-brand-600" /> Paiement 100% sécurisé</span>
            <span className="flex items-center gap-2"><Truck className="h-3.5 w-3.5 text-brand-600" /> Livraison rapide partout au Maroc</span>
            <span className="flex items-center gap-2"><ShieldCheck className="h-3.5 w-3.5 text-brand-600" /> Garantie 2 ans</span>
          </div>
        </div>
      </div>
    </div>
  );
}
