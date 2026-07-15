import Image from "next/image";

export default function Spa() {
  return (
    <section className="bg-cream">
      <div className="mx-auto grid max-w-[1100px] items-center gap-14 px-6 py-24 md:grid-cols-2 lg:py-32">
        <div className="relative aspect-[4/5] w-full overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=1200&auto=format&fit=crop"
            alt="Guest receiving a head massage at the VillaVista spa"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div>
          <p className="font-display text-lg text-muted">Spa and wellness</p>
          <h2 className="mt-2 max-w-sm font-display text-4xl leading-snug text-ink sm:text-[42px]">
            A world of spa &amp; wellness
          </h2>
          <p className="mt-6 max-w-md leading-relaxed text-muted">
            Surrender to slow mornings and restorative rituals. Our therapists
            blend time-honored techniques with modern wellness — soothing
            massages, mineral pools and quiet garden pavilions — so you leave
            lighter than you arrived.
          </p>
          <div className="mt-10">
            <a
              href="/spa"
              className="btn-outline border-ink/50 text-ink hover:border-coral hover:bg-coral hover:text-white"
            >
              Discover spa
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
