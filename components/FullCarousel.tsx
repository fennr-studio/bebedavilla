"use client";

import { useState } from "react";
import Image from "next/image";

export type CarouselSlide = { image: string; alt: string; caption: string };

export default function FullCarousel({ slides }: { slides: CarouselSlide[] }) {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setIndex((i) => (i + 1) % slides.length);

  return (
    <section>
      <div className="relative h-[55vh] overflow-hidden lg:h-[72vh]">
        {slides.map((slide, i) => (
          <div
            key={slide.image}
            className={`absolute inset-0 transition-opacity duration-700 ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
            aria-hidden={i !== index}
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      <div className="flex items-center gap-8 border-b border-ink/10 bg-cream px-6 py-4 text-sm lg:px-12">
        <span className="text-ink">
          {index + 1}/{slides.length}
        </span>
        <span className="text-muted">{slides[index].caption}</span>
        <span className="ml-auto flex items-center gap-8">
          <button onClick={prev} aria-label="Previous slide" className="text-ink/30 transition-colors hover:text-ink">
            <svg width="36" height="12" viewBox="0 0 36 12" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M36 6H2M7 1 2 6l5 5" />
            </svg>
          </button>
          <button onClick={next} aria-label="Next slide" className="text-ink transition-colors hover:text-coral">
            <svg width="36" height="12" viewBox="0 0 36 12" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M0 6h34M29 1l5 5-5 5" />
            </svg>
          </button>
        </span>
      </div>
    </section>
  );
}
