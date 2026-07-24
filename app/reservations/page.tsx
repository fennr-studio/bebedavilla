import type { Metadata } from "next";
import Header from "@/components/Header";
import ReservationForm from "@/components/ReservationForm";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Reservations — Mere Bebe Da Villa",
};

export default function ReservationsPage() {
  return (
    <main>
      <Header tone="dark" />

      <section className="mx-auto max-w-[1100px] px-6 pb-24 pt-16 lg:pt-24">
        <p className="font-display text-lg text-muted">Reservations</p>
        <h1 className="mt-2 font-display text-5xl text-ink sm:text-6xl">
          Book your stay
        </h1>
        <p className="mt-6 max-w-md text-muted">
          Choose your dates and we&rsquo;ll confirm availability for the villa.
          The whole 3BHK home is booked as one — perfect for families and
          groups. Have a coupon? Apply it below before you check.
        </p>

        <div className="mt-16">
          <ReservationForm />
        </div>
      </section>

      <Newsletter />
      <Footer />
    </main>
  );
}
