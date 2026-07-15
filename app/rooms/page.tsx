import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Testimonial from "@/components/Testimonial";
import PageEnd from "@/components/PageEnd";
import { ROOM_DETAILS } from "@/lib/rooms";

export const metadata: Metadata = {
  title: "Stay with us — VillaVista",
};

export default function RoomsPage() {
  return (
    <main>
      <Header tone="dark" />

      {/* Intro */}
      <section className="mx-auto max-w-[1100px] px-6 pb-6 pt-16 lg:pt-24">
        <p className="font-display text-lg text-muted">Rooms</p>
        <h1 className="mt-2 font-display text-5xl text-ink sm:text-6xl">
          Stay with us
        </h1>
        <p className="mt-6 max-w-md text-muted">
          Cras rhoncus lacinia eros, nec dictum odio consectetur non uis
          bibendum nunc tortor eu rutrum tortor maximus.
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
        quote="A truly spectacular and legendary resort. I recently stayed here as part of a reunion trip with friends"
        author="Darrell Steward"
      />

      {/* Accessible Accommodations */}
      <section className="mx-auto grid max-w-[1100px] items-center gap-14 px-6 py-24 md:grid-cols-2 lg:py-32">
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1200&auto=format&fit=crop"
            alt="Accessible workspace with desk, chair and plants"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div>
          <h2 className="font-display text-4xl leading-tight text-ink sm:text-[42px]">
            Accessible
            <br />
            Accommodations
          </h2>
          <p className="mt-6 max-w-md text-muted">
            Duis laoreet elit nisl, eget mattis est vulputate quis. Integer
            lobortis neque et suscipit ultrices.
          </p>
          <p className="mt-4 max-w-md text-muted">
            Quisque blandit leo sed lectus tristique euismod. Nulla et ligula
            vel felis tincidunt rutrum. Nulla sit amet metus blandit, convallis
            magna vitae, gravida lectus. Nulla facilisi. Maecenas auctor nibh
            lacus, ut sollicitudin urna lacinia et.
          </p>
          <a
            href="#"
            className="btn-outline mt-10 border-ink/50 text-ink hover:border-coral hover:bg-coral hover:text-white"
          >
            View Rooms
          </a>
        </div>
      </section>

      <PageEnd />
    </main>
  );
}
