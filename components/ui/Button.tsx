import { ButtonHTMLAttributes, forwardRef } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-all duration-300 ease-out focus-visible:outline-none disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]";

const variants = {
  primary:
    "bg-ink-900 text-white hover:bg-brand-600 shadow-soft hover:shadow-lift",
  secondary:
    "bg-white text-ink-900 border border-ink-200 hover:border-ink-900 hover:bg-ink-50",
  brand: "bg-brand-500 text-ink-900 hover:bg-brand-600 hover:text-white shadow-soft hover:shadow-lift",
  ghost: "bg-transparent text-ink-900 hover:bg-ink-100",
  outline: "bg-transparent border border-white/70 text-white hover:bg-white hover:text-ink-900",
};

const sizes = {
  sm: "h-9 px-4 text-sm",
  md: "h-12 px-6 text-[15px]",
  lg: "h-14 px-8 text-base",
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  href?: string;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", href, children, ...props }, ref) => {
    const classes = cn(base, variants[variant], sizes[size], className);

    if (href) {
      const { onClick, ...anchorProps } = props as unknown as {
        onClick?: () => void;
      } & Record<string, unknown>;
      return (
        <Link href={href} className={classes} onClick={onClick} {...anchorProps}>
          {children}
        </Link>
      );
    }

    return (
      <button ref={ref} className={classes} {...props}>
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
