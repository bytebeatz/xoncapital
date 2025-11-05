export default function StatsStrip() {
  const items = [
    { label: "Focus", value: "Crypto Long/Short" },
    { label: "Style", value: "Directional + Market-Neutral" },
    { label: "Instruments", value: "Spot • Perps • Options" },
    { label: "Edge", value: "Process • Liquidity • Risk" },
  ];
  return (
    <section
      aria-label="Fund Overview"
      className="border-y border-border bg-card/60"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-4 px-4 py-6 text-sm md:grid-cols-4">
        {items.map((it) => (
          <div key={it.label}>
            <div className="text-muted">{it.label}</div>
            <div className="mt-1 font-medium">{it.value}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
