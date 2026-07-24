import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import Testimonial from "@/components/Testimonial";
import PageEnd from "@/components/PageEnd";

export const metadata: Metadata = {
  title: "About — Mere Bebe Da Villa",
};

export default function AboutPage() {
  return (
    <main>
      <Header tone="dark" />

      {/* Intro */}
      <section className="mx-auto max-w-[1100px] px-6 pb-6 pt-16 lg:pt-24">
        <p className="font-display text-lg text-muted">About</p>
        <h1 className="mt-2 font-display text-5xl text-ink sm:text-6xl">
          About Mere Bebe Da Villa
        </h1>
        <p className="mt-6 max-w-xl text-muted">
          Mere Bebe Da Villa is a recently renovated, fully air-conditioned 3BHK
          luxury villa in Gopal Nagar, Jalandhar. Book the whole home to
          yourselves &mdash; three bedrooms, three bathrooms, a spacious living
          room and a full kitchen &mdash; and enjoy the comfort of a private
          house with the ease of a hotel.
        </p>
      </section>

      {/* Feature image */}
      <section className="mx-auto max-w-[1100px] px-6 py-16">
        {/* TODO: replace with a real photo or video tour of the villa */}
        <div className="relative block aspect-[16/9] overflow-hidden">
          <Image
            src="/img/photo-1493809842364-78817add7ffb.jpg"
            alt="The living room at Mere Bebe Da Villa"
            fill
            sizes="(max-width: 1100px) 100vw, 1100px"
            className="object-cover"
          />
        </div>
      </section>

      {/* A home away from home */}
      <section className="mx-auto grid max-w-[1100px] gap-10 px-6 py-16 md:grid-cols-2 lg:py-24">
        <h2 className="font-display text-4xl leading-tight text-ink sm:text-[42px]">
          A home away
          <br />
          from home
        </h2>
        <p className="self-center text-muted">
          Whether you&rsquo;re visiting family, in town for a wedding, or simply
          want more space than a hotel room can offer, the villa gives your
          group its own private base. Everyone gets a bedroom, the kitchen is
          yours to cook in, and the garden terrace is the perfect place to wind
          down at the end of the day.
        </p>
      </section>

      {/* What makes it special */}
      <section className="mx-auto grid max-w-[1100px] items-center gap-14 px-6 pb-24 md:grid-cols-2 lg:pb-32">
        <div className="relative aspect-[4/5] overflow-hidden">
          {/* TODO: replace with a real photo of the villa */}
          <Image
            src="/img/photo-1600585154340-be6161a56a0c.jpg"
            alt="The villa's private garden terrace"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div>
          <h2 className="font-display text-4xl text-ink sm:text-[42px]">
            What makes it special
          </h2>
          <p className="mt-6 max-w-md text-muted">
            Thoughtfully renovated and kept spotless, the villa comes with
            everything a family or group needs for a comfortable stay:
          </p>
          <ul className="mt-6 max-w-md list-disc space-y-2 pl-5 text-sm text-muted">
            <li>Air conditioning throughout &amp; free high-speed WiFi</li>
            <li>Fully equipped kitchen and a washing machine</li>
            <li>Private garden terrace and balcony</li>
            <li>Children&rsquo;s play area</li>
            <li>Free private parking on-site</li>
            <li>2.4 km from Jalandhar City railway station</li>
          </ul>
          <a
            href="/reservations"
            className="btn-outline mt-10 border-ink/50 text-ink hover:border-coral hover:bg-coral hover:text-white"
          >
            Book the villa
          </a>
        </div>
      </section>

      {/* Where you'll be */}
      <section className="mx-auto grid max-w-[1100px] items-center gap-14 px-6 pb-24 md:grid-cols-2 lg:pb-32">
        <div>
          <h2 className="font-display text-4xl text-ink sm:text-[42px]">
            Where you&rsquo;ll be
          </h2>
          <p className="mt-6 max-w-md text-muted">
            The villa sits in Gopal Nagar, a quiet, well-connected residential
            area of Jalandhar, right by Ravidas Mandir. You&rsquo;re close to
            markets, restaurants and the city centre, yet tucked away from the
            noise.
          </p>
          <p className="mt-4 max-w-md text-muted">
            It&rsquo;s just 2.4 km from Jalandhar City railway station and about
            20 km from Adampur Airport, with paid airport pickup available on
            request &mdash; so arriving and getting around is simple.
          </p>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden">
          {/* TODO: replace with a real photo of the villa or neighbourhood */}
          <Image
            src="/img/photo-1571896349842-33c89424de2d.jpg"
            alt="The villa in its quiet Gopal Nagar neighbourhood"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </section>

      <Testimonial
        quote="It felt just like home &mdash; clean, spacious and in a great location. The whole family had room to relax."
        author="Verified guest"
      />

      <PageEnd />
    </main>
  );
}
