import { cn } from "@/lib/utils";

export function Logo({ className, dark = false }: { className?: string; dark?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2 font-display", className)}>
      <span
        className={cn(
          "flex h-8 w-8 items-center justify-center rounded-lg",
          dark ? "bg-white" : "bg-ink-900"
        )}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <rect x="2" y="2" width="20" height="20" rx="3" stroke="#8BC53F" strokeWidth="1.6" />
          <path d="M2 8h20M2 14h20M8 2v20M16 2v20" stroke="#8BC53F" strokeWidth="1" opacity="0.6" />
        </svg>
      </span>
      <span className={cn("text-lg font-bold tracking-tight", dark ? "text-white" : "text-ink-900")}>
        Air<span className="text-brand-500">net</span>
      </span>
    </span>
  );
}
