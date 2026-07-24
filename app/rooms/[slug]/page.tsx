import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import SplitHero from "@/components/SplitHero";
import Testimonial from "@/components/Testimonial";
import FullCarousel from "@/components/FullCarousel";
import PageEnd from "@/components/PageEnd";
import { ROOM_DETAILS, getRoom } from "@/lib/rooms";

export function generateStaticParams() {
  return ROOM_DETAILS.map((room) => ({ slug: room.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const room = getRoom(params.slug);
  return {
    title: room
      ? `${room.name} — Mere Bebe Da Villa`
      : "The Villa — Mere Bebe Da Villa",
  };
}

export default function RoomDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const room = getRoom(params.slug);
  if (!room) notFound();

  const moreRooms = ROOM_DETAILS.filter((r) => r.slug !== room.slug).slice(0, 2);

  return (
    <main>
      <Header tone="dark" />

      <SplitHero
        eyebrow={room.name}
        title={room.tagline}
        image={room.heroImage}
        imageAlt={room.heroAlt}
        cta={{ label: "Make Reservation", href: "/reservations" }}
      >
        <p>{room.heroText}</p>
      </SplitHero>

      {/* Sights */}
      <section className="mx-auto grid max-w-[1100px] gap-10 px-6 py-24 md:grid-cols-2 lg:py-32">
        <h2 className="max-w-xs font-display text-4xl leading-tight text-ink sm:text-[42px]">
          {room.sightsTitle}
        </h2>
        <p className="self-center text-muted">{room.sightsText}</p>
      </section>

      {/* Amenities */}
      <section className="mx-auto grid max-w-[1100px] items-center gap-14 px-6 pb-24 md:grid-cols-2 lg:pb-32">
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src={room.amenitiesImage}
            alt={room.amenitiesAlt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div>
          <h2 className="font-display text-4xl text-ink sm:text-[42px]">
            Amenities
          </h2>
          <ul className="mt-8 max-w-md list-disc space-y-2.5 pl-5 text-sm text-muted">
            {room.amenities.map((amenity) => (
              <li key={amenity}>{amenity}</li>
            ))}
          </ul>
          <a
            href="#"
            className="btn-outline mt-10 border-ink/50 text-ink hover:border-coral hover:bg-coral hover:text-white"
          >
            View FAQs
          </a>
        </div>
      </section>

      <FullCarousel slides={room.slides} />

      <Testimonial quote={room.quote} author={room.quoteAuthor} />

      {/* More rooms */}
      <section className="mx-auto max-w-[1100px] px-6 py-24 lg:py-32">
        <h2 className="text-center font-display text-4xl text-ink sm:text-[42px]">
          More of the villa
        </h2>
        <div className="mt-16 grid gap-x-14 gap-y-20 md:grid-cols-2">
          {moreRooms.map((other) => (
            <article key={other.slug} className="text-center">
              <Link href={`/rooms/${other.slug}`} className="group block">
                <div className="relative aspect-[6/5] overflow-hidden">
                  <Image
                    src={other.cardImage}
                    alt={other.cardAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-8 font-display text-3xl text-ink transition-colors group-hover:text-coral">
                  {other.name}
                </h3>
              </Link>
              <p className="mx-auto mt-4 max-w-md text-sm text-muted">
                {other.cardText}
              </p>
              <Link
                href={`/rooms/${other.slug}`}
                className="link-underline mt-6 inline-block"
              >
                View Room
              </Link>
            </article>
          ))}
        </div>
      </section>

      <PageEnd />
    </main>
  );
}
