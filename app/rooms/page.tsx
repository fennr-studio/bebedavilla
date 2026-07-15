import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import Testimonial from "@/components/Testimonial";
import PageEnd from "@/components/PageEnd";

export const metadata: Metadata = {
  title: "Stay with us — VillaVista",
};

const ROOMS = [
  {
    name: "Premium Ocean View",
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1200&auto=format&fit=crop",
    alt: "Guest waking up to a panoramic ocean view",
    text: "Aliquam erat volutpat aecenas a est eget justo accumsan condimentum orbi ornare malesuada sagittis",
  },
  {
    name: "Poolside View",
    image:
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1200&auto=format&fit=crop",
    alt: "Bright bedroom with chandelier and french doors",
    text: "Nullam aliquam elit id enim sagittis ut tincidunt augue scelerisque for the ulla at metus nunc",
  },
  {
    name: "Villas",
    image:
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1200&auto=format&fit=crop",
    alt: "Villa living room with navy sofa and sea view",
    text: "Curabitur eu ipsum quam feugiat lacinia aliquam anteeu facilisis eros aecenas sit amet suscipit libero.",
  },
  {
    name: "Distinctive Suites",
    image:
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=1200&auto=format&fit=crop",
    alt: "Warmly lit distinctive suite interior",
    text: "Etiam a bibendum libero onec ultrices enim ac laoreet dignissim libero nulla porta risus iaculis fermentum lorem ligula",
  },
];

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
        {ROOMS.map((room) => (
          <article key={room.name} className="text-center">
            <div className="group relative aspect-[6/5] overflow-hidden">
              <Image
                src={room.image}
                alt={room.alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <h2 className="mt-8 font-display text-3xl text-ink">{room.name}</h2>
            <p className="mx-auto mt-4 max-w-md text-sm text-muted">{room.text}</p>
            <a href="#" className="link-underline mt-6 inline-block">
              View Room
            </a>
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
