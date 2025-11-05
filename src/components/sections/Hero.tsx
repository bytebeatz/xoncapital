export default function Hero() {
  return (
    <section className="relative">
      {/* soft backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_20%_10%,rgba(124,58,237,0.10),transparent_60%),radial-gradient(50%_50%_at_80%_20%,rgba(34,211,238,0.12),transparent_60%)]"
      />
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-20 md:pb-24 md:pt-28">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs text-muted">
          XON Capital • Crypto Long/Short
          <span className="h-3 w-px bg-border" />
          Risk–first. Process–driven.
        </div>

        <h1 className="mt-6 max-w-3xl text-5xl font-semibold leading-tight tracking-tight md:text-6xl">
          Discipline in volatile markets.
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-muted">
          Absolute-return strategies across spot, perpetuals, and options,
          executed with liquidity awareness and rigorous risk controls.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#contact"
            className="rounded-lg bg-foreground px-5 py-3 text-white hover:opacity-90"
          >
            Request Access
          </a>
          <a
            href="#strategy"
            className="rounded-lg border border-border px-5 py-3 hover:bg-black/5"
          >
            Our Strategy
          </a>
        </div>

        {/* accent underline */}
        <div className="mt-10 h-1 w-14 rounded bg-accent-2" />
      </div>
    </section>
  );
}
