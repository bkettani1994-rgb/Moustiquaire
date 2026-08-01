export interface LegalSection {
  heading: string;
  body: string[];
}

export function LegalContent({ sections, updatedAt }: { sections: LegalSection[]; updatedAt: string }) {
  return (
    <div className="container-p py-14">
      <div className="mx-auto max-w-3xl">
        <p className="mb-10 text-xs text-ink-400">Dernière mise à jour : {updatedAt}</p>
        <div className="flex flex-col gap-10">
          {sections.map((section) => (
            <div key={section.heading}>
              <h2 className="mb-3 text-lg font-bold text-ink-900">{section.heading}</h2>
              <div className="flex flex-col gap-3">
                {section.body.map((p, i) => (
                  <p key={i} className="text-sm leading-relaxed text-ink-600">
                    {p}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
