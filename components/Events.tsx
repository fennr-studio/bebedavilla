import Image from "next/image";

const EVENTS = [
  {
    eyebrow: "Weddings",
    title: "A history of romance",
    copy: "You have dreamt of a perfect wedding day with romance, enchantment, and breathtaking beauty abound.",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop",
    alt: "Bride and groom at an outdoor wedding",
    href: "/weddings",
  },
  {
    eyebrow: "Meeting & Events",
    title: "Gather together",
    copy: "Grand ballrooms to professional and unique meeting rooms ideal for large and small gatherings.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1200&auto=format&fit=crop",
    alt: "Bright modern meeting lounge",
    href: "/meetings",
  },
];

export default function Events() {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-[1100px] px-6 pb-8 pt-24 lg:pt-32">
        <div className="text-center">
          <p className="font-display text-lg text-muted">
            We&apos;ll make it happen
          </p>
          <h2 className="mt-2 font-display text-4xl text-ink sm:text-[42px]">
            Events
          </h2>
        </div>

        <div className="mt-16 grid gap-14 sm:grid-cols-2">
          {EVENTS.map((event) => (
            <article key={event.title} className="text-center">
              <div className="relative aspect-square w-full overflow-hidden">
                <Image
                  src={event.image}
                  alt={event.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <p className="mt-8 font-display text-muted">{event.eyebrow}</p>
              <h3 className="mt-1 font-display text-3xl text-ink">
                {event.title}
              </h3>
              <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted">
                {event.copy}
              </p>
              <a href={event.href} className="link-underline mt-6 inline-block">
                Learn more
              </a>
            </article>
          ))}
        </div>

        <hr className="mt-20 border-ink/15" />
      </div>
    </section>
  );
}
