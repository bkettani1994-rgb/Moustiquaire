"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, ShoppingBag, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { useCartStore, cartItemCount } from "@/lib/cart-store";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/produit", label: "Moustiquaire magnétique" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const lines = useCartStore((s) => s.lines);
  const toggleDrawer = useCartStore((s) => s.toggleDrawer);
  const count = cartItemCount(lines);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "border-b border-ink-100 bg-white/90 backdrop-blur-md shadow-soft"
          : "border-b border-transparent bg-white"
      )}
    >
      <div className="hidden items-center justify-center gap-2 bg-ink-900 py-2 text-center text-xs font-medium text-white sm:flex">
        <span>🇲🇦 Fabrication au Maroc</span>
        <span className="opacity-40">•</span>
        <span>Livraison offerte dès 800 DH</span>
        <span className="opacity-40">•</span>
        <span>Garantie 2 ans</span>
      </div>
      <div className="container-p flex h-[72px] items-center justify-between gap-4">
        <Link href="/" aria-label="Airnet - Accueil">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigation principale">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-ink-900 text-white"
                    : "text-ink-600 hover:bg-ink-50 hover:text-ink-900"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="tel:+212522000000"
            className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-ink-700 hover:text-brand-600 xl:flex"
          >
            <Phone className="h-4 w-4" />
            +212 522 00 00 00
          </a>

          <button
            onClick={toggleDrawer}
            className="relative flex h-11 w-11 items-center justify-center rounded-full text-ink-800 hover:bg-ink-50"
            aria-label={`Panier, ${count} article${count > 1 ? "s" : ""}`}
          >
            <ShoppingBag className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute right-1 top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-brand-500 px-1 text-[10px] font-bold text-ink-900">
                {count}
              </span>
            )}
          </button>

          <Button href="/produit" size="sm" className="hidden sm:inline-flex" variant="brand">
            Commander
          </Button>

          <button
            className="flex h-11 w-11 items-center justify-center rounded-full text-ink-800 hover:bg-ink-50 lg:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Ouvrir le menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-ink-100 bg-white lg:hidden"
          >
            <nav className="container-p flex flex-col gap-1 py-4" aria-label="Navigation mobile">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-xl px-4 py-3 text-[15px] font-medium text-ink-700 hover:bg-ink-50"
                >
                  {link.label}
                </Link>
              ))}
              <a
                href="tel:+212522000000"
                className="flex items-center gap-2 rounded-xl px-4 py-3 text-[15px] font-medium text-ink-700 hover:bg-ink-50"
              >
                <Phone className="h-4 w-4" /> +212 522 00 00 00
              </a>
              <Button href="/produit" className="mt-2" variant="brand">
                Commander maintenant
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
