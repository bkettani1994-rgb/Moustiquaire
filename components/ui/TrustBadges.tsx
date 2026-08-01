import { ShieldCheck, Truck, Ruler, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

const ITEMS = [
  { icon: Truck, label: "Livraison rapide" },
  { icon: Ruler, label: "Fabrication sur mesure" },
  { icon: Lock, label: "Paiement sécurisé" },
  { icon: ShieldCheck, label: "Garantie 2 ans" },
];

export function TrustBadges({ className, dark = false }: { className?: string; dark?: boolean }) {
  return (
    <div
      className={cn(
        "grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6",
        className
      )}
    >
      {ITEMS.map(({ icon: Icon, label }) => (
        <div
          key={label}
          className={cn(
            "flex items-center gap-3 rounded-2xl border px-4 py-3.5 transition-colors",
            dark
              ? "border-white/10 bg-white/5 text-white"
              : "border-ink-100 bg-white text-ink-800 hover:border-brand-300"
          )}
        >
          <span
            className={cn(
              "flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full",
              dark ? "bg-white/10" : "bg-brand-50"
            )}
          >
            <Icon className={cn("h-[18px] w-[18px]", dark ? "text-brand-400" : "text-brand-600")} />
          </span>
          <span className="text-[13px] font-semibold leading-tight sm:text-sm">{label}</span>
        </div>
      ))}
    </div>
  );
}
