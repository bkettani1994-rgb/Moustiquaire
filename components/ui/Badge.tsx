import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Badge({
  children,
  className,
  variant = "default",
}: {
  children: ReactNode;
  className?: string;
  variant?: "default" | "brand" | "dark" | "outline";
}) {
  const variants = {
    default: "bg-ink-100 text-ink-700",
    brand: "bg-brand-100 text-brand-800",
    dark: "bg-ink-900 text-white",
    outline: "border border-ink-200 text-ink-700 bg-white",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium tracking-wide",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
