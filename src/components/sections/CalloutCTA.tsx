export default function CalloutCTA() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 pb-24">
      <div className="rounded-2xl border border-border bg-card p-8 md:p-10">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-semibold">Qualified investors</h2>
            <p className="mt-2 text-muted">
              Request a conversation and access to documents.
            </p>
          </div>
          <div className="flex gap-3">
            <a
              href="mailto:contact@xon.capital"
              className="rounded-lg bg-foreground px-5 py-3 text-white hover:opacity-90"
            >
              Email Us
            </a>
            <a
              href="/login"
              className="rounded-lg border border-border px-5 py-3 hover:bg-black/5"
            >
              Investor Login
            </a>
          </div>
        </div>
        <p className="mt-6 text-xs text-muted">
          Disclosures: For informational purposes only; not an offer or
          solicitation. Any performance information, when presented, is net of
          fees and prepared in good faith with appropriate disclosures.
        </p>
      </div>
    </section>
  );
}
