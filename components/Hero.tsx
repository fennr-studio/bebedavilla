import Image from "next/image";

export default function Hero({ header }: { header: React.ReactNode }) {
  return (
    <section className="relative">
      {header}

      <div className="grid min-h-[640px] lg:min-h-[86vh] lg:grid-cols-2">
        {/* Left — sage panel */}
        <div className="flex flex-col justify-center bg-sage px-6 pb-16 pt-32 lg:px-12 xl:pl-28">
          <h1 className="max-w-xl font-display text-5xl leading-[1.1] text-cream sm:text-6xl xl:text-7xl">
            Enjoy a luxury experience and best moment
          </h1>

          <div className="mt-12">
            <a
              href="/reservations"
              className="btn-outline border-cream/70 text-cream hover:border-coral hover:bg-coral hover:text-white"
            >
              Book now
            </a>
          </div>

          <button className="group mt-12 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-widest2 text-cream">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-cream/70 transition-colors group-hover:border-coral group-hover:bg-coral">
              <svg width="10" height="10" viewBox="0 0 10 12" fill="currentColor" aria-hidden="true">
                <path d="M0 0l10 6-10 6z" />
              </svg>
            </span>
            Watch video
          </button>
        </div>

        {/* Right — image */}
        <div className="relative min-h-[320px]">
          <Image
            src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1600&auto=format&fit=crop"
            alt="VillaVista resort walkway lit at dusk"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
