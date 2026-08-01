"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CreditCard, Landmark, Lock, Truck, Wallet } from "lucide-react";
import { useCartStore, cartSubtotal } from "@/lib/cart-store";
import { describeConfig, FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING_FEE } from "@/lib/pricing";
import { formatMAD, cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

const PAYMENT_METHODS = [
  { value: "livraison", label: "Paiement à la livraison", icon: Wallet, description: "Payez en espèces à la réception" },
  { value: "carte", label: "Carte bancaire", icon: CreditCard, description: "Visa, Mastercard — paiement sécurisé" },
  { value: "virement", label: "Virement bancaire", icon: Landmark, description: "RIB envoyé par email après commande" },
];

export default function CheckoutPage() {
  const router = useRouter();
  const lines = useCartStore((s) => s.lines);
  const promoDiscountPercent = useCartStore((s) => s.promoDiscountPercent);
  const clearCart = useCartStore((s) => s.clearCart);
  const subtotal = cartSubtotal(lines);
  const discountAmount = (subtotal * promoDiscountPercent) / 100;
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : STANDARD_SHIPPING_FEE;
  const total = Math.max(0, subtotal - discountAmount + shipping);

  const [payment, setPayment] = useState("livraison");
  const [submitting, setSubmitting] = useState(false);

  if (lines.length === 0) {
    return (
      <div className="container-p flex flex-col items-center justify-center gap-5 py-24 text-center">
        <h1 className="text-2xl font-bold text-ink-900">Votre panier est vide</h1>
        <Button href="/produit" variant="brand">Configurer ma moustiquaire</Button>
      </div>
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    const orderNumber = `AN-${Math.floor(100000 + Math.random() * 900000)}`;
    setTimeout(() => {
      clearCart();
      router.push(`/merci?order=${orderNumber}`);
    }, 900);
  }

  return (
    <div className="container-p py-10 lg:py-14">
      <Link href="/panier" className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-ink-500 hover:text-ink-800">
        <ArrowLeft className="h-4 w-4" /> Retour au panier
      </Link>

      <h1 className="text-3xl font-bold tracking-tight text-ink-900">Paiement</h1>

      <form onSubmit={handleSubmit} className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_380px]">
        <div className="flex flex-col gap-8">
          <section>
            <h2 className="mb-4 text-base font-bold text-ink-900">1. Coordonnées de livraison</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Prénom" required />
              <Field label="Nom" required />
              <Field label="Téléphone" type="tel" required className="sm:col-span-2" />
              <Field label="Adresse" required className="sm:col-span-2" />
              <Field label="Ville" required />
              <Field label="Code postal" />
            </div>
          </section>

          <section>
            <h2 className="mb-4 text-base font-bold text-ink-900">2. Mode de paiement</h2>
            <div className="flex flex-col gap-3">
              {PAYMENT_METHODS.map((method) => (
                <button
                  type="button"
                  key={method.value}
                  onClick={() => setPayment(method.value)}
                  className={cn(
                    "flex items-center gap-4 rounded-2xl border-2 px-5 py-4 text-left transition-all",
                    payment === method.value
                      ? "border-brand-500 bg-brand-50"
                      : "border-ink-100 hover:border-ink-300"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full",
                      payment === method.value ? "bg-brand-500 text-ink-900" : "bg-ink-100 text-ink-500"
                    )}
                  >
                    <method.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink-900">{method.label}</p>
                    <p className="text-xs text-ink-500">{method.description}</p>
                  </div>
                  <span
                    className={cn(
                      "ml-auto h-5 w-5 flex-shrink-0 rounded-full border-2",
                      payment === method.value ? "border-brand-500 bg-brand-500" : "border-ink-300"
                    )}
                  />
                </button>
              ))}
            </div>

            {payment === "carte" && (
              <div className="mt-4 grid grid-cols-1 gap-4 rounded-2xl border border-ink-100 bg-ink-50 p-5 sm:grid-cols-2">
                <Field label="Numéro de carte" placeholder="0000 0000 0000 0000" className="sm:col-span-2" />
                <Field label="Date d'expiration" placeholder="MM/AA" />
                <Field label="CVC" placeholder="123" />
              </div>
            )}
          </section>
        </div>

        <div className="h-fit rounded-3xl border border-ink-100 bg-white p-6">
          <h2 className="mb-4 text-lg font-bold text-ink-900">Résumé</h2>
          <div className="flex flex-col gap-3 border-b border-ink-100 pb-4">
            {lines.map((line) => {
              const desc = describeConfig(line.config);
              return (
                <div key={line.id} className="flex items-start justify-between gap-3 text-sm">
                  <div>
                    <p className="font-medium text-ink-800">Moustiquaire {desc.dimensions}</p>
                    <p className="text-xs text-ink-400">
                      {desc.color} · {desc.opening} · qté {line.config.quantity}
                    </p>
                  </div>
                  <span className="flex-shrink-0 font-semibold text-ink-900">
                    {formatMAD(line.breakdown.subtotal)}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="flex flex-col gap-2 border-b border-ink-100 py-4 text-sm text-ink-600">
            <div className="flex justify-between"><span>Sous-total</span><span>{formatMAD(subtotal)}</span></div>
            {promoDiscountPercent > 0 && (
              <div className="flex justify-between text-brand-700">
                <span>Réduction</span><span>-{formatMAD(discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between"><span>Livraison</span><span>{shipping === 0 ? "Offerte" : formatMAD(shipping)}</span></div>
          </div>

          <div className="flex items-center justify-between py-4">
            <span className="text-base font-semibold text-ink-900">Total</span>
            <span className="text-2xl font-bold text-ink-900">{formatMAD(total)}</span>
          </div>

          <Button type="submit" variant="brand" className="w-full" disabled={submitting}>
            {submitting ? "Validation en cours..." : "Confirmer la commande"}
          </Button>

          <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-ink-400">
            <Lock className="h-3.5 w-3.5" /> Paiement chiffré et 100% sécurisé
          </p>
          <p className="mt-2 flex items-center justify-center gap-1.5 text-xs text-ink-400">
            <Truck className="h-3.5 w-3.5" /> Livraison en 2 à 4 jours ouvrés
          </p>
        </div>
      </form>
    </div>
  );
}

function Field({
  label,
  type = "text",
  required,
  placeholder,
  className,
}: {
  label: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  className?: string;
}) {
  return (
    <label className={cn("text-xs font-semibold text-ink-600", className)}>
      {label} {required && <span className="text-brand-600">*</span>}
      <input
        type={type}
        required={required}
        placeholder={placeholder}
        className="mt-1.5 h-11 w-full rounded-xl border border-ink-200 px-3.5 text-sm text-ink-900 focus:border-brand-400 focus:outline-none"
      />
    </label>
  );
}
