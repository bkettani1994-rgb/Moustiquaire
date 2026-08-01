import Link from "next/link";

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="border-b border-ink-100 bg-ink-50/60 py-14 sm:py-16">
      <div className="container-p">
        <nav aria-label="Fil d'ariane" className="mb-4 text-xs text-ink-400">
          <ol className="flex items-center gap-1.5">
            <li><Link href="/" className="hover:text-ink-700">Accueil</Link></li>
            <li>/</li>
            <li className="text-ink-600">{title}</li>
          </ol>
        </nav>
        {eyebrow && (
          <span className="mb-2 inline-block text-xs font-bold uppercase tracking-[0.18em] text-brand-600">
            {eyebrow}
          </span>
        )}
        <h1 className="text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">{title}</h1>
        {description && <p className="mt-3 max-w-2xl text-ink-500">{description}</p>}
      </div>
    </section>
  );
}
