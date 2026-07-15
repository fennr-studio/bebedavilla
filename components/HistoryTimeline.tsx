"use client";

import { useState } from "react";
import Image from "next/image";

type Era = {
  year: string;
  title: string;
  text: string;
  image: string;
  alt: string;
};

const ERAS: Era[] = [
  {
    year: "1905",
    title: "Our Story Begins",
    text: "In 1905, Donec porta dignissim lacus vitae tempor. Cras blandit, diam eget vestibulum dapibus, orci libero ornare diam, et porta felis augue non lectus. Ut vitae faucibus lorem. Suspendisse potenti. Nulla porttitor consequat nulla et tristique. Aliquam congue, leo ac suscipit dapibus, ligula nunc venenatis ante, vel aliquam leo sem ut ligula.",
    image:
      "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?q=80&w=1200&auto=format&fit=crop",
    alt: "Historic stone buildings beneath a wooded cliff",
  },
  {
    year: "1917",
    title: "The First Expansion",
    text: "The east wing rises, doubling the resort's rooms and adding the arcaded courtyard that guests still cross today. Aenean non odio eleifend, efficitur metus sit amet, rhoncus felis. Donec luctus pulvinar purus a tincidunt.",
    image:
      "https://images.unsplash.com/photo-1499678329028-101435549a4e?q=80&w=1200&auto=format&fit=crop",
    alt: "Coastal town with pastel facades",
  },
  {
    year: "1940",
    title: "A Seaside Landmark",
    text: "Named a landmark of the coast, the resort becomes a fixture of the golden age of travel. Cras maximus gravida augue vel pellentesque. Proin tristique, ante et imperdiet cursus, felis magna sagittis erat.",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop",
    alt: "The beach at golden hour",
  },
  {
    year: "1983",
    title: "The Grand Renovation",
    text: "A three-year restoration returns the original 1905 detailing to every public room while quietly modernizing everything behind the walls. Tincidunt bibendum risus lectus suscipit dui.",
    image:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=1200&auto=format&fit=crop",
    alt: "Restored ballroom with chandeliers",
  },
  {
    year: "1990",
    title: "The Grand Spa Opens",
    text: "The VillaVista Grand Spa opens its doors, bringing thermal baths and botanical treatments to the coast. Nam cursus accumsan augue, at commodo dui dapibus ut. Nulla facilisi.",
    image:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=1200&auto=format&fit=crop",
    alt: "Guests relaxing in the spa",
  },
  {
    year: "2001",
    title: "A New Century",
    text: "A new generation of the founding family takes the helm, recommitting the resort to its original promise: unhurried luxury by the sea. Maecenas facilisis tristique massa.",
    image:
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1200&auto=format&fit=crop",
    alt: "Resort walkway lit at dusk",
  },
  {
    year: "2006",
    title: "The Villas Open",
    text: "Twelve private villas open along the garden edge of the property, each with its own terrace and, for a lucky few, a private pool. In lacinia libero tempus molestie.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
    alt: "Villa with private pool at dusk",
  },
  {
    year: "2012",
    title: "Farm to Table",
    text: "The Siesta Club rebuilds its kitchen around the resort's own gardens and the morning catch, a philosophy that still shapes every menu. Fusce faucibus tortor vitae leo pretium porttitor.",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1200&auto=format&fit=crop",
    alt: "Guests dining outdoors",
  },
  {
    year: "2020",
    title: "Reimagined for Tomorrow",
    text: "A property-wide renewal pairs the resort's 1905 soul with a pledge to the coast that hosts it — 1% for the Planet, solar fields, and zero single-use plastics. Donec malesuada velit ac interdum faucibus.",
    image:
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=1200&auto=format&fit=crop",
    alt: "Aerial view of thatched villas among palms",
  },
];

export default function HistoryTimeline() {
  const [active, setActive] = useState(0);
  const era = ERAS[active];

  return (
    <section className="mx-auto max-w-[1100px] px-6 py-24 lg:py-32">
      <p className="text-center font-display text-lg text-muted">
        The Grand Dame
      </p>
      <h2 className="mt-1 text-center font-display text-4xl text-ink sm:text-[42px]">
        Our History
      </h2>

      {/* Year track */}
      <div className="mt-14 flex flex-wrap items-center justify-center gap-y-4">
        {ERAS.map((e, i) => (
          <span key={e.year} className="flex items-center">
            {i > 0 && <span className="mx-2 h-px w-6 bg-coral/50 sm:w-8" />}
            <button
              onClick={() => setActive(i)}
              aria-pressed={i === active}
              className={`flex h-11 w-11 items-center justify-center rounded-full text-xs tracking-wide transition-all ${
                i === active
                  ? "border border-coral text-coral"
                  : "text-ink hover:text-coral"
              }`}
            >
              {e.year}
            </button>
          </span>
        ))}
      </div>

      {/* Active era */}
      <div className="mx-auto mt-16 grid max-w-[860px] items-center gap-10 md:grid-cols-[minmax(0,380px)_1fr] md:gap-16">
        <div className="relative aspect-[5/4] overflow-hidden">
          <Image
            key={era.image}
            src={era.image}
            alt={era.alt}
            fill
            sizes="(max-width: 768px) 100vw, 380px"
            className="object-cover"
          />
        </div>
        <div>
          <p className="font-display text-base text-coral">{era.year}</p>
          <h3 className="mt-2 font-display text-3xl text-ink">{era.title}</h3>
          <p className="mt-5 max-w-sm text-sm text-muted">{era.text}</p>
        </div>
      </div>
    </section>
  );
}
