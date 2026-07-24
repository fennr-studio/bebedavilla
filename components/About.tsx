export default function About() {
  return (
    <section className="bg-cream">
      <div className="mx-auto grid max-w-[1100px] gap-10 px-6 py-24 md:grid-cols-2 md:gap-20 lg:py-32">
        <h2 className="font-display text-4xl leading-snug text-ink sm:text-[42px]">
          Your own home away from home in Jalandhar
        </h2>

        <div>
          <p className="leading-relaxed text-muted">
            Mere Bebe Da Villa is a recently renovated, fully air-conditioned
            3BHK villa in Gopal Nagar — a quiet residential pocket of Jalandhar,
            just 2.4 km from the railway station. Book the whole house to
            yourselves: three private bedrooms, three bathrooms, a spacious
            living room, a full kitchen and a garden terrace, with free WiFi and
            private parking. Ideal for families, friends and long stays who want
            the comfort of a home with the ease of a hotel.
          </p>
          <a href="/about" className="link-underline mt-8 inline-block">
            Our story
          </a>
        </div>
      </div>
    </section>
  );
}
