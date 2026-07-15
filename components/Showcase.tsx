"use client";

import Image from "next/image";
import { useState } from "react";

const SLIDES = [
  {
    image:
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=1920&auto=format&fit=crop",
    caption: "Welcome to the VillaVista",
  },
  {
    image:
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=1920&auto=format&fit=crop",
    caption: "Infinity pool at golden hour",
  },
  {
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1920&auto=format&fit=crop",
    caption: "Steps from the shoreline",
  },
  {
    image:
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1920&auto=format&fit=crop",
    caption: "Suites with a view",
  },
  {
    image:
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=1920&auto=format&fit=crop",
    caption: "Private cabanas",
  },
  {
    image:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1920&auto=format&fit=crop",
    caption: "Days on the water",
  },
  {
    image:
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=1920&auto=format&fit=crop",
    caption: "Garden pathways",
  },
  {
    image:
      "https://images.unsplash.com/photo-1522798514-97ceb8c4f1c8?q=80&w=1920&auto=format&fit=crop",
    caption: "Evenings by the fire",
  },
  {
    image:
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1920&auto=format&fit=crop",
    caption: "The beach at dawn",
  },
];

export default function Showcase() {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length);
  const next = () => setIndex((i) => (i + 1) % SLIDES.length);

  return (
    <section className="bg-cream">
      <div className="relative h-[420px] w-full sm:h-[560px]">
        {SLIDES.map((slide, i) => (
          <Image
            key={slide.image}
            src={slide.image}
            alt={slide.caption}
            fill
            sizes="100vw"
            className={`object-cover transition-opacity duration-700 ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>

      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5 lg:px-12">
        <p className="flex items-center gap-6 text-sm text-muted">
          <span className="tabular-nums">
            {index + 1}/{SLIDES.length}
          </span>
          <span>{SLIDES[index].caption}</span>
        </p>

        <div className="flex items-center gap-8">
          <button onClick={prev} aria-label="Previous slide" className="text-ink/30 transition-colors hover:text-coral">
            <svg width="36" height="12" viewBox="0 0 36 12" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M36 6H2M7 1 2 6l5 5" />
            </svg>
          </button>
          <button onClick={next} aria-label="Next slide" className="text-ink transition-colors hover:text-coral">
            <svg width="36" height="12" viewBox="0 0 36 12" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M0 6h34M29 1l5 5-5 5" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
