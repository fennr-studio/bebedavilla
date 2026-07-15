import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Testimonial from "@/components/Testimonial";
import PageEnd from "@/components/PageEnd";

export const metadata: Metadata = {
  title: "Gallery — VillaVista",
};

const CATEGORIES = [
  {
    name: "The resort",
    href: "/",
    image:
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=1200&auto=format&fit=crop",
    alt: "Hanging daybed overlooking palms and hills",
  },
  {
    name: "Rooms",
    href: "/rooms",
    image:
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1200&auto=format&fit=crop",
    alt: "Bright bedroom with chandelier and french doors",
  },
  {
    name: "The Villa Siesta Club",
    href: "/dining",
    image:
      "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?q=80&w=1200&auto=format&fit=crop",
    alt: "Waterside dining terrace at dusk",
  },
  {
    name: "Spa & Pools",
    href: "/spa",
    image:
      "https://images.unsplash.com/photo-1554966490-b45ba9d0d52f?q=80&w=1200&auto=format&fit=crop",
    alt: "Wooden sauna interior",
  },
  {
    name: "Meeting & Events",
    href: "/meetings",
    image:
      "https://images.unsplash.com/photo-1517502884422-41eaead166d4?q=80&w=1200&auto=format&fit=crop",
    alt: "Conference room with a long table and glass walls",
  },
  {
    name: "Weddings",
    href: "/weddings",
    image:
      "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=1200&auto=format&fit=crop",
    alt: "Wedding arch with flowers against greenery",
  },
];

export default function GalleryPage() {
  return (
    <main>
      <Header tone="dark" />

      {/* Intro */}
      <section className="mx-auto max-w-[1100px] px-6 pb-6 pt-16 lg:pt-24">
        <p className="font-display text-lg text-muted">Gallery</p>
        <h1 className="mt-2 max-w-xl font-display text-5xl leading-[1.1] text-ink sm:text-6xl">
          Explore the Villa Siesta gallery
        </h1>
      </section>

      {/* Categories */}
      <section className="mx-auto grid max-w-[1100px] gap-x-14 gap-y-20 px-6 py-16 md:grid-cols-2 lg:pb-28">
        {CATEGORIES.map((cat) => (
          <Link key={cat.name} href={cat.href} className="group block text-center">
            <div className="relative aspect-[6/5] overflow-hidden">
              <Image
                src={cat.image}
                alt={cat.alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <h2 className="mt-8 font-display text-3xl text-ink transition-colors group-hover:text-coral">
              {cat.name}
            </h2>
          </Link>
        ))}
      </section>

      <Testimonial
        quote="Its a perfect getaway for corporate as well as friends and family too. Finger licking food spatially buffet."
        author="Jacob Jones"
      />

      <PageEnd />
    </main>
  );
}
