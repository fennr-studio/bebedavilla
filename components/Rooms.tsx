"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

// NOTE: images below are still placeholders — swap for real photos of the villa.
const ROOMS = [
  {
    name: "Master Bedroom",
    href: "/rooms",
    image:
      "/img/photo-1590490360182-c33d57733427.jpg",
  },
  {
    name: "Second Bedroom",
    href: "/rooms",
    image:
      "/img/photo-1618773928121-c32242e63f39.jpg",
  },
  {
    name: "Third Bedroom",
    href: "/rooms",
    image:
      "/img/photo-1602002418082-a4443e081dd1.jpg",
  },
  {
    name: "Living Room & Kitchen",
    href: "/rooms",
    image:
      "/img/photo-1611892440504-42a792e24d32.jpg",
  },
];

export default function Rooms() {
  const [active, setActive] = useState(1);

  return (
    <section id="rooms" className="bg-cream">
      <div className="mx-auto grid max-w-[1100px] items-center gap-14 px-6 pb-24 md:grid-cols-2 lg:pb-32">
        {/* Image */}
        <div className="relative aspect-[4/5] w-full overflow-hidden">
          <Image
            key={ROOMS[active].image}
            src={ROOMS[active].image}
            alt={ROOMS[active].name}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        {/* Content */}
        <div>
          <p className="font-display text-lg text-muted">The Villa</p>
          <h2 className="mt-2 font-display text-4xl text-ink sm:text-[42px]">
            Room to make yourself at home
          </h2>
          <p className="mt-5 max-w-sm text-muted">
            Three private bedrooms, three bathrooms, a full living room and a
            complete kitchen — the entire home is yours.
          </p>

          <ul className="mt-10 border-t border-ink/15">
            {ROOMS.map((room, i) => {
              const isActive = i === active;
              return (
                <li key={room.name} className="border-b border-ink/15">
                  <Link
                    href={room.href}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className={`flex w-full items-center gap-3 py-5 text-left font-display text-2xl transition-colors ${
                      isActive ? "text-coral" : "text-ink hover:text-coral"
                    }`}
                  >
                    <span
                      className={`transition-all ${
                        isActive ? "opacity-100" : "w-0 -translate-x-2 opacity-0"
                      }`}
                      aria-hidden="true"
                    >
                      <svg width="18" height="10" viewBox="0 0 18 10" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M2 5h13M12 1.5 15.5 5 12 8.5" />
                        <circle cx="2" cy="5" r="1.4" fill="currentColor" stroke="none" />
                      </svg>
                    </span>
                    {room.name}
                  </Link>
                </li>
              );
            })}
          </ul>

          <a
            href="/rooms"
            className="btn-outline mt-12 border-ink/50 text-ink hover:border-coral hover:bg-coral hover:text-white"
          >
            See the whole villa
          </a>
        </div>
      </div>
    </section>
  );
}
