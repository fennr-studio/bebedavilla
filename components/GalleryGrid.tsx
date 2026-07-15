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
      "/img/photo-1571003123894-1f0594d2b5d9.jpg",
    coverAlt: "Hanging daybed overlooking palms and hills",
    slides: [
      {
        image:
          "/img/photo-1571003123894-1f0594d2b5d9.jpg",
        alt: "Hanging daybed with champagne service",
        caption: "The garden daybeds",
      },
      {
        image:
          "/img/photo-1540541338287-41700207dee6.jpg",
        alt: "Infinity pool beside the sea",
        caption: "The seafront pool",
      },
      {
        image:
          "/img/photo-1571896349842-33c89424de2d.jpg",
        alt: "Resort walkway lit at dusk",
        caption: "The grounds at dusk",
      },
      {
        image:
          "/img/photo-1507525428034-b723cf961d3e.jpg",
        alt: "Beach at golden hour",
        caption: "Our private beach",
      },
      {
        image:
          "/img/photo-1470337458703-46ad1756a187.jpg",
        alt: "Garden terrace with morning coffee",
        caption: "Garden terraces",
      },
      {
        image:
          "/img/photo-1476514525535-07fb3b4ae5f1.jpg",
        alt: "Canoe on turquoise water",
        caption: "The lagoon",
      },
    ],
  },
  {
    name: "Rooms",
    cover:
      "/img/photo-1590490360182-c33d57733427.jpg",
    coverAlt: "Bright bedroom with chandelier and french doors",
    slides: [
      {
        image:
          "/img/photo-1590490360182-c33d57733427.jpg",
        alt: "Bedroom with chandelier and french doors",
        caption: "Poolside View king",
      },
      {
        image:
          "/img/photo-1582719478250-c89cae4dc85b.jpg",
        alt: "Room with panoramic ocean view",
        caption: "Premium Ocean View",
      },
      {
        image:
          "/img/photo-1493809842364-78817add7ffb.jpg",
        alt: "Villa living room",
        caption: "Villa living room",
      },
      {
        image:
          "/img/photo-1631049307264-da0ec9d70304.jpg",
        alt: "Warmly lit suite",
        caption: "Distinctive Suite",
      },
      {
        image:
          "/img/photo-1611892440504-42a792e24d32.jpg",
        alt: "Suite bedroom with layered lighting",
        caption: "Suite bedroom",
      },
      {
        image:
          "/img/photo-1552858725-2758b5fb1286.jpg",
        alt: "Marble bathroom with soaking tub",
        caption: "Marble baths",
      },
    ],
  },
  {
    name: "The Villa Siesta Club",
    cover:
      "/img/photo-1533777857889-4be7c70b33f7.jpg",
    coverAlt: "Waterside dining terrace at dusk",
    slides: [
      {
        image:
          "/img/photo-1533777857889-4be7c70b33f7.jpg",
        alt: "Waterside dining terrace at dusk",
        caption: "The terrace at dusk",
      },
      {
        image:
          "/img/photo-1414235077428-338989a2e8c0.jpg",
        alt: "Guests dining outdoors",
        caption: "Long-table dinners",
      },
      {
        image:
          "/img/photo-1551024709-8f23befc6f87.jpg",
        alt: "Craft cocktail with herbs",
        caption: "The cocktail program",
      },
      {
        image:
          "/img/photo-1528207776546-365bb710ee93.jpg",
        alt: "Pancakes with strawberries",
        caption: "Weekend brunch",
      },
      {
        image:
          "/img/photo-1554118811-1e0d58224f24.jpg",
        alt: "Cafe interior",
        caption: "Siesta Grill",
      },
      {
        image:
          "/img/photo-1467003909585-2f8a72700288.jpg",
        alt: "Grilled catch of the day",
        caption: "Catch of the day",
      },
    ],
  },
  {
    name: "Spa & Pools",
    cover:
      "/img/photo-1583416750470-965b2707b355.jpg",
    coverAlt: "Wooden sauna interior",
    slides: [
      {
        image:
          "/img/photo-1583416750470-965b2707b355.jpg",
        alt: "Wooden sauna interior",
        caption: "The cedar sauna",
      },
      {
        image:
          "/img/photo-1544161515-4ab6ce6db874.jpg",
        alt: "Guests with cucumber eye treatments",
        caption: "Treatment lounges",
      },
      {
        image:
          "/img/photo-1570172619644-dfd03ed5d881.jpg",
        alt: "Flower petal milk bath",
        caption: "Botanical baths",
      },
      {
        image:
          "/img/photo-1583417319070-4a69db38a482.jpg",
        alt: "Group spa day in robes",
        caption: "Group spa days",
      },
      {
        image:
          "/img/photo-1540555700478-4be289fbecef.jpg",
        alt: "Guest in a robe with tea",
        caption: "The relaxation room",
      },
      {
        image:
          "/img/photo-1540541338287-41700207dee6.jpg",
        alt: "Pool by the sea",
        caption: "The seafront pool",
      },
    ],
  },
  {
    name: "Meeting & Events",
    cover:
      "/img/photo-1517502884422-41eaead166d4.jpg",
    coverAlt: "Conference room with a long table and glass walls",
    slides: [
      {
        image:
          "/img/photo-1517502884422-41eaead166d4.jpg",
        alt: "Conference room with glass walls",
        caption: "The boardroom",
      },
      {
        image:
          "/img/photo-1497366811353-6870744d04b2.jpg",
        alt: "Light-filled venue with staircase",
        caption: "The atrium",
      },
      {
        image:
          "/img/photo-1497366216548-37526070297c.jpg",
        alt: "Lounge meeting space",
        caption: "Breakout lounges",
      },
      {
        image:
          "/img/photo-1552664730-d307ca884978.jpg",
        alt: "Team in a workshop",
        caption: "Workshops & retreats",
      },
      {
        image:
          "/img/photo-1529156069898-49953e39b3ac.jpg",
        alt: "Outdoor gathering",
        caption: "Garden receptions",
      },
      {
        image:
          "/img/photo-1519671482749-fd09be7ccebf.jpg",
        alt: "Courtyard with string lights",
        caption: "Evening events",
      },
    ],
  },
  {
    name: "Weddings",
    cover:
      "/img/photo-1465495976277-4387d4b0b4c6.jpg",
    coverAlt: "Wedding arch with flowers against greenery",
    slides: [
      {
        image:
          "/img/photo-1519167758481-83f550bb49b3.jpg",
        alt: "Ballroom set for a ceremony",
        caption: "Orangedale Ballroom",
      },
      {
        image:
          "/img/photo-1465495976277-4387d4b0b4c6.jpg",
        alt: "Floral wedding arch",
        caption: "Garden ceremonies",
      },
      {
        image:
          "/img/photo-1519741497674-611481863552.jpg",
        alt: "Couple in the gardens",
        caption: "The garden bridge",
      },
      {
        image:
          "/img/photo-1464366400600-7168b8af9bc3.jpg",
        alt: "Gazebo dressed for a wedding",
        caption: "The gazebo",
      },
      {
        image:
          "/img/photo-1511285560929-80b456fea0bc.jpg",
        alt: "Newlyweds at a beach ceremony",
        caption: "Beachside vows",
      },
      {
        image:
          "/img/photo-1530023367847-a683933f4172.jpg",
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
