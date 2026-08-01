"use client";

import { useState } from "react";
import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";

const INFO_CARDS = [
  { icon: Phone, title: "Téléphone", value: "+212 522 00 00 00", note: "Lun-Sam, 9h-19h" },
  { icon: Mail, title: "Email", value: "contact@airnet.ma", note: "Réponse sous 24h" },
  { icon: MapPin, title: "Atelier", value: "Zone industrielle, Casablanca", note: "Maroc" },
  { icon: Clock, title: "Horaires", value: "9h00 - 19h00", note: "Du lundi au samedi" },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Parlons de votre projet"
        description="Une question sur vos dimensions, une commande spéciale ? Écrivez-nous."
      />
      <div className="container-p py-14">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {INFO_CARDS.map((card) => (
            <div key={card.title} className="rounded-2xl border border-ink-100 bg-white p-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                <card.icon className="h-5 w-5" />
              </span>
              <p className="mt-3 text-sm font-semibold text-ink-900">{card.title}</p>
              <p className="text-sm text-ink-600">{card.value}</p>
              <p className="text-xs text-ink-400">{card.note}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl border border-ink-100 bg-white p-6 sm:p-8">
            <h2 className="mb-6 text-lg font-bold text-ink-900">Envoyez-nous un message</h2>
            {submitted ? (
              <div className="rounded-2xl bg-brand-50 px-6 py-8 text-center">
                <p className="text-brand-800 font-semibold">Merci ! Votre message a bien été envoyé.</p>
                <p className="mt-1 text-sm text-brand-700">Nous vous répondrons sous 24h ouvrées.</p>
              </div>
            ) : (
              <form
                className="flex flex-col gap-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <FormField label="Nom complet" required />
                  <FormField label="Téléphone" type="tel" />
                </div>
                <FormField label="Email" type="email" required />
                <FormField label="Sujet" />
                <label className="text-xs font-semibold text-ink-600">
                  Message <span className="text-brand-600">*</span>
                  <textarea
                    required
                    rows={5}
                    className="mt-1.5 w-full rounded-xl border border-ink-200 px-3.5 py-3 text-sm text-ink-900 focus:border-brand-400 focus:outline-none"
                    placeholder="Décrivez votre projet ou votre question..."
                  />
                </label>
                <Button type="submit" variant="brand" className="mt-2 self-start">
                  <Send className="h-4 w-4" /> Envoyer le message
                </Button>
              </form>
            )}
          </div>

          <div className="overflow-hidden rounded-3xl border border-ink-100 bg-ink-100">
            <div className="flex h-full min-h-[320px] items-center justify-center bg-[radial-gradient(circle_at_30%_30%,#e5f4d3,transparent_60%)]">
              <div className="text-center">
                <MapPin className="mx-auto h-8 w-8 text-brand-600" />
                <p className="mt-3 text-sm font-semibold text-ink-700">Casablanca, Maroc</p>
                <p className="text-xs text-ink-500">Zone industrielle, showroom sur rendez-vous</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function FormField({
  label,
  type = "text",
  required,
}: {
  label: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="text-xs font-semibold text-ink-600">
      {label} {required && <span className="text-brand-600">*</span>}
      <input
        type={type}
        required={required}
        className="mt-1.5 h-11 w-full rounded-xl border border-ink-200 px-3.5 text-sm text-ink-900 focus:border-brand-400 focus:outline-none"
      />
    </label>
  );
}
