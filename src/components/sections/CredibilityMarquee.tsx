export default function CredibilityMarquee() {
  // Replace with real partners once inked; neutral placeholders now
  const logos = ["Custodian", "Admin", "Auditor", "Legal", "Banking"];
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="text-xs uppercase tracking-wide text-muted">
          Institutional infrastructure
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-4 opacity-80">
          {logos.map((name) => (
            <div
              key={name}
              className="rounded-lg border border-border bg-card px-4 py-2 text-sm text-muted hover:opacity-100"
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
