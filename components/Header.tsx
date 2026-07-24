"use client";

import { useState } from "react";
import Link from "next/link";
import Logo from "@/components/Logo";
import MenuOverlay from "@/components/MenuOverlay";

export default function Header({ tone = "light" }: { tone?: "light" | "dark" }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const isDark = tone === "dark";

  return (
    <header
      className={
        isDark
          ? "relative z-20 bg-cream"
          : "absolute inset-x-0 top-0 z-20"
      }
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-6 lg:px-12">
        <Link href="/" aria-label="Mere Bebe Da Villa home">
          <Logo light={!isDark} />
        </Link>

        <div className={`flex items-center gap-8 ${isDark ? "text-ink" : "text-white"}`}>
          <Link
            href="/reservations"
            className="hidden items-center gap-2 text-[11px] font-semibold uppercase tracking-widest2 hover:text-coral md:flex"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M3 21V8l9-5 9 5v13" />
              <path d="M9 21v-6h6v6" />
            </svg>
            Reservations
          </Link>

          {/* TODO: replace with the villa's real booking phone number */}
          <a
            href="tel:+91XXXXXXXXXX"
            className="hidden items-center gap-2 text-[11px] font-semibold tracking-widest2 hover:text-coral sm:flex"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M6.6 10.8a15.7 15.7 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.58 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.6 1 1 0 0 1-.25 1z" />
            </svg>
            +91 XXXXX XXXXX
          </a>

          <button
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className="group flex h-10 w-10 flex-col items-end justify-center gap-1.5"
          >
            <span className="h-px w-7 bg-current transition-all group-hover:w-5" />
            <span className="h-px w-7 bg-current" />
            <span className="h-px w-5 bg-current transition-all group-hover:w-7" />
          </button>
        </div>
      </div>

      {menuOpen && <MenuOverlay onClose={() => setMenuOpen(false)} />}
    </header>
  );
}
