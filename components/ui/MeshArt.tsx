import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const VARIANTS = {
  brand: "from-brand-100 via-brand-50 to-white",
  sage: "from-brand-200 via-brand-50 to-white",
  ink: "from-ink-800 via-ink-900 to-ink-950",
  sand: "from-ink-100 via-white to-brand-50",
  dusk: "from-ink-200 via-brand-50 to-white",
};

export function MeshArt({
  icon: Icon,
  label,
  variant = "brand",
  className,
  iconClassName,
}: {
  icon: LucideIcon;
  label?: string;
  variant?: keyof typeof VARIANTS;
  className?: string;
  iconClassName?: string;
}) {
  const dark = variant === "ink";
  return (
    <div
      className={cn(
        "absolute inset-0 flex items-center justify-center overflow-hidden bg-gradient-to-br",
        VARIANTS[variant],
        className
      )}
    >
      <svg className="absolute inset-0 h-full w-full opacity-[0.35]" aria-hidden="true">
        <defs>
          <pattern id={`mesh-${variant}`} width="14" height="14" patternUnits="userSpaceOnUse">
            <path
              d="M14 0H0V14"
              fill="none"
              stroke={dark ? "#ffffff" : "#12140F"}
              strokeOpacity={dark ? 0.12 : 0.08}
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#mesh-${variant})`} />
      </svg>

      <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/30 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-12 -left-12 h-44 w-44 rounded-full bg-brand-400/20 blur-3xl" />

      <div className="relative flex flex-col items-center gap-3">
        <span
          className={cn(
            "flex h-16 w-16 items-center justify-center rounded-2xl backdrop-blur-sm",
            dark ? "bg-white/10 text-brand-400" : "bg-white/70 text-brand-600 shadow-soft"
          )}
        >
          <Icon className={cn("h-7 w-7", iconClassName)} strokeWidth={1.5} />
        </span>
        {label && (
          <span
            className={cn(
              "text-xs font-semibold uppercase tracking-wide",
              dark ? "text-white/70" : "text-ink-500"
            )}
          >
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
