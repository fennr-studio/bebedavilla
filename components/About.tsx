export default function About() {
  return (
    <section className="bg-cream">
      <div className="mx-auto grid max-w-[1100px] gap-10 px-6 py-24 md:grid-cols-2 md:gap-20 lg:py-32">
        <h2 className="font-display text-4xl leading-snug text-ink sm:text-[42px]">
          Inspired by the vast beauty of north Texas
        </h2>

        <div>
          <p className="leading-relaxed text-muted">
            A stay at a hotel can be a truly unforgettable experience. From the
            moment you enter the lobby, you can discover an array of activities
            and services designed to make your stay as comfortable and
            enjoyable as possible. Whether you&apos;re looking for a relaxing
            getaway or an adventure-packed vacation, there&apos;s something for
            everyone at hotels around us.
          </p>
          <a href="/about" className="link-underline mt-8 inline-block">
            Our story
          </a>
        </div>
      </div>
    </section>
  );
}
