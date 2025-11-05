"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  // Close menu on Esc key
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Prevent background scroll when open
  useEffect(() => {
    if (open) {
      const original = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = original;
      };
    }
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        {/* Logo */}
        <a href="/" className="flex items-center gap-3">
          <Image
            src="/logo/xon-capital-high-resolution-logo-transparent.png"
            alt="XON Capital"
            width={140}
            height={28}
            priority
          />
        </a>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-6 text-sm md:flex">
          <a className="opacity-80 hover:opacity-100" href="#strategy">
            Strategy
          </a>
          <a className="opacity-80 hover:opacity-100" href="#risk">
            Risk
          </a>
          <a className="opacity-80 hover:opacity-100" href="#contact">
            Contact
          </a>
          <a
            className="rounded-lg border border-border px-3 py-1.5 text-xs hover:bg-black/5"
            href="/login"
          >
            Investor Login
          </a>
        </nav>

        {/* Mobile hamburger button */}
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          <HamburgerIcon open={open} />
        </button>
      </div>

      {/* Mobile dropdown menu */}
      <div
        className={[
          "md:hidden overflow-hidden border-t border-border bg-background transition-[max-height,opacity] duration-300 ease-in-out",
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0",
        ].join(" ")}
      >
        <div className="mx-auto max-w-6xl px-4 py-3">
          <a
            className="block rounded-md px-2 py-2 text-sm hover:bg-black/5"
            href="#strategy"
            onClick={() => setOpen(false)}
          >
            Strategy
          </a>
          <a
            className="block rounded-md px-2 py-2 text-sm hover:bg-black/5"
            href="#risk"
            onClick={() => setOpen(false)}
          >
            Risk
          </a>
          <a
            className="block rounded-md px-2 py-2 text-sm hover:bg-black/5"
            href="#contact"
            onClick={() => setOpen(false)}
          >
            Contact
          </a>
          <a
            className="mt-2 block rounded-md border border-border px-2 py-2 text-sm hover:bg-black/5"
            href="/login"
            onClick={() => setOpen(false)}
          >
            Investor Login
          </a>
        </div>
      </div>
    </header>
  );
}

/* Hamburger / X icon with animation */
function HamburgerIcon({ open }: { open: boolean }) {
  return (
    <span className="relative block h-4 w-5">
      <span
        className={`absolute left-0 top-0 h-0.5 w-5 bg-foreground transition-transform duration-200 ${
          open ? "translate-y-1.5 rotate-45" : ""
        }`}
      />
      <span
        className={`absolute left-0 top-1/2 h-0.5 w-5 -translate-y-1/2 bg-foreground transition-opacity duration-200 ${
          open ? "opacity-0" : "opacity-100"
        }`}
      />
      <span
        className={`absolute bottom-0 left-0 h-0.5 w-5 bg-foreground transition-transform duration-200 ${
          open ? "-translate-y-1.5 -rotate-45" : ""
        }`}
      />
    </span>
  );
}
