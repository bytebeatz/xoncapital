export default function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-6xl px-4 py-8 text-xs text-muted">
        <div>XON Capital © {new Date().getFullYear()}</div>
        <div className="mt-2 max-w-2xl">
          For informational purposes only. Not an offer to sell or a
          solicitation of an offer to buy any securities.
        </div>
      </div>
    </footer>
  );
}
