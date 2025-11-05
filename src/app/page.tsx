import Hero from "@/components/sections/Hero";
import StatsStrip from "@/components/sections/StatsStrip";
import StrategyGrid from "@/components/sections/StrategyGrid";
import CredibilityMarquee from "@/components/sections/CredibilityMarquee";
import CalloutCTA from "@/components/sections/CalloutCTA";

export default function Page() {
  return (
    <>
      <Hero />
      <StatsStrip />
      <CredibilityMarquee />
      <StrategyGrid />

      {/* Placeholder content blocks you can expand later */}
      <section id="risk" className="mx-auto max-w-6xl px-4 py-20">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold">Risk</h2>
            <p className="mt-4 text-muted">
              Continuous monitoring of drawdown, VaR, and liquidity stress;
              exchange and counterparty diversification; strict limits and
              automated kill-switches.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-6">
            <ul className="space-y-3 text-sm">
              <li>• Exchange & counterparty diversification</li>
              <li>• Position & book-level risk budgets</li>
              <li>• Liquidity screens & slippage controls</li>
              <li>• Automated circuit breakers</li>
            </ul>
          </div>
        </div>
      </section>

      <CalloutCTA />
    </>
  );
}
