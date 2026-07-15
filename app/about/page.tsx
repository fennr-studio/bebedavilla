import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import HistoryTimeline from "@/components/HistoryTimeline";
import Testimonial from "@/components/Testimonial";
import PageEnd from "@/components/PageEnd";

export const metadata: Metadata = {
  title: "About — VillaVista",
};

export default function AboutPage() {
  return (
    <main>
      <Header tone="dark" />

      {/* Intro */}
      <section className="mx-auto max-w-[1100px] px-6 pb-6 pt-16 lg:pt-24">
        <p className="font-display text-lg text-muted">About</p>
        <h1 className="mt-2 font-display text-5xl text-ink sm:text-6xl">
          About VillaVista
        </h1>
        <p className="mt-6 max-w-md text-muted">
          Lorem ipsum dolor sit amet consectetur adipiscing elited sollici
          tudin vulputate turpis nec dignissim purus malesuada inuis dapibus
          massa diam ut varius nulla ultrices quis.
        </p>
      </section>

      {/* Video */}
      <section className="mx-auto max-w-[1100px] px-6 py-16">
        <a href="#" className="group relative block aspect-[16/9] overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=1800&auto=format&fit=crop"
            alt="The resort pool lined with daybeds and umbrellas"
            fill
            sizes="(max-width: 1100px) 100vw, 1100px"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
          />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/85 text-ink transition-colors group-hover:bg-coral group-hover:text-white">
              <svg width="14" height="16" viewBox="0 0 10 12" fill="currentColor" aria-hidden="true">
                <path d="M0 0l10 6-10 6z" />
              </svg>
            </span>
          </span>
        </a>
      </section>

      {/* Preserved for history */}
      <section className="mx-auto grid max-w-[1100px] gap-10 px-6 py-16 md:grid-cols-2 lg:py-24">
        <h2 className="font-display text-4xl leading-tight text-ink sm:text-[42px]">
          Preserved for
          <br />
          history
        </h2>
        <p className="self-center text-muted">
          Aenean non odio eleifend, efficitur metus sit amet, rhoncus felis.
          Donec luctus pulvinar purus a tincidunt. Cras maximus gravida augue
          vel pellentesque. Proin tristique, ante et imperdiet cursus, felis
          magna sagittis erat, tincidunt bibendum risus lectus suscipit dui.
          Nam cursus accumsan augue, at commodo dui dapibus ut. Nulla facilisi.
        </p>
      </section>

      {/* What sets us apart */}
      <section className="mx-auto grid max-w-[1100px] items-center gap-14 px-6 pb-24 md:grid-cols-2 lg:pb-32">
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1499678329028-101435549a4e?q=80&w=1200&auto=format&fit=crop"
            alt="Guests strolling through the resort village"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div>
          <h2 className="font-display text-4xl text-ink sm:text-[42px]">
            What sets us apart
          </h2>
          <p className="mt-6 max-w-md text-muted">
            Donec porta dignissim lacus vitae tempor. Cras blandit, diam eget
            vestibulum dapibus, orci libero ornare diam, et porta felis augue
            non lectus.
          </p>
          <ul className="mt-6 max-w-md list-disc space-y-2 pl-5 text-sm text-muted">
            <li>Team building events</li>
            <li>Corporate and executive retreats</li>
            <li>Board &amp; Shareholder meetings</li>
            <li>Educational workshops</li>
            <li>Sales meetings</li>
            <li>Presentations</li>
          </ul>
          <a
            href="#"
            className="btn-outline mt-10 border-ink/50 text-ink hover:border-coral hover:bg-coral hover:text-white"
          >
            Make Reservation
          </a>
        </div>
      </section>

      {/* Naturally Grand */}
      <section className="mx-auto grid max-w-[1100px] items-center gap-14 px-6 pb-24 md:grid-cols-2 lg:pb-32">
        <div>
          <h2 className="font-display text-4xl text-ink sm:text-[42px]">
            Naturally Grand
          </h2>
          <p className="mt-6 max-w-md text-muted">
            Aenean non odio eleifend, efficitur metus sit amet, rhoncus felis.
            Donec luctus pulvinar purus a tincidunt. Cras maximus gravida augue
            vel pellentesque.
          </p>
          <p className="mt-4 max-w-md text-muted">
            Proin tristique, ante et imperdiet cursus, felis magna sagittis
            erat, tincidunt bibendum risus lectus suscipit dui. Nam cursus
            accumsan augue, at commodo dui dapibus ut. Nulla facilisi. Maecenas
            facilisis tristique massa, in lacinia libero tempus molestie.
          </p>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=1200&auto=format&fit=crop"
            alt="Aerial view of thatched villas and a pool among palms"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </section>

      <HistoryTimeline />

      <Testimonial
        quote="The relaxed and sophisticated ambiance allowed me to melt into this treatment of royalty."
        author="Bessie Cooper"
      />

      <PageEnd />
    </main>
  );
}
