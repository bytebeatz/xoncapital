export default function StrategyGrid() {
  const tiles = [
    {
      title: "Directional",
      body: "Thematic and tactical long/short with tight risk budgets. Emphasis on liquidity, factor awareness, and scenario analysis.",
    },
    {
      title: "Market-Neutral",
      body: "Pairs, basis, and vol-relative structures seeking idiosyncratic alpha with limited beta and controlled tail exposure.",
    },
    {
      title: "Options",
      body: "Selective convexity: term structure, skew, and event-driven structures; strict risk gating and liquidity screens.",
    },
  ];

  return (
    <section id="strategy" className="mx-auto max-w-6xl px-4 py-20">
      <div className="grid gap-6 md:grid-cols-3">
        {tiles.map((t) => (
          <article
            key={t.title}
            className="group rounded-2xl border border-border bg-card p-6 transition-shadow hover:shadow-lg"
          >
            <div className="flex items-center gap-3">
              <div className="h-6 w-1 rounded bg-accent-2" />
              <h3 className="text-xl font-semibold">{t.title}</h3>
            </div>
            <p className="mt-4 text-muted">{t.body}</p>
            <div className="mt-6 text-sm text-foreground/70 group-hover:underline">
              Learn more →
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
