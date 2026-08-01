const LOGOS = [
  "Riad Collection",
  "Maison & Jardin",
  "Atlas Immobilier",
  "Villa Prestige",
  "GreenHome",
  "Casa Résidences",
];

export function LogosSection() {
  return (
    <section className="border-y border-ink-100 bg-ink-50/60 py-10">
      <div className="container-p">
        <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.18em] text-ink-400">
          Ils nous font confiance
        </p>
        <div className="grid grid-cols-2 items-center gap-x-8 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
          {LOGOS.map((name) => (
            <div
              key={name}
              className="flex items-center justify-center text-center text-sm font-bold uppercase tracking-wide text-ink-300 grayscale transition-colors hover:text-ink-500"
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
