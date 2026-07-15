const CITIES = ["Dallas", "San Antonio", "Austin", "Corpus Christi"];
const BRANDS = ["Melyssa", "Sunsea", "Wardiere", "Bayside"];

export default function OurHotels() {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-[1100px] px-6 py-20 text-center">
        <h2 className="font-display text-3xl text-ink">Our Hotels</h2>

        <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm text-muted">
          {CITIES.map((city, i) => (
            <li key={city} className="flex items-center gap-3">
              <a href="#" className="transition-colors hover:text-coral">
                {city}
              </a>
              {i < CITIES.length - 1 && <span aria-hidden="true">•</span>}
            </li>
          ))}
        </ul>

        <ul className="mt-12 flex flex-wrap items-center justify-center divide-x divide-ink/15">
          {BRANDS.map((brand) => (
            <li key={brand} className="px-8 py-2 sm:px-12">
              <span className="font-display text-lg italic text-sage">
                {brand}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
