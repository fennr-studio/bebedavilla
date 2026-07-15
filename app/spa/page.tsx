import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import SplitHero from "@/components/SplitHero";
import Testimonial from "@/components/Testimonial";
import Accordion from "@/components/Accordion";
import PageEnd from "@/components/PageEnd";

export const metadata: Metadata = {
  title: "Spa & Wellness — VillaVista",
};

const MASSAGES = [
  {
    title: "La Vidorra Custom Massage",
    lead: "50 minutes $145 | 80 minutes $205 | 110 minutes $280",
    body: "Duis laoreet elit nisl, eget mattis est vulputate quis. Integer lobortis neque et suscipit ultrices.",
  },
  {
    title: "Havana Herbal Salt Stone Massage",
    lead: "50 minutes $155 | 80 minutes $215 | 110 minutes $290",
    body: "Duis laoreet elit nisl, eget mattis est vulputate quis. Integer lobortis neque et suscipit ultrices.",
  },
  {
    title: "La Vidorra Body Glow",
    lead: "50 minutes $150 | 80 minutes $210",
    body: "Quisque blandit leo sed lectus tristique euismod. Nulla et ligula vel felis tincidunt rutrum.",
  },
  {
    title: "Enhancements",
    lead: "From $35",
    body: "Nulla sit amet metus blandit, convallis magna vitae, gravida lectus.",
  },
];

const FACIALS = [
  {
    title: "La Vidorra Facial",
    lead: "50 minutes $160 | 80 minutes $220",
    body: "Maecenas auctor nibh lacus, ut sollicitudin urna lacinia et.",
  },
  {
    title: "Skin Care Enhancements",
    lead: "From $45",
    body: "Morbi ac condimentum felis. Aenean ac neque vehicula ullamcorper dolor.",
  },
  {
    title: "Beauty Boosts",
    lead: "From $55",
    body: "Duis at tristique lectus. Donec nisl felis, varius sodales justo ut.",
  },
];

const SPECIALS = [
  {
    title: "Therapeutic Wellness Oil Enhancement",
    lead: "Add to any massage — $30",
    body: "Integer lobortis neque et suscipit ultrices. Quisque blandit leo sed lectus tristique euismod.",
  },
  {
    title: "New Year, New You",
    lead: "80 minutes $199 (through February)",
    body: "Nulla et ligula vel felis tincidunt rutrum. Nulla sit amet metus blandit.",
  },
];

export default function SpaPage() {
  return (
    <main>
      <Header tone="dark" />

      <SplitHero
        eyebrow="Spa & Wellness"
        title="VillaVista Grand Spa"
        image="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=1600&auto=format&fit=crop"
        imageAlt="Two guests relaxing with cucumber eye treatments"
        cta={{ label: "Book Now", href: "/reservations" }}
      >
        <p>
          Ut vehicula justo quis est convallis venenatis. Praesent sit amet
          fringilla tortor, eget vestibulum velit. Etiam eget dapibus lacus.
          Mauris placerat ligula quis quam tincidunt iaculis. Praesent vel velit
          neque. Fusce nisi diam, rhoncus eget auctor non, ultricies eget elit.
        </p>
        <p>
          Questions? –{" "}
          <a
            href="tel:4805435234"
            className="underline underline-offset-4 hover:text-coral"
          >
            Call us at 480 543 5234
          </a>
        </p>
      </SplitHero>

      {/* Hours of operation */}
      <section className="mx-auto grid max-w-[1100px] gap-10 px-6 py-24 md:grid-cols-2 lg:py-32">
        <h2 className="font-display text-4xl leading-tight text-ink sm:text-[42px]">
          Hours of
          <br />
          operation
        </h2>
        <div className="space-y-2 self-center text-sm text-muted">
          <p>
            <span className="font-semibold text-ink">Monday – Friday:</span>{" "}
            10:00am – 5:00pm
          </p>
          <p>
            <span className="font-semibold text-ink">Friday – Sunday:</span>{" "}
            9:00am – 6:00pm
          </p>
        </div>
      </section>

      {/* Our services */}
      <section className="mx-auto grid max-w-[1100px] items-start gap-14 px-6 pb-24 md:grid-cols-2 lg:pb-32">
        <div className="relative aspect-[4/5] overflow-hidden md:sticky md:top-10">
          <Image
            src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=1200&auto=format&fit=crop"
            alt="Hands resting in a flower petal milk bath"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div>
          <h2 className="font-display text-4xl text-ink sm:text-[42px]">
            Our services
          </h2>
          <p className="mt-5 max-w-md text-muted">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
            tristique tempor urna.
          </p>

          <h3 className="mb-4 mt-10 font-display text-2xl text-ink">
            Massage &amp; Body Treatments
          </h3>
          <Accordion items={MASSAGES} defaultOpen={1} />

          <h3 className="mb-4 mt-10 font-display text-2xl text-ink">Facials</h3>
          <Accordion items={FACIALS} />

          <a
            href="/reservations"
            className="btn-outline mt-10 border-ink/50 text-ink hover:border-coral hover:bg-coral hover:text-white"
          >
            Book Now
          </a>
        </div>
      </section>

      {/* Group spa day */}
      <section className="mx-auto grid max-w-[1100px] items-center gap-14 px-6 pb-24 md:grid-cols-2 lg:pb-32">
        <div>
          <h2 className="font-display text-4xl text-ink sm:text-[42px]">
            Group spa day
          </h2>
          <p className="mt-6 max-w-md text-muted">
            Duis laoreet elit nisl, eget mattis est vulputate quis. Integer
            lobortis neque et suscipit ultrices. Quisque blandit leo sed lectus
            tristique euismod.
          </p>
          <p className="mt-4 max-w-md text-muted">
            Nulla et ligula vel felis tincidunt rutrum. Nulla sit amet metus
            blandit, convallis magna vitae, gravida lectus. Nulla facilisi.
            Maecenas auctor nibh lacus, ut sollicitudin urna lacinia et.
          </p>
          <a
            href="#"
            className="btn-outline mt-10 border-ink/50 text-ink hover:border-coral hover:bg-coral hover:text-white"
          >
            Inquiry Now
          </a>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1583417319070-4a69db38a482?q=80&w=1200&auto=format&fit=crop"
            alt="Friends in robes enjoying a group spa day"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* Spa specials */}
      <section className="mx-auto grid max-w-[1100px] items-center gap-14 px-6 pb-24 md:grid-cols-2 lg:pb-32">
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?q=80&w=1200&auto=format&fit=crop"
            alt="Spa oils and botanicals arranged on a plate"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div>
          <h2 className="font-display text-4xl text-ink sm:text-[42px]">
            Spa specials
          </h2>
          <p className="mt-5 max-w-md text-muted">
            See below for suspendisse potenti spa specials!
          </p>
          <div className="mt-8">
            <Accordion items={SPECIALS} />
          </div>
          <a
            href="/reservations"
            className="btn-outline mt-10 border-ink/50 text-ink hover:border-coral hover:bg-coral hover:text-white"
          >
            Book Now
          </a>
        </div>
      </section>

      <Testimonial
        quote="The Services provided are really great, we received a genuine advice and at very reasonable cost."
        author="Floyd Miles"
      />

      <PageEnd />
    </main>
  );
}
