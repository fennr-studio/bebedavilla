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

// NOTE: every image below is still a placeholder — replace each path with real
// photographs of Mere Bebe Da Villa.
const CATEGORIES: GalleryCategory[] = [
  {
    name: "Bedrooms",
    cover: "/img/photo-1618773928121-c32242e63f39.jpg",
    coverAlt: "Bright master bedroom with white bedding",
    slides: [
      { image: "/img/photo-1618773928121-c32242e63f39.jpg", alt: "Master bedroom", caption: "The master bedroom" },
      { image: "/img/photo-1616486338812-3dadae4b4ace.jpg", alt: "Second bedroom", caption: "The second bedroom" },
      { image: "/img/photo-1583417319070-4a69db38a482.jpg", alt: "Third bedroom", caption: "The third bedroom" },
      { image: "/img/photo-1600210492486-724fe5c67fb0.jpg", alt: "Bedroom with soft lighting", caption: "Air conditioning in every room" },
      { image: "/img/photo-1552858725-2758b5fb1286.jpg", alt: "Attached bathroom", caption: "Attached bathrooms" },
      { image: "/img/photo-1533777857889-4be7c70b33f7.jpg", alt: "Bright bedroom window", caption: "Plenty of natural light" },
    ],
  },
  {
    name: "Living & Kitchen",
    cover: "/img/photo-1493809842364-78817add7ffb.jpg",
    coverAlt: "Spacious living room with comfortable sofas",
    slides: [
      { image: "/img/photo-1493809842364-78817add7ffb.jpg", alt: "Living room with sofas", caption: "The living room" },
      { image: "/img/photo-1556911220-bff31c812dba.jpg", alt: "Fully equipped kitchen", caption: "A full kitchen" },
      { image: "/img/photo-1520250497591-112f2f40a3f4.jpg", alt: "Dining area", caption: "Room to dine together" },
      { image: "/img/photo-1560448204-e02f11c3d0e2.jpg", alt: "Comfortable seating", caption: "Relaxed evenings in" },
      { image: "/img/photo-1551024506-0bccd828d307.jpg", alt: "Coffee and tea corner", caption: "Tea and coffee on hand" },
      { image: "/img/photo-1522673607200-164d1b6ce486.jpg", alt: "Reading nook", caption: "A cosy corner to unwind" },
    ],
  },
  {
    name: "Garden & Terrace",
    cover: "/img/photo-1600585154340-be6161a56a0c.jpg",
    coverAlt: "Private garden terrace at dusk",
    slides: [
      { image: "/img/photo-1600585154340-be6161a56a0c.jpg", alt: "Garden terrace", caption: "The private garden terrace" },
      { image: "/img/photo-1519671482749-fd09be7ccebf.jpg", alt: "Balcony with string lights", caption: "Balcony evenings" },
      { image: "/img/photo-1445019980597-93fa8acb246c.jpg", alt: "Garden pathway", caption: "A green space for the family" },
      { image: "/img/photo-1470225620780-dba8ba36b745.jpg", alt: "Morning tea outdoors", caption: "Morning chai in the garden" },
      { image: "/img/photo-1602002418082-a4443e081dd1.jpg", alt: "Children playing", caption: "Children's play area" },
      { image: "/img/photo-1529156069898-49953e39b3ac.jpg", alt: "Family gathering outdoors", caption: "Space for everyone" },
    ],
  },
  {
    name: "Around the Villa",
    cover: "/img/photo-1571896349842-33c89424de2d.jpg",
    coverAlt: "The villa lit in the evening",
    slides: [
      { image: "/img/photo-1571896349842-33c89424de2d.jpg", alt: "Villa exterior at dusk", caption: "The villa at dusk" },
      { image: "/img/photo-1544551763-46a013bb70d5.jpg", alt: "Private parking", caption: "Free private parking" },
      { image: "/img/photo-1573843981267-be1999ff37cd.jpg", alt: "The neighbourhood", caption: "Quiet Gopal Nagar" },
      { image: "/img/photo-1514362545857-3bc16c4c7d1b.jpg", alt: "Street near the villa", caption: "2.4 km from the railway station" },
      { image: "/img/photo-1523301343968-6a6ebf63c672.jpg", alt: "Guests relaxing together", caption: "Made for families and groups" },
      { image: "/img/photo-1555244162-803834f70033.jpg", alt: "Comfortable interiors", caption: "A true home away from home" },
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
