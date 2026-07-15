import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import Testimonial from "@/components/Testimonial";
import PageEnd from "@/components/PageEnd";

export const metadata: Metadata = {
  title: "Packages — VillaVista",
};

const PACKAGES = [
  {
    name: "Food & Beverage Credit Package",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop",
    alt: "Plated dishes with fresh herbs and chilies",
    text: "Lorem ipsum dolor sit amet consectetur adipiscing elitenean tristique tempor non finibus magna rutrum eget.",
  },
  {
    name: "Spa Credit Package",
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1200&auto=format&fit=crop",
    alt: "Guest in a robe enjoying tea at the spa",
    text: "Cras suscipit velit risus et tristique metus sodales nontiam luctus vel ante non faucibus.",
  },
  {
    name: "Girls Getaway",
    image:
      "https://images.unsplash.com/photo-1523301343968-6a6ebf63c672?q=80&w=1200&auto=format&fit=crop",
    alt: "Friends toasting drinks by the pool",
    text: "Fusce porta nec magna sit amet ultrices enean in neque sed libero condimentum iaculis.",
  },
  {
    name: "Stay Longer, Save More",
    image:
      "https://images.unsplash.com/photo-1516997121675-4c2d1684aa3e?q=80&w=1200&auto=format&fit=crop",
    alt: "Couple relaxing with wine in a lounge",
    text: "Nulla tellus dolor convallis vitae nunc non efficitur venenatis metus duis at tristique lectus.",
  },
];

export default function PackagesPage() {
  return (
    <main>
      <Header tone="dark" />

      {/* Intro */}
      <section className="mx-auto max-w-[1100px] px-6 pb-6 pt-16 lg:pt-24">
        <p className="font-display text-lg text-muted">Packages</p>
        <h1 className="mt-2 font-display text-5xl text-ink sm:text-6xl">
          Treat yourself
        </h1>
        <p className="mt-6 max-w-md text-muted">
          Suspendisse potenti uisque sagittis auctor lacus bibendum pulvinar
          nibh faucibus ac ivamus facilisis gravida sem eu euismod neque
          venenatis in convallis magna vitae.
        </p>
      </section>

      {/* Package cards */}
      <section className="mx-auto grid max-w-[1100px] gap-x-14 gap-y-20 px-6 py-16 md:grid-cols-2 lg:pb-28">
        {PACKAGES.map((pkg) => (
          <article key={pkg.name} className="text-center">
            <div className="group relative aspect-[6/5] overflow-hidden">
              <Image
                src={pkg.image}
                alt={pkg.alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <h2 className="mt-8 font-display text-3xl text-ink">{pkg.name}</h2>
            <p className="mx-auto mt-4 max-w-md text-sm text-muted">{pkg.text}</p>
            <a href="/reservations" className="link-underline mt-6 inline-block">
              Book Now
            </a>
          </article>
        ))}
      </section>

      <Testimonial
        quote="The relaxed and sophisticated ambiance allowed me to melt into this treatment of royalty."
        author="Savannah Nguyen"
      />

      <PageEnd />
    </main>
  );
}
