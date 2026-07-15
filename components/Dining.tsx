import Image from "next/image";

export default function Dining() {
  return (
    <section className="grid lg:grid-cols-2">
      {/* Left — sage panel */}
      <div className="flex flex-col justify-center bg-sage px-6 py-20 lg:px-12 xl:pl-28">
        <p className="font-display text-lg text-cream/70">Dining</p>
        <h2 className="mt-2 max-w-md font-display text-4xl leading-snug text-cream sm:text-[42px]">
          Unique dining venues to satisfy every palate
        </h2>
        <p className="mt-6 max-w-md leading-relaxed text-cream/80">
          Dining is about more than just the food. It&apos;s an experience, a
          chance to socialize and enjoy the ambiance of a restaurant. From
          casual lunch spots to five-star restaurants, from local eateries to
          international cuisine — there&apos;s something for everyone when it
          comes to dining out.
        </p>
        <div className="mt-10">
          <a
            href="/dining"
            className="btn-outline border-cream/70 text-cream hover:border-coral hover:bg-coral hover:text-white"
          >
            Dine with us
          </a>
        </div>
      </div>

      {/* Right — image */}
      <div className="relative min-h-[360px]">
        <Image
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1600&auto=format&fit=crop"
          alt="Guest enjoying dinner at a VillaVista restaurant"
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}
