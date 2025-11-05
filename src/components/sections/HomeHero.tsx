export default function HomeHero() {
  return (
    <section className="relative">
      <div className="mx-auto max-w-6xl px-4 py-24">
        <h1 className="max-w-3xl text-5xl font-semibold leading-tight tracking-tight">
          Crypto Long/Short.
          <span className="text-muted"> Process over noise.</span>
        </h1>

        <div className="mt-6 h-6 w-1 bg-accent-2 rounded-full" aria-hidden />

        <p className="mt-6 max-w-2xl text-muted">
          XON Capital pursues absolute returns across market regimes via
          disciplined long/short strategies, rigorous risk management, and
          multi-venue execution.
        </p>

        <div className="mt-8 flex gap-3">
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
      </div>
    </section>
  );
}
