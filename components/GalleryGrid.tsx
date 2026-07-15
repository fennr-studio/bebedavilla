"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

type GallerySlide = { image: string; alt: string; caption: string };

type GalleryCategory = {
  name: string;
  cover: string;
  coverAlt: string;
  slides: GallerySlide[];
};

const CATEGORIES: GalleryCategory[] = [
  {
    name: "The resort",
    cover:
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=1200&auto=format&fit=crop",
    coverAlt: "Hanging daybed overlooking palms and hills",
    slides: [
      {
        image:
          "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=1800&auto=format&fit=crop",
        alt: "Hanging daybed with champagne service",
        caption: "The garden daybeds",
      },
      {
        image:
          "https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=1800&auto=format&fit=crop",
        alt: "Infinity pool beside the sea",
        caption: "The seafront pool",
      },
      {
        image:
          "https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1800&auto=format&fit=crop",
        alt: "Resort walkway lit at dusk",
        caption: "The grounds at dusk",
      },
      {
        image:
          "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
        alt: "Beach at golden hour",
        caption: "Our private beach",
      },
      {
        image:
          "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1800&auto=format&fit=crop",
        alt: "Garden terrace with morning coffee",
        caption: "Garden terraces",
      },
      {
        image:
          "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1800&auto=format&fit=crop",
        alt: "Canoe on turquoise water",
        caption: "The lagoon",
      },
    ],
  },
  {
    name: "Rooms",
    cover:
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1200&auto=format&fit=crop",
    coverAlt: "Bright bedroom with chandelier and french doors",
    slides: [
      {
        image:
          "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1800&auto=format&fit=crop",
        alt: "Bedroom with chandelier and french doors",
        caption: "Poolside View king",
      },
      {
        image:
          "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1800&auto=format&fit=crop",
        alt: "Room with panoramic ocean view",
        caption: "Premium Ocean View",
      },
      {
        image:
          "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1800&auto=format&fit=crop",
        alt: "Villa living room",
        caption: "Villa living room",
      },
      {
        image:
          "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=1800&auto=format&fit=crop",
        alt: "Warmly lit suite",
        caption: "Distinctive Suite",
      },
      {
        image:
          "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=1800&auto=format&fit=crop",
        alt: "Suite bedroom with layered lighting",
        caption: "Suite bedroom",
      },
      {
        image:
          "https://images.unsplash.com/photo-1552858725-2758b5fb1286?q=80&w=1800&auto=format&fit=crop",
        alt: "Marble bathroom with soaking tub",
        caption: "Marble baths",
      },
    ],
  },
  {
    name: "The Villa Siesta Club",
    cover:
      "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?q=80&w=1200&auto=format&fit=crop",
    coverAlt: "Waterside dining terrace at dusk",
    slides: [
      {
        image:
          "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?q=80&w=1800&auto=format&fit=crop",
        alt: "Waterside dining terrace at dusk",
        caption: "The terrace at dusk",
      },
      {
        image:
          "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1800&auto=format&fit=crop",
        alt: "Guests dining outdoors",
        caption: "Long-table dinners",
      },
      {
        image:
          "https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=1800&auto=format&fit=crop",
        alt: "Craft cocktail with herbs",
        caption: "The cocktail program",
      },
      {
        image:
          "https://images.unsplash.com/photo-1528207776546-365bb710ee93?q=80&w=1800&auto=format&fit=crop",
        alt: "Pancakes with strawberries",
        caption: "Weekend brunch",
      },
      {
        image:
          "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1800&auto=format&fit=crop",
        alt: "Cafe interior",
        caption: "Siesta Grill",
      },
      {
        image:
          "https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=1800&auto=format&fit=crop",
        alt: "Grilled catch of the day",
        caption: "Catch of the day",
      },
    ],
  },
  {
    name: "Spa & Pools",
    cover:
      "https://images.unsplash.com/photo-1554966490-b45ba9d0d52f?q=80&w=1200&auto=format&fit=crop",
    coverAlt: "Wooden sauna interior",
    slides: [
      {
        image:
          "https://images.unsplash.com/photo-1554966490-b45ba9d0d52f?q=80&w=1800&auto=format&fit=crop",
        alt: "Wooden sauna interior",
        caption: "The cedar sauna",
      },
      {
        image:
          "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=1800&auto=format&fit=crop",
        alt: "Guests with cucumber eye treatments",
        caption: "Treatment lounges",
      },
      {
        image:
          "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=1800&auto=format&fit=crop",
        alt: "Flower petal milk bath",
        caption: "Botanical baths",
      },
      {
        image:
          "https://images.unsplash.com/photo-1583417319070-4a69db38a482?q=80&w=1800&auto=format&fit=crop",
        alt: "Group spa day in robes",
        caption: "Group spa days",
      },
      {
        image:
          "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1800&auto=format&fit=crop",
        alt: "Guest in a robe with tea",
        caption: "The relaxation room",
      },
      {
        image:
          "https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=1800&auto=format&fit=crop",
        alt: "Pool by the sea",
        caption: "The seafront pool",
      },
    ],
  },
  {
    name: "Meeting & Events",
    cover:
      "https://images.unsplash.com/photo-1517502884422-41eaead166d4?q=80&w=1200&auto=format&fit=crop",
    coverAlt: "Conference room with a long table and glass walls",
    slides: [
      {
        image:
          "https://images.unsplash.com/photo-1517502884422-41eaead166d4?q=80&w=1800&auto=format&fit=crop",
        alt: "Conference room with glass walls",
        caption: "The boardroom",
      },
      {
        image:
          "https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1800&auto=format&fit=crop",
        alt: "Light-filled venue with staircase",
        caption: "The atrium",
      },
      {
        image:
          "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1800&auto=format&fit=crop",
        alt: "Lounge meeting space",
        caption: "Breakout lounges",
      },
      {
        image:
          "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1800&auto=format&fit=crop",
        alt: "Team in a workshop",
        caption: "Workshops & retreats",
      },
      {
        image:
          "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1800&auto=format&fit=crop",
        alt: "Outdoor gathering",
        caption: "Garden receptions",
      },
      {
        image:
          "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=1800&auto=format&fit=crop",
        alt: "Courtyard with string lights",
        caption: "Evening events",
      },
    ],
  },
  {
    name: "Weddings",
    cover:
      "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=1200&auto=format&fit=crop",
    coverAlt: "Wedding arch with flowers against greenery",
    slides: [
      {
        image:
          "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=1800&auto=format&fit=crop",
        alt: "Ballroom set for a ceremony",
        caption: "Orangedale Ballroom",
      },
      {
        image:
          "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=1800&auto=format&fit=crop",
        alt: "Floral wedding arch",
        caption: "Garden ceremonies",
      },
      {
        image:
          "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1800&auto=format&fit=crop",
        alt: "Couple in the gardens",
        caption: "The garden bridge",
      },
      {
        image:
          "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=1800&auto=format&fit=crop",
        alt: "Gazebo dressed for a wedding",
        caption: "The gazebo",
      },
      {
        image:
          "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1800&auto=format&fit=crop",
        alt: "Newlyweds at a beach ceremony",
        caption: "Beachside vows",
      },
      {
        image:
          "https://images.unsplash.com/photo-1530023367847-a683933f4172?q=80&w=1800&auto=format&fit=crop",
        alt: "Wedding party with heart balloons",
        caption: "The send-off",
      },
    ],
  },
];

function Lightbox({
  category,
  onClose,
}: {
  category: GalleryCategory;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(0);
  const { slides } = category;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % slides.length);
      if (e.key === "ArrowLeft")
        setIndex((i) => (i - 1 + slides.length) % slides.length);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, slides.length]);

  return (
    <div
      className="overlay-enter fixed inset-0 z-50 flex items-center justify-center bg-[#1d1d1b]/90 p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`${category.name} gallery`}
      onClick={onClose}
    >
      <div
        className="w-full max-w-[980px] rounded-3xl bg-cream p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Card head */}
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl text-ink sm:text-3xl">
            {category.name}
          </h2>
          <button
            onClick={onClose}
            aria-label="Close gallery"
            className="flex h-10 w-10 items-center justify-center text-ink transition-colors hover:text-coral"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M1 1l18 18M19 1L1 19" />
            </svg>
          </button>
        </div>

        {/* Image */}
        <div className="relative mt-5 aspect-[16/9] overflow-hidden rounded-lg">
          {slides.map((slide, i) => (
            <div
              key={slide.image}
              className={`absolute inset-0 transition-opacity duration-500 ${
                i === index ? "opacity-100" : "opacity-0"
              }`}
              aria-hidden={i !== index}
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 980px"
                className="object-cover"
              />
            </div>
          ))}
        </div>

        {/* Strip */}
        <div className="mt-5 flex items-center gap-6 text-sm">
          <span className="text-ink">
            {index + 1}/{slides.length}
          </span>
          <span className="text-muted">{slides[index].caption}</span>
          <span className="ml-auto flex items-center gap-7">
            <button
              onClick={() =>
                setIndex((i) => (i - 1 + slides.length) % slides.length)
              }
              aria-label="Previous photo"
              className="text-ink/30 transition-colors hover:text-ink"
            >
              <svg width="36" height="12" viewBox="0 0 36 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M36 6H2M7 1 2 6l5 5" />
              </svg>
            </button>
            <button
              onClick={() => setIndex((i) => (i + 1) % slides.length)}
              aria-label="Next photo"
              className="text-ink transition-colors hover:text-coral"
            >
              <svg width="36" height="12" viewBox="0 0 36 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M0 6h34M29 1l5 5-5 5" />
              </svg>
            </button>
          </span>
        </div>
      </div>
    </div>
  );
}

export default function GalleryGrid() {
  const [openCategory, setOpenCategory] = useState<GalleryCategory | null>(null);

  return (
    <>
      <section className="mx-auto grid max-w-[1100px] gap-x-14 gap-y-20 px-6 py-16 md:grid-cols-2 lg:pb-28">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.name}
            onClick={() => setOpenCategory(cat)}
            className="group block text-center"
          >
            <div className="relative aspect-[6/5] overflow-hidden">
              <Image
                src={cat.cover}
                alt={cat.coverAlt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <h2 className="mt-8 font-display text-3xl text-ink transition-colors group-hover:text-coral">
              {cat.name}
            </h2>
          </button>
        ))}
      </section>

      {openCategory && (
        <Lightbox category={openCategory} onClose={() => setOpenCategory(null)} />
      )}
    </>
  );
}
