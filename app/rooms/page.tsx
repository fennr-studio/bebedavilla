import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Testimonial from "@/components/Testimonial";
import PageEnd from "@/components/PageEnd";
import { ROOM_DETAILS } from "@/lib/rooms";

export const metadata: Metadata = {
  title: "The Villa — Mere Bebe Da Villa",
};

export default function RoomsPage() {
  return (
    <main>
      <Header tone="dark" />

      {/* Intro */}
      <section className="mx-auto max-w-[1100px] px-6 pb-6 pt-16 lg:pt-24">
        <p className="font-display text-lg text-muted">The Villa</p>
        <h1 className="mt-2 font-display text-5xl text-ink sm:text-6xl">
          Explore the villa
        </h1>
        <p className="mt-6 max-w-md text-muted">
          Mere Bebe Da Villa is a 3BHK home booked as a whole — three
          air-conditioned bedrooms, three bathrooms, a full living room and
          kitchen, and a private garden terrace. Take a look around each space.
        </p>
      </section>

      {/* Room cards */}
      <section className="mx-auto grid max-w-[1100px] gap-x-14 gap-y-20 px-6 py-16 md:grid-cols-2 lg:pb-28">
        {ROOM_DETAILS.map((room) => (
          <article key={room.slug} className="text-center">
            <Link href={`/rooms/${room.slug}`} className="group block">
              <div className="relative aspect-[6/5] overflow-hidden">
                <Image
                  src={room.cardImage}
                  alt={room.cardAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <h2 className="mt-8 font-display text-3xl text-ink transition-colors group-hover:text-coral">
                {room.name}
              </h2>
            </Link>
            <p className="mx-auto mt-4 max-w-md text-sm text-muted">{room.cardText}</p>
            <Link href={`/rooms/${room.slug}`} className="link-underline mt-6 inline-block">
              View Room
            </Link>
          </article>
        ))}
      </section>

      <Testimonial
        quote="A truly comfortable stay. We booked the whole villa for a family reunion and it was spotless, spacious and well located."
        author="Verified guest"
      />

      {/* Accessible Accommodations */}
      <section className="mx-auto grid max-w-[1100px] items-center gap-14 px-6 py-24 md:grid-cols-2 lg:py-32">
        <div className="relative aspect-[4/5] overflow-hidden">
          {/* TODO: replace with a real photo of the villa's garden or terrace */}
          <Image
            src="/img/photo-1600585154340-be6161a56a0c.jpg"
            alt="The villa's private garden terrace"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div>
          <h2 className="font-display text-4xl leading-tight text-ink sm:text-[42px]">
            Everything
            <br />
            you need
          </h2>
          <p className="mt-6 max-w-md text-muted">
            The whole home is yours: air conditioning throughout, free WiFi and
            free private parking, a full kitchen, a washing machine and smart
            TVs in the living areas.
          </p>
          <p className="mt-4 max-w-md text-muted">
            Step outside to a private garden terrace and a children&rsquo;s play
            area. You&rsquo;re just 2.4 km from Jalandhar City railway station,
            with paid airport pickup available from Adampur.
          </p>
          <a
            href="/reservations"
            className="btn-outline mt-10 border-ink/50 text-ink hover:border-coral hover:bg-coral hover:text-white"
          >
            Book the villa
          </a>
        </div>
      </section>

      <PageEnd />
    </main>
  );
}
