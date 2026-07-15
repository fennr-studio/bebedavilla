import type { Metadata } from "next";
import Header from "@/components/Header";
import GalleryGrid from "@/components/GalleryGrid";
import Testimonial from "@/components/Testimonial";
import PageEnd from "@/components/PageEnd";

export const metadata: Metadata = {
  title: "Gallery — VillaVista",
};

export default function GalleryPage() {
  return (
    <main>
      <Header tone="dark" />

      {/* Intro */}
      <section className="mx-auto max-w-[1100px] px-6 pb-6 pt-16 lg:pt-24">
        <p className="font-display text-lg text-muted">Gallery</p>
        <h1 className="mt-2 max-w-xl font-display text-5xl leading-[1.1] text-ink sm:text-6xl">
          Explore the Villa Siesta gallery
        </h1>
      </section>

      <GalleryGrid />

      <Testimonial
        quote="Its a perfect getaway for corporate as well as friends and family too. Finger licking food spatially buffet."
        author="Jacob Jones"
      />

      <PageEnd />
    </main>
  );
}
