"use client";

import { useState } from "react";
import NewsletterModal from "@/components/NewsletterModal";

export default function Newsletter() {
  const [open, setOpen] = useState(false);

  return (
    <section className="bg-sage-deep">
      <div className="mx-auto max-w-[1100px] px-6">
        <button
          onClick={() => setOpen(true)}
          className="group flex w-full items-center justify-center gap-4 py-14 font-display text-2xl text-cream transition-colors hover:text-coral sm:text-3xl"
        >
          Sign up for special offers and promotions
          <svg
            width="14"
            height="14"
            viewBox="0 0 12 12"
            fill="currentColor"
            className="transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          >
            <path d="M2 0l8 6-8 6z" />
          </svg>
        </button>
      </div>

      {open && <NewsletterModal onClose={() => setOpen(false)} />}
    </section>
  );
}
