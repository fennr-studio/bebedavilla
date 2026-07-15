"use client";

import { useEffect } from "react";

/* Gold line-art leaves on deep emerald — decorative right panel */
function LeafPanel() {
  const leaf = (
    <>
      <path
        d="M0 0C35-48 100-62 150-50 138 8 68 36 0 0Z"
        fill="none"
        strokeWidth="1.6"
      />
      <path d="M0 0C45-30 100-46 150-50" fill="none" strokeWidth="1.2" />
      <path d="M30-8C38-20 44-26 52-32M62-14C72-26 80-32 90-38M96-20c8-8 14-12 22-16" fill="none" strokeWidth="0.9" />
    </>
  );

  const leaves = [
    { t: "translate(430 90) rotate(-130) scale(1.5)", c: "#C99E5F" },
    { t: "translate(560 250) rotate(-95) scale(1.2)", c: "#3E6152" },
    { t: "translate(360 300) rotate(-60) scale(1.3)", c: "#D9B87C" },
    { t: "translate(520 470) rotate(-150) scale(1.1)", c: "#C99E5F" },
    { t: "translate(120 430) rotate(20) scale(1.4)", c: "#3E6152" },
    { t: "translate(70 640) rotate(35) scale(1.6)", c: "#C99E5F" },
    { t: "translate(330 720) rotate(-15) scale(1.3)", c: "#D9B87C" },
    { t: "translate(540 700) rotate(-45) scale(1.0)", c: "#3E6152" },
    { t: "translate(240 560) rotate(70) scale(0.9)", c: "#C99E5F" },
    { t: "translate(480 20) rotate(-170) scale(0.9)", c: "#D9B87C" },
  ];

  return (
    <svg
      viewBox="0 0 600 800"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      aria-hidden="true"
    >
      <rect width="600" height="800" fill="#1C3B31" />
      {leaves.map((l, i) => (
        <g key={i} transform={l.t} stroke={l.c}>
          {leaf}
        </g>
      ))}
    </svg>
  );
}

export default function NewsletterModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="overlay-enter fixed inset-0 z-50 flex items-center justify-center bg-sage-deep/80 p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Newsletter sign up"
      onClick={onClose}
    >
      <div
        className="relative grid w-full max-w-[1000px] overflow-hidden shadow-2xl md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Form panel */}
        <div className="bg-cream px-8 py-12 sm:px-14 sm:py-16">
          <h2 className="font-display text-4xl text-sage-dark sm:text-5xl">Stay tuned</h2>
          <p className="mt-6 max-w-sm leading-relaxed text-muted">
            Subscribe to our newsletter and never miss our latest offers, events, etc
          </p>

          <form
            className="mt-10 space-y-5"
            onSubmit={(e) => {
              e.preventDefault();
              onClose();
            }}
          >
            <input
              type="text"
              placeholder="First name"
              className="w-full bg-[#E7E3DA] px-5 py-4 text-sm text-ink placeholder:text-muted focus:outline-none focus:ring-1 focus:ring-sage"
            />
            <input
              type="text"
              placeholder="Last name"
              className="w-full bg-[#E7E3DA] px-5 py-4 text-sm text-ink placeholder:text-muted focus:outline-none focus:ring-1 focus:ring-sage"
            />
            <input
              type="email"
              required
              placeholder="Email address"
              className="w-full bg-[#E7E3DA] px-5 py-4 text-sm text-ink placeholder:text-muted focus:outline-none focus:ring-1 focus:ring-sage"
            />
            <button
              type="submit"
              className="mt-2 bg-sage-deep px-10 py-4 text-[11px] font-semibold uppercase tracking-widest2 text-cream transition-colors hover:bg-sage"
            >
              Subscribe
            </button>
          </form>
        </div>

        {/* Decorative panel */}
        <div className="relative hidden md:block">
          <LeafPanel />
        </div>

        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-cream text-ink transition-colors hover:bg-coral hover:text-white"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M1 1l10 10M11 1L1 11" />
          </svg>
        </button>
      </div>
    </div>
  );
}
