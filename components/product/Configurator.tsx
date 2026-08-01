"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Info, Lock, Minus, Plus, ShieldCheck, Truck, Zap } from "lucide-react";
import {
  CONFIG_LIMITS,
  COLOR_OPTIONS,
  MESH_OPTIONS,
  SYSTEM_OPTIONS,
  OPENING_OPTIONS,
  DEFAULT_CONFIG,
  NetConfig,
  calculatePrice,
} from "@/lib/pricing";
import { formatMAD, cn } from "@/lib/utils";
import { useCartStore } from "@/lib/cart-store";
import { useRouter } from "next/navigation";

export function Configurator() {
  const [config, setConfig] = useState<NetConfig>(DEFAULT_CONFIG);
  const [justAdded, setJustAdded] = useState(false);
  const addLine = useCartStore((s) => s.addLine);
  const router = useRouter();

  const breakdown = useMemo(() => calculatePrice(config), [config]);

  function update<K extends keyof NetConfig>(key: K, value: NetConfig[K]) {
    setConfig((c) => ({ ...c, [key]: value }));
  }

  function handleAddToCart() {
    addLine(config);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
  }

  function handleBuyNow() {
    addLine(config);
    router.push("/checkout");
  }

  return (
    <div id="configurateur" className="rounded-3xl border border-ink-100 bg-white p-6 shadow-soft sm:p-8">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-lg font-bold text-ink-900">Configurez votre moustiquaire</h2>
        <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
          Prix en direct
        </span>
      </div>

      {/* Dimensions */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <DimensionField
          label="Largeur"
          value={config.widthCm}
          onChange={(v) => update("widthCm", v)}
        />
        <DimensionField
          label="Hauteur"
          value={config.heightCm}
          onChange={(v) => update("heightCm", v)}
        />
      </div>
      <p className="mt-2 flex items-center gap-1.5 text-xs text-ink-400">
        <Info className="h-3.5 w-3.5" /> Surface calculée : {breakdown.surfaceM2.toFixed(2)} m²
        {breakdown.billableM2 !== breakdown.surfaceM2 && " (minimum facturé 0.60 m²)"}
      </p>

      {/* Color */}
      <FieldGroup label="Couleur du cadre">
        <div className="flex flex-wrap gap-3">
          {COLOR_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => update("color", opt.value)}
              className={cn(
                "flex flex-col items-center gap-1.5 rounded-2xl border-2 px-3 py-2.5 transition-all",
                config.color === opt.value
                  ? "border-brand-500 bg-brand-50"
                  : "border-ink-100 hover:border-ink-300"
              )}
              aria-pressed={config.color === opt.value}
            >
              <span
                className="relative flex h-7 w-7 items-center justify-center rounded-full border border-ink-200"
                style={{ backgroundColor: opt.hex }}
              >
                {config.color === opt.value && (
                  <Check className="h-3.5 w-3.5 text-white drop-shadow" strokeWidth={3} />
                )}
              </span>
              <span className="text-[11px] font-medium text-ink-600">{opt.label}</span>
            </button>
          ))}
        </div>
      </FieldGroup>

      {/* Mesh */}
      <FieldGroup label="Type de toile">
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {MESH_OPTIONS.map((opt) => (
            <OptionCard
              key={opt.value}
              selected={config.mesh === opt.value}
              title={opt.label}
              description={opt.description}
              badge={opt.pricePerM2 > 0 ? `+${opt.pricePerM2} DH/m²` : "Inclus"}
              onClick={() => update("mesh", opt.value)}
            />
          ))}
        </div>
      </FieldGroup>

      {/* System */}
      <FieldGroup label="Système">
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {SYSTEM_OPTIONS.map((opt) => (
            <OptionCard
              key={opt.value}
              selected={config.system === opt.value}
              title={opt.label}
              description={opt.description}
              badge={opt.flatFee > 0 ? `+${opt.flatFee} DH` : "Inclus"}
              onClick={() => update("system", opt.value)}
            />
          ))}
        </div>
      </FieldGroup>

      {/* Opening + quantity */}
      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
        <FieldGroup label="Type d'ouverture" className="mt-0">
          <div className="flex gap-2.5">
            {OPENING_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => update("opening", opt.value)}
                className={cn(
                  "flex-1 rounded-2xl border-2 px-4 py-3 text-sm font-semibold transition-all",
                  config.opening === opt.value
                    ? "border-brand-500 bg-brand-50 text-brand-800"
                    : "border-ink-100 text-ink-600 hover:border-ink-300"
                )}
              >
                {opt.label}
                {opt.flatFee > 0 && (
                  <span className="ml-1.5 text-xs font-normal text-ink-400">
                    (+{opt.flatFee} DH)
                  </span>
                )}
              </button>
            ))}
          </div>
        </FieldGroup>

        <FieldGroup label="Quantité" className="mt-0">
          <div className="flex items-center gap-3 rounded-2xl border-2 border-ink-100 px-4 py-2.5">
            <button
              onClick={() => update("quantity", Math.max(CONFIG_LIMITS.quantity.min, config.quantity - 1))}
              className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-ink-100 disabled:opacity-30"
              disabled={config.quantity <= CONFIG_LIMITS.quantity.min}
              aria-label="Diminuer la quantité"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="w-8 text-center text-base font-bold text-ink-900">{config.quantity}</span>
            <button
              onClick={() => update("quantity", Math.min(CONFIG_LIMITS.quantity.max, config.quantity + 1))}
              className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-ink-100 disabled:opacity-30"
              disabled={config.quantity >= CONFIG_LIMITS.quantity.max}
              aria-label="Augmenter la quantité"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </FieldGroup>
      </div>

      {/* Live price breakdown */}
      <div className="mt-7 rounded-2xl bg-ink-50 p-5">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-ink-400">
          Détail du calcul
        </p>
        <div className="flex flex-col gap-1.5 text-sm text-ink-600">
          <Row label={`Surface (${breakdown.billableM2.toFixed(2)} m² × 420 DH)`} value={breakdown.basePrice} />
          {breakdown.meshFee > 0 && <Row label="Option toile" value={breakdown.meshFee} />}
          {breakdown.colorFee > 0 && <Row label="Option couleur" value={breakdown.colorFee} />}
          {breakdown.systemFee > 0 && <Row label="Option système" value={breakdown.systemFee} />}
          {breakdown.openingFee > 0 && <Row label="Option ouverture" value={breakdown.openingFee} />}
          <div className="my-2 border-t border-ink-200" />
          <Row label={`Prix unitaire`} value={breakdown.unitPrice} bold />
          {config.quantity > 1 && (
            <Row label={`Quantité × ${config.quantity}`} value={breakdown.subtotal} bold />
          )}
        </div>
        <div className="mt-4 flex items-end justify-between border-t border-ink-200 pt-4">
          <span className="text-sm font-medium text-ink-500">Total</span>
          <motion.span
            key={breakdown.subtotal}
            initial={{ opacity: 0.4, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold text-ink-900"
          >
            {formatMAD(breakdown.subtotal)}
          </motion.span>
        </div>
      </div>

      {/* Trust row */}
      <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {[
          { icon: Lock, label: "Paiement sécurisé" },
          { icon: Truck, label: "Livraison offerte" },
          { icon: ShieldCheck, label: "Garantie 2 ans" },
          { icon: Zap, label: "Expédition rapide" },
        ].map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-1.5 text-[11px] font-medium text-ink-500">
            <Icon className="h-3.5 w-3.5 text-brand-600" /> {label}
          </div>
        ))}
      </div>

      {/* CTAs */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          onClick={handleAddToCart}
          className="relative flex h-14 flex-1 items-center justify-center overflow-hidden rounded-full border border-ink-900 text-[15px] font-semibold text-ink-900 transition-colors hover:bg-ink-50"
        >
          <AnimatePresence mode="wait" initial={false}>
            {justAdded ? (
              <motion.span
                key="added"
                initial={{ y: 12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -12, opacity: 0 }}
                className="flex items-center gap-2 text-brand-700"
              >
                <Check className="h-4 w-4" /> Ajouté au panier
              </motion.span>
            ) : (
              <motion.span
                key="add"
                initial={{ y: 12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -12, opacity: 0 }}
              >
                Ajouter au panier
              </motion.span>
            )}
          </AnimatePresence>
        </button>
        <button
          onClick={handleBuyNow}
          className="h-14 flex-1 rounded-full bg-brand-500 text-[15px] font-semibold text-ink-900 shadow-soft transition-all hover:bg-brand-600 hover:shadow-lift active:scale-[0.98]"
        >
          Acheter maintenant
        </button>
      </div>
    </div>
  );
}

function DimensionField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
}) {
  const limits = CONFIG_LIMITS.width;
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <label className="text-sm font-semibold text-ink-800">{label} (cm)</label>
        <input
          type="number"
          min={limits.min}
          max={limits.max}
          value={value}
          onChange={(e) => {
            const v = Number(e.target.value);
            if (!Number.isNaN(v)) onChange(Math.min(limits.max, Math.max(limits.min, v)));
          }}
          className="w-20 rounded-lg border border-ink-200 px-2 py-1 text-right text-sm font-semibold focus:border-brand-400 focus:outline-none"
        />
      </div>
      <input
        type="range"
        min={limits.min}
        max={limits.max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full"
        aria-label={`${label} en centimètres`}
      />
      <div className="mt-1 flex justify-between text-[11px] text-ink-400">
        <span>{limits.min} cm</span>
        <span>{limits.max} cm</span>
      </div>
    </div>
  );
}

function FieldGroup({
  label,
  children,
  className,
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mt-6", className)}>
      <label className="mb-2.5 block text-sm font-semibold text-ink-800">{label}</label>
      {children}
    </div>
  );
}

function OptionCard({
  selected,
  title,
  description,
  badge,
  onClick,
}: {
  selected: boolean;
  title: string;
  description: string;
  badge: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex flex-col items-start gap-1 rounded-2xl border-2 px-4 py-3 text-left transition-all",
        selected ? "border-brand-500 bg-brand-50" : "border-ink-100 hover:border-ink-300"
      )}
      aria-pressed={selected}
    >
      <div className="flex w-full items-center justify-between">
        <span className="text-sm font-semibold text-ink-900">{title}</span>
        {selected && <Check className="h-4 w-4 text-brand-600" strokeWidth={3} />}
      </div>
      <span className="text-xs text-ink-500">{description}</span>
      <span
        className={cn(
          "mt-1 rounded-full px-2 py-0.5 text-[10px] font-bold",
          badge === "Inclus" ? "bg-ink-100 text-ink-500" : "bg-brand-100 text-brand-700"
        )}
      >
        {badge}
      </span>
    </button>
  );
}

function Row({ label, value, bold }: { label: string; value: number; bold?: boolean }) {
  return (
    <div className={cn("flex items-center justify-between", bold && "font-semibold text-ink-900")}>
      <span>{label}</span>
      <span>{formatMAD(value)}</span>
    </div>
  );
}
