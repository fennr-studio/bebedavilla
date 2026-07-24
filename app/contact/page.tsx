import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Contact Us — Mere Bebe Da Villa",
};

export default function ContactPage() {
  return (
    <main>
      <Header tone="dark" />

      <section className="mx-auto grid max-w-[1100px] items-center gap-14 px-6 py-20 md:grid-cols-2 lg:py-28">
        <div>
          <p className="font-display text-lg text-muted">Contact Us</p>
          <h1 className="mt-2 font-display text-5xl text-ink sm:text-6xl">
            Get in touch
          </h1>
          <p className="mt-6 max-w-md text-muted">
            We&rsquo;re always happy to help, but first you may find what you
            need here in the{" "}
            <a href="#" className="underline underline-offset-4 text-ink hover:text-coral">
              FAQs
            </a>
          </p>

          <h2 className="mt-12 font-display text-2xl text-ink">
            Mere Bebe Da Villa
          </h2>
          <p className="mt-3 max-w-md text-sm text-muted">
            N-556, Gopal Nagar (near Ravidas Mandir), Jalandhar, Punjab 144001
            <br />
            India
            <br />
            2.4 km from Jalandhar City Railway Station · 20 km from Adampur
            Airport (paid pickup available on request)
          </p>

          <h2 className="mt-12 font-display text-2xl text-ink">
            For bookings please call:
          </h2>
          <div className="mt-4 space-y-4 text-sm">
            <div>
              {/* TODO: replace with the villa's real booking phone number */}
              <p className="text-muted">Phone / WhatsApp:</p>
              <a href="tel:+91XXXXXXXXXX" className="mt-0.5 block text-ink hover:text-coral">
                +91 XXXXX XXXXX
              </a>
            </div>
            <div>
              <p className="text-muted">Check-in / Check-out:</p>
              <p className="mt-0.5 text-ink">From 1:00 PM · until 11:00 AM</p>
            </div>
          </div>
        </div>

        <div className="relative aspect-[4/5] overflow-hidden md:aspect-[5/6]">
          {/* TODO: replace with a real photo of the villa exterior/entrance */}
          <Image
            src="/img/photo-1573496359142-b8d87734a5a2.jpg"
            alt="The entrance to Mere Bebe Da Villa"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </section>

      <Newsletter />
      <Footer />
    </main>
  );
}
