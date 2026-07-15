import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import SplitHero from "@/components/SplitHero";
import Testimonial from "@/components/Testimonial";
import FullCarousel from "@/components/FullCarousel";
import PageEnd from "@/components/PageEnd";

export const metadata: Metadata = {
  title: "Meetings & Events — VillaVista",
};

const EVENT_SLIDES = [
  {
    image:
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1800&auto=format&fit=crop",
    alt: "Guests gathered around the pool at golden hour",
    caption: "Pool view",
  },
  {
    image:
      "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=1800&auto=format&fit=crop",
    alt: "Courtyard with string lights at dusk",
    caption: "String-light courtyard",
  },
  {
    image:
      "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?q=80&w=1800&auto=format&fit=crop",
    alt: "Waterside terrace restaurant at dusk",
    caption: "Terrace at dusk",
  },
  {
    image:
      "https://images.unsplash.com/photo-1431540015161-0bf868a2d407?q=80&w=1800&auto=format&fit=crop",
    alt: "Executive boardroom with glass walls",
    caption: "Boardroom",
  },
  {
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
    alt: "Beachside event space",
    caption: "Beachside reception",
  },
  {
    image:
      "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1800&auto=format&fit=crop",
    alt: "Garden gathering with drinks",
    caption: "Garden gathering",
  },
];

export default function MeetingsPage() {
  return (
    <main>
      <Header tone="dark" />

      <SplitHero
        eyebrow="Meetings & Events"
        title="The premium meeting destination in Las Vegas"
        image="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1600&auto=format&fit=crop"
        imageAlt="Colleagues collaborating in a bright meeting room"
        cta={{ label: "Request Proposal", href: "#" }}
      >
        <p>
          Duis laoreet elit nisl, eget mattis est vulputate quis. Integer
          lobortis neque et suscipit ultrices. Quisque blandit leo sed lectus
          tristique euismod. Nulla et ligula vel felis tincidunt rutrum. Nulla
          sit amet metus blandit, convallis magna vitae, gravida lectus.
        </p>
      </SplitHero>

      {/* Explore venues */}
      <section className="mx-auto grid max-w-[1100px] gap-10 px-6 py-24 md:grid-cols-2 lg:py-32">
        <h2 className="font-display text-4xl leading-tight text-ink sm:text-[42px]">
          Explore Our
          <br />
          Laguna Beach
          <br />
          Event Venues
        </h2>
        <p className="self-center text-muted">
          Duis eget hendrerit nisl. Cras aliquam ante eu mollis auctor. Cras
          congue congue sapien, sit amet placerat neque commodo sed. Praesent
          mattis placerat nulla, sit amet ultrices tortor tristique ut. Donec
          non mollis felis. Pellentesque pretium eros libero, ut porta nibh
          ullamcorper eget. Aenean et aliquam orci. Nam placerat posuere
          molestie.
        </p>
      </section>

      {/* The Essentials */}
      <section className="mx-auto grid max-w-[1100px] items-center gap-14 px-6 pb-24 md:grid-cols-2 lg:pb-32">
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1200&auto=format&fit=crop"
            alt="Light-filled venue with staircase and plants"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div>
          <h2 className="font-display text-4xl text-ink sm:text-[42px]">
            The Essentials
          </h2>
          <ul className="mt-6 max-w-md list-disc space-y-3 pl-5 text-sm text-muted">
            <li>
              Duis laoreet elit nisl, eget mattis est vulputate quis. Integer
              lobortis neque et suscipit ultrices. Quisque blandit leo sed
              lectus tristique euismod.
            </li>
            <li>Nulla et ligula vel felis tincidunt rutrum.</li>
            <li>
              Nulla sit amet metus blandit, convallis magna vitae, gravida
              lectus.
            </li>
            <li>
              Maecenas auctor nibh lacus, ut sollicitudin urna lacinia et. Morbi
              ac condimentum felis.
            </li>
            <li>Aenean ac neque vehicula ullamcorper dolor</li>
            <li>Duis at tristique lectus onec nisl felis</li>
          </ul>
          <a
            href="#"
            className="btn-outline mt-10 border-ink/50 text-ink hover:border-coral hover:bg-coral hover:text-white"
          >
            View Floor Plans
          </a>
        </div>
      </section>

      {/* Corporate Functions */}
      <section className="mx-auto grid max-w-[1100px] items-center gap-14 px-6 pb-24 md:grid-cols-2 lg:pb-32">
        <div>
          <h2 className="font-display text-4xl leading-tight text-ink sm:text-[42px]">
            Corporate Functions &amp; Meetings
          </h2>
          <p className="mt-6 max-w-md text-muted">
            Cras congue congue sapien, sit amet placerat neque commodo sed.
            Praesent mattis placerat nulla, sit amet ultrices tortor tristique
            ut.
          </p>
          <ul className="mt-6 max-w-md list-disc space-y-2 pl-5 text-sm text-muted">
            <li>Team building events</li>
            <li>Corporate and executive retreats</li>
            <li>Board &amp; Shareholder meetings</li>
            <li>Educational workshops</li>
            <li>Sales meetings</li>
            <li>Presentations</li>
            <li>Networking events</li>
            <li>Business lunches &amp; dinners</li>
          </ul>
          <a
            href="#"
            className="btn-outline mt-10 border-ink/50 text-ink hover:border-coral hover:bg-coral hover:text-white"
          >
            Request a Proposal
          </a>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop"
            alt="Modern lounge meeting space with skyline view"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* Events & Celebrations */}
      <section className="mx-auto grid max-w-[1100px] items-center gap-14 px-6 pb-24 md:grid-cols-2 lg:pb-32">
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1200&auto=format&fit=crop"
            alt="Friends gathered around an outdoor table with wine"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div>
          <h2 className="font-display text-4xl leading-tight text-ink sm:text-[42px]">
            Events, Celebrations &amp; Gatherings
          </h2>
          <p className="mt-6 max-w-md text-muted">
            Duis laoreet elit nisl, eget mattis est vulputate quis. Integer
            lobortis neque et suscipit ultrices. Quisque blandit leo sed lectus
            tristique euismod.
          </p>
          <ul className="mt-6 max-w-md list-disc space-y-2 pl-5 text-sm text-muted">
            <li>Milestone birthdays</li>
            <li>Intimate weddings</li>
            <li>Anniversary celebrations</li>
            <li>Family reunions</li>
            <li>Private dinners</li>
          </ul>
          <a
            href="#"
            className="btn-outline mt-10 border-ink/50 text-ink hover:border-coral hover:bg-coral hover:text-white"
          >
            Request a Proposal
          </a>
        </div>
      </section>

      <FullCarousel slides={EVENT_SLIDES} />

      {/* Let's make it happen */}
      <section className="mx-auto grid max-w-[1100px] gap-10 px-6 py-24 md:grid-cols-2 lg:py-32">
        <h2 className="font-display text-4xl leading-tight text-ink sm:text-[42px]">
          Let&apos;s make it
          <br />
          happen
        </h2>
        <div className="self-center">
          <p className="text-muted">
            Duis eget hendrerit nisl. Cras aliquam ante eu mollis auctor. Cras
            congue congue sapien, sit amet placerat neque commodo sed.
          </p>
          <a href="#" className="link-underline mt-6 inline-block">
            Make an Inquiry
          </a>
        </div>
      </section>

      {/* 1% for the Planet */}
      <section className="mx-auto grid max-w-[1100px] items-center gap-14 px-6 pb-24 md:grid-cols-2 lg:pb-32">
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1200&auto=format&fit=crop"
            alt="River winding through a mountain canyon"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div>
          <h2 className="font-display text-4xl text-ink sm:text-[42px]">
            1% for the Planet
          </h2>
          <p className="mt-6 max-w-md text-muted">
            Duis laoreet elit nisl, eget mattis est vulputate quis. Integer
            lobortis neque et suscipit ultrices. Quisque blandit leo sed lectus
            tristique euismod. Nulla et ligula vel felis tincidunt rutrum.
          </p>
          <p className="mt-4 max-w-md text-muted">
            Nulla sit amet metus blandit, convallis magna vitae, gravida
            lectus. Nulla facilisi. Maecenas auctor nibh lacus, ut sollicitudin
            urna lacinia et. Morbi ac condimentum felis. Aenean ac neque
            vehicula, ullamcorper dolor in, scelerisque arcu.
          </p>
          <a
            href="#"
            className="btn-outline mt-10 border-ink/50 text-ink hover:border-coral hover:bg-coral hover:text-white"
          >
            Learn More
          </a>
        </div>
      </section>

      <Testimonial
        quote="Its a perfect getaway for corporate as well as friends and family too. Finger licking food spatially buffet."
        author="Jacob Jones"
      />

      <PageEnd />
    </main>
  );
}
