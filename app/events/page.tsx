import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import Testimonial from "@/components/Testimonial";
import PageEnd from "@/components/PageEnd";

export const metadata: Metadata = {
  title: "What's On — VillaVista",
};

const FEATURED = [
  {
    name: "Rum Society",
    image:
      "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=1200&auto=format&fit=crop",
    alt: "Old fashioned cocktail with an orange twist",
    text: "Duis eget hendrerit nisl. Cras aliquam ante eu mollis auctor. Cras congue congue sapien, sit amet placerat neque commodo sed",
  },
  {
    name: "Bar Cart Series",
    image:
      "https://images.unsplash.com/photo-1543007630-9710e4a00a20?q=80&w=1200&auto=format&fit=crop",
    alt: "Friends dancing at an evening party",
    text: "Ut vehicula justo quis est convallis venenatis. Praesent sit amet fringilla tortor, eget vestibulum velit. Etiam eget dapibus lacus.",
  },
];

const WEEKLY = [
  {
    schedule: "Every Wednesday | 5pm-10pm",
    name: "Juego Wednesday - Game Night",
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=1200&auto=format&fit=crop",
    alt: "Colorful paper lanterns strung over a courtyard at night",
    text: "Duis laoreet elit nisl, eget mattis est vulputate quis. Integer lobortis neque et suscipit ultrices. Quisque blandit leo sed lectus tristique euismod.",
  },
  {
    schedule: "Every Thursday | 5pm-9pm",
    name: "The VillaVista Live",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop",
    alt: "Elegant restaurant dining room set for the evening",
    text: "Duis eget hendrerit nisl. Cras aliquam ante eu mollis auctor. Cras congue congue sapien, sit amet placerat neque commodo sed. Praesent mattis placerat nulla, sit amet ultrices tortor tristique ut.",
  },
  {
    schedule: "Every Friday at dusk",
    name: "Havana Nights",
    image:
      "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1200&auto=format&fit=crop",
    alt: "Guest enjoying a glass of wine in a candlelit lounge",
    text: "Donec non mollis felis. Pellentesque pretium eros libero, ut porta nibh ullamcorper eget. Aenean et aliquam orci. Nam placerat posuere molestie.",
  },
  {
    schedule: "Every Friday & Saturday | 6pm-10pm",
    name: "Salt River Shellac Society",
    image:
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1200&auto=format&fit=crop",
    alt: "DJ mixing records on a turntable",
    text: "Ut vehicula justo quis est convallis venenat raesent sit amet fringilla tortor, eget vestibulum velit. Etiam eget dapibus lacus. Mauris placerat ligula quis quam tincidunt iaculis.",
  },
  {
    schedule: "Every Sunday | 10am-2pm",
    name: "The VillaVista Season",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1200&auto=format&fit=crop",
    alt: "Fresh seasonal brunch plate with soft eggs",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce faucibus tortor vitae leo pretium porttitor. Donec malesuada velit ac interdum faucibus.",
  },
];

export default function EventsPage() {
  return (
    <main>
      <Header tone="dark" />

      {/* Intro */}
      <section className="mx-auto max-w-[1100px] px-6 pb-6 pt-16 lg:pt-24">
        <p className="font-display text-lg text-muted">Events</p>
        <h1 className="mt-2 max-w-xl font-display text-5xl leading-[1.1] text-ink sm:text-6xl">
          What&rsquo;s on at The VillaVista
        </h1>
        <p className="mt-6 max-w-md text-muted">
          Suspendisse potenti. Quisque sagittis auctor lacus, bibendum pulvinar
          nibh faucibus ac. Vivamus facilisis gravida sem, eu euismod neque
          venenatis in.
        </p>
      </section>

      {/* Featured events */}
      <section className="mx-auto grid max-w-[1100px] gap-x-14 gap-y-20 px-6 py-16 md:grid-cols-2">
        {FEATURED.map((event) => (
          <article key={event.name} className="text-center">
            <div className="group relative aspect-[6/5] overflow-hidden">
              <Image
                src={event.image}
                alt={event.alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <p className="mt-8 text-sm text-muted">Featured events</p>
            <h2 className="mt-2 font-display text-3xl text-ink">{event.name}</h2>
            <p className="mx-auto mt-4 max-w-md text-sm text-muted">{event.text}</p>
            <a href="#" className="link-underline mt-6 inline-block">
              Reserve Your Seat
            </a>
          </article>
        ))}
      </section>

      {/* Weekly events */}
      <section className="mx-auto max-w-[900px] space-y-24 px-6 py-16 lg:pb-28">
        {WEEKLY.map((event) => (
          <article
            key={event.name}
            className="grid items-center gap-10 md:grid-cols-[minmax(0,380px)_1fr] md:gap-16"
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src={event.image}
                alt={event.alt}
                fill
                sizes="(max-width: 768px) 100vw, 380px"
                className="object-cover"
              />
            </div>
            <div>
              <p className="font-display text-base text-muted">
                {event.schedule}
              </p>
              <h2 className="mt-3 max-w-xs font-display text-3xl leading-tight text-ink">
                {event.name}
              </h2>
              <p className="mt-5 max-w-sm text-sm text-muted">{event.text}</p>
            </div>
          </article>
        ))}
      </section>

      <Testimonial
        quote="The relaxed and sophisticated ambiance allowed me to melt into this treatment of royalty."
        author="Darrell Steward"
      />

      <PageEnd />
    </main>
  );
}
