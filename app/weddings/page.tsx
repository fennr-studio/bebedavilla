import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import SplitHero from "@/components/SplitHero";
import Testimonial from "@/components/Testimonial";
import Accordion from "@/components/Accordion";
import FullCarousel from "@/components/FullCarousel";
import PageEnd from "@/components/PageEnd";

export const metadata: Metadata = {
  title: "Weddings — VillaVista",
};

const PACKAGES = [
  {
    title: "Princess Ceremony",
    price: "$4,500",
    body: "Ceremony and reception for up to 200 guests with florals, a dedicated planning team, and a champagne toast.",
  },
  {
    title: "Radiant Ceremony",
    price: "$3,500",
    body: "Ceremony for up to 120 guests with venue styling and an on-site coordinator.",
  },
  {
    title: "Sunday Ceremony",
    price: "$2,500",
    body: "Intimate Sunday celebrations for up to 80 guests.",
  },
  {
    title: "Elopement Package",
    price: "$1,750",
    body: "Just the two of you, an officiant, a photographer, and the sunset.",
  },
  {
    title: "La Vidorra Spa Package",
    price: "$1,500",
    body: "A pre-wedding spa day for a wedding party of up to 8 guests.",
  },
];

const VENUE_SLIDES = [
  {
    image:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=1800&auto=format&fit=crop",
    alt: "Elegant ballroom set for a wedding ceremony",
    caption: "Orangedale Ballroom",
  },
  {
    image:
      "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=1800&auto=format&fit=crop",
    alt: "Outdoor garden wedding arch",
    caption: "Garden Terrace",
  },
  {
    image:
      "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=1800&auto=format&fit=crop",
    alt: "Oceanfront lawn ceremony setup",
    caption: "Oceanfront Lawn",
  },
  {
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1800&auto=format&fit=crop",
    alt: "Reception tables with candles and florals",
    caption: "The Chapel",
  },
  {
    image:
      "https://images.unsplash.com/photo-1478146896981-b80fe463b330?q=80&w=1800&auto=format&fit=crop",
    alt: "Wedding arch at sunset",
    caption: "Sunset Pavilion",
  },
  {
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=1800&auto=format&fit=crop",
    alt: "Grand hall with floral centerpieces",
    caption: "Grand Reception Hall",
  },
];

export default function WeddingsPage() {
  return (
    <main>
      <Header tone="dark" />

      <SplitHero
        eyebrow="Unforgettable Occasions"
        title="Luxury resort weddings in Las Vegas"
        image="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1600&auto=format&fit=crop"
        imageAlt="Couple walking across a wooden bridge in lush gardens"
        cta={{ label: "Make an Inquiry", href: "#" }}
      >
        <p>
          Aenean tristique tempor urna, non finibus magna rutrum eget. Cras
          suscipit velit risus, et tristique metus sodales non. Etiam luctus vel
          ante non faucibus. Fusce porta nec magna sit amet ultrices. Aenean in
          neque sed libero condimentum iaculis.
        </p>
        <p>
          View our{" "}
          <a href="#" className="underline underline-offset-4 hover:text-coral">
            wedding brochure
          </a>{" "}
          and{" "}
          <a href="#" className="underline underline-offset-4 hover:text-coral">
            catering menu
          </a>
        </p>
      </SplitHero>

      {/* A History of Romance */}
      <section className="mx-auto grid max-w-[1100px] gap-10 px-6 py-24 md:grid-cols-2 lg:py-32">
        <h2 className="font-display text-4xl leading-tight text-ink sm:text-[42px]">
          A History of
          <br />
          Romance
        </h2>
        <p className="self-center text-muted">
          Originally designed in 1905 by an artist for his wife, Suspendisse
          potenti. Quisque sagittis auctor lacus, bibendum pulvinar nibh
          faucibus ac. Vivamus facilisis gravida sem, eu euismod neque venenatis
          in. Maecenas in posuere tortor. Cras congue, lacus id pellentesque
          vestibulum, dolor nisi consequat.
        </p>
      </section>

      {/* Wedding Venues */}
      <section className="mx-auto grid max-w-[1100px] items-center gap-14 px-6 pb-24 md:grid-cols-2 lg:pb-32">
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=1200&auto=format&fit=crop"
            alt="Domed garden gazebo dressed for a ceremony"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div>
          <h2 className="font-display text-4xl text-ink sm:text-[42px]">
            Wedding Venues
          </h2>
          <p className="mt-6 max-w-md text-muted">
            Duis laoreet elit nisl, eget mattis est vulputate quis. Integer
            lobortis neque et suscipit ultrices.
          </p>
          <ul className="mt-6 max-w-md list-disc space-y-3 pl-5 text-sm text-muted">
            <li>
              Ut vehicula justo quis est convallis venenatis. Praesent sit amet
              fringilla tortor, eget vestibulum velit. Etiam eget dapibus lacus.
            </li>
            <li>
              Mauris placerat ligula quis quam tincidunt iaculis. Praesent vel
              velit neque.
            </li>
            <li>
              Fusce nisi diam, rhoncus eget auctor non, ultricies eget elit. Sed
              nec mi magna.
            </li>
            <li>
              Duis at tristique lectus. Donec nisl felis, varius sodales justo
              ut, pretium malesuada sem
            </li>
          </ul>
        </div>
      </section>

      {/* Packages & Pricing */}
      <section className="mx-auto grid max-w-[1100px] items-center gap-14 px-6 pb-24 md:grid-cols-2 lg:pb-32">
        <div>
          <h2 className="font-display text-4xl text-ink sm:text-[42px]">
            Packages &amp; Pricing
          </h2>
          <p className="mt-6 max-w-md text-muted">
            Our boutique hotel can hold receptions for up to 600 guests and
            provides a variety of venues:
          </p>
          <div className="mt-8">
            <Accordion items={PACKAGES} />
          </div>
          <a
            href="#"
            className="btn-outline mt-10 border-ink/50 text-ink hover:border-coral hover:bg-coral hover:text-white"
          >
            Make an Inquiry
          </a>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1594552072238-b8a33785b261?q=80&w=1200&auto=format&fit=crop"
            alt="Bride and groom lying on a veil spread across the grass"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </section>

      <FullCarousel slides={VENUE_SLIDES} />

      {/* Catering */}
      <section className="mx-auto grid max-w-[1100px] items-center gap-14 px-6 py-24 md:grid-cols-2 lg:py-32">
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=1200&auto=format&fit=crop"
            alt="Chef plating catering dishes"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div>
          <h2 className="font-display text-4xl text-ink sm:text-[42px]">
            Catering
          </h2>
          <p className="mt-6 max-w-md text-muted">
            Nulla sodales erat eu orci sagittis, in mollis mi lobortis.
            Curabitur tempus convallis tempor. Maecenas tincidunt hendrerit nisi
            id volutpat. Donec velit ligula, ullamcorper a tempor vel, bibendum
            eget sapien. Class aptent taciti sociosqu ad litora torquent per
            conubia nostra, per inceptos himenaeos. Donec pulvinar volutpat ante
            ac condimentum.
          </p>
          <a
            href="#"
            className="btn-outline mt-10 border-ink/50 text-ink hover:border-coral hover:bg-coral hover:text-white"
          >
            Make an Inquiry
          </a>
        </div>
      </section>

      {/* We make it easy for you */}
      <section className="mx-auto grid max-w-[1100px] gap-10 px-6 pb-24 md:grid-cols-2 lg:pb-32">
        <h2 className="font-display text-4xl leading-tight text-ink sm:text-[42px]">
          We make it
          <br />
          easy for you
        </h2>
        <p className="self-center text-muted">
          Nulla tellus dolor, convallis vitae nunc non, efficitur venenatis
          metus. Duis at tristique lectus. Donec nisl felis, varius sodales
          justo ut, pretium malesuada sem. Lorem ipsum dolor sit amet,
          consectetur adipiscing elit. Fusce faucibus tortor vitae leo pretium
          porttitor. Donec malesuada velit ac interdum faucibus.
        </p>
      </section>

      {/* Wedding Weekend / Group Rates */}
      <section className="mx-auto grid max-w-[1100px] gap-x-14 gap-y-20 px-6 pb-24 md:grid-cols-2 lg:pb-32">
        <article className="text-center">
          <div className="group relative aspect-[6/5] overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1200&auto=format&fit=crop"
              alt="Newlyweds walking hand in hand at a beachside ceremony"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <h3 className="mt-8 font-display text-3xl text-ink">Wedding Weekend</h3>
          <p className="mx-auto mt-4 max-w-md text-sm text-muted">
            Cras congue, lacus id pellentesque vestibulum dolor nisi consequat
            lectus seddiam a minteger quis dignissim lacus.
          </p>
          <a href="#" className="link-underline mt-6 inline-block">
            View More
          </a>
        </article>
        <article className="text-center">
          <div className="group relative aspect-[6/5] overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1530023367847-a683933f4172?q=80&w=1200&auto=format&fit=crop"
              alt="Wedding party releasing red heart balloons"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <h3 className="mt-8 font-display text-3xl text-ink">
            Group Rates for Weddings
          </h3>
          <p className="mx-auto mt-4 max-w-md text-sm text-muted">
            Praesent vel velit neque usce nisi diam rhoncus eget auctor non
            ultricies eget elited nec mi magna.
          </p>
          <a href="#" className="link-underline mt-6 inline-block">
            Learn More
          </a>
        </article>
      </section>

      <Testimonial
        quote="Thank you for first meeting me without any agenda and telling me exactly how to deal and what to expect when hiring a planner for the wedding."
        author="Darrell Steward"
      />

      <PageEnd />
    </main>
  );
}
