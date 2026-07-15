import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";
import OurHotels from "@/components/OurHotels";

export const metadata: Metadata = {
  title: "Contact Us — VillaVista",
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
            The VillaVista Beach Resort
          </h2>
          <p className="mt-3 max-w-md text-sm text-muted">
            The VillaVista resort, 4 Carriellen Lane, Las Vegas, NV, 89110
            <br />
            United States
          </p>

          <h2 className="mt-12 font-display text-2xl text-ink">
            For Reservations please call:
          </h2>
          <div className="mt-4 space-y-4 text-sm">
            <div>
              <p className="text-muted">Telephone:</p>
              <a href="tel:8005438544" className="mt-0.5 block text-ink hover:text-coral">
                800 543 8544
              </a>
            </div>
            <div>
              <p className="text-muted">Telephone:</p>
              <a href="tel:4805439843" className="mt-0.5 block text-ink hover:text-coral">
                480 543 9843
              </a>
            </div>
            <div>
              <p className="text-muted">Fax:</p>
              <p className="mt-0.5 text-ink">800 543 6543</p>
            </div>
          </div>
        </div>

        <div className="relative aspect-[4/5] overflow-hidden md:aspect-[5/6]">
          <Image
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1200&auto=format&fit=crop"
            alt="Guest services team member smiling at the front desk"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </section>

      <Newsletter />
      <Footer />
      <OurHotels />
    </main>
  );
}
