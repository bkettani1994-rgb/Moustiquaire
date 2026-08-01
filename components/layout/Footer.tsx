"use client";

import Link from "next/link";
import { useState } from "react";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { Logo } from "@/components/ui/Logo";

const COLUMNS = [
  {
    title: "Boutique",
    links: [
      { href: "/", label: "Accueil" },
      { href: "/produit", label: "Moustiquaire magnétique" },
      { href: "/panier", label: "Panier" },
      { href: "/a-propos", label: "À propos" },
    ],
  },
  {
    title: "Aide",
    links: [
      { href: "/faq", label: "FAQ" },
      { href: "/contact", label: "Contact" },
      { href: "/livraison", label: "Livraison" },
      { href: "/retours", label: "Politique de retour" },
    ],
  },
  {
    title: "Légal",
    links: [
      { href: "/cgv", label: "Conditions générales" },
      { href: "/confidentialite", label: "Politique de confidentialité" },
      { href: "/mentions-legales", label: "Mentions légales" },
    ],
  },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <footer className="border-t border-ink-100 bg-ink-950 bg-ink-900 text-white">
      <div className="container-p py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr_1.2fr]">
          <div>
            <Logo dark />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              Moustiquaire magnétique sur mesure fabriquée au Maroc. Protection efficace contre les
              insectes, sans jamais bloquer l&apos;air ni la lumière.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {[Facebook, Instagram, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-brand-500 hover:text-ink-900"
                  aria-label="Réseau social"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-white/50">
                {col.title}
              </h3>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-white/80 hover:text-brand-400">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-white/50">
              Newsletter
            </h3>
            <p className="mb-3 text-sm text-white/70">
              -10% sur votre première commande + nos conseils déco.
            </p>
            {submitted ? (
              <p className="rounded-xl bg-brand-500/15 px-4 py-3 text-sm text-brand-400">
                Merci ! Vérifiez votre boîte mail.
              </p>
            ) : (
              <form
                className="flex items-center gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email) setSubmitted(true);
                }}
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Votre email"
                  className="h-11 w-full rounded-full border border-white/15 bg-white/5 px-4 text-sm text-white placeholder:text-white/40 focus:border-brand-400 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="S'inscrire à la newsletter"
                  className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-brand-500 text-ink-900 transition-colors hover:bg-brand-400"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}

            <ul className="mt-6 flex flex-col gap-2 text-sm text-white/70">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 flex-shrink-0 text-brand-400" /> +212 522 00 00 00
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 flex-shrink-0 text-brand-400" /> contact@airnet.ma
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 flex-shrink-0 text-brand-400" /> Casablanca, Maroc
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-6">
        <div className="container-p flex flex-col items-center justify-between gap-3 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Airnet. Tous droits réservés.</p>
          <div className="flex items-center gap-4">
            <span>🇲🇦 Fabriqué au Maroc</span>
            <span>Paiement sécurisé</span>
            <span>★★★★★ 5000+ clients</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
