"use client";

import Image from "next/image";
import { useEffect, useReducer, useRef, useState } from "react";

const POSTS = [
  {
    image:
      "https://images.unsplash.com/photo-1522056615691-da7b8106c665?q=80&w=900&auto=format&fit=crop",
    alt: "Snowboarder mid-air against a blue sky",
  },
  {
    image:
      "https://images.unsplash.com/photo-1502680390469-be75c86b636f?q=80&w=900&auto=format&fit=crop",
    alt: "Surfer sitting on a board in clear water",
  },
  {
    image:
      "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?q=80&w=900&auto=format&fit=crop",
    alt: "Family enjoying the beach together",
  },
  {
    image:
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=900&auto=format&fit=crop",
    alt: "Resort pool by the sea",
  },
  {
    image:
      "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=900&auto=format&fit=crop",
    alt: "Canoe on turquoise water",
  },
  {
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=900&auto=format&fit=crop",
    alt: "Beach at golden hour",
  },
  {
    image:
      "https://images.unsplash.com/photo-1523301343968-6a6ebf63c672?q=80&w=900&auto=format&fit=crop",
    alt: "Friends toasting drinks by the pool",
  },
  {
    image:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=900&auto=format&fit=crop",
    alt: "Kayaking over clear water",
  },
];

export default function Connect() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(4);
  const trackRef = useRef<HTMLDivElement>(null);

  const [, remeasure] = useReducer((x: number) => x + 1, 0);

  useEffect(() => {
    const update = () => {
      setVisible(window.innerWidth >= 1024 ? 4 : 2);
      remeasure();
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const maxIndex = Math.max(POSTS.length - visible, 0);
  const clamped = Math.min(index, maxIndex);

  const offset = () => {
    const track = trackRef.current;
    if (!track) return 0;
    const card = track.querySelector<HTMLElement>("[data-card]");
    if (!card) return 0;
    const gap = parseFloat(getComputedStyle(track).columnGap || "24");
    return clamped * (card.offsetWidth + gap);
  };

  return (
    <section className="overflow-hidden bg-cream">
      <div className="mx-auto max-w-[1100px] px-6 pb-24 pt-16 lg:pb-32">
        <div className="flex items-end justify-between">
          <div>
            <p className="font-display text-lg text-muted">
              Inspired by you, always
            </p>
            <h2 className="mt-1 font-display text-4xl text-ink sm:text-[42px]">
              Connect with us
            </h2>
          </div>
          <div className="flex items-center gap-8">
            <button
              onClick={() => setIndex((i) => Math.max(i - 1, 0))}
              disabled={clamped === 0}
              aria-label="Previous photos"
              className="text-ink transition-colors hover:text-coral disabled:cursor-default disabled:text-ink/25"
            >
              <svg width="36" height="12" viewBox="0 0 36 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M36 6H2M7 1 2 6l5 5" />
              </svg>
            </button>
            <button
              onClick={() => setIndex((i) => Math.min(i + 1, maxIndex))}
              disabled={clamped === maxIndex}
              aria-label="Next photos"
              className="text-ink transition-colors hover:text-coral disabled:cursor-default disabled:text-ink/25"
            >
              <svg width="36" height="12" viewBox="0 0 36 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M0 6h34M29 1l5 5-5 5" />
              </svg>
            </button>
          </div>
        </div>

        <div className="mt-12">
          <div
            ref={trackRef}
            className="flex gap-6 transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${offset()}px)` }}
          >
            {POSTS.map((post) => (
              <a
                key={post.image}
                data-card
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-[3/4] w-[calc((100%-1.5rem)/2)] shrink-0 overflow-hidden lg:w-[calc((100%-4.5rem)/4)]"
                aria-label="View post on Instagram"
              >
                <Image
                  src={post.image}
                  alt={post.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 text-white/90" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
