import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import SplitHero from "@/components/SplitHero";
import Testimonial from "@/components/Testimonial";
import FullCarousel from "@/components/FullCarousel";
import PageEnd from "@/components/PageEnd";

export const metadata: Metadata = {
  title: "Dining — VillaVista",
};

const FOOD_SLIDES = [
  {
    image:
      "https://images.unsplash.com/photo-1528207776546-365bb710ee93?q=80&w=1800&auto=format&fit=crop",
    alt: "Stack of pancakes with strawberries and caramel",
    caption: "Cabano sandwich",
  },
  {
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1800&auto=format&fit=crop",
    alt: "Chef-plated dishes with fresh herbs",
    caption: "Siesta plates",
  },
  {
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1800&auto=format&fit=crop",
    alt: "Fresh garden salad bowl",
    caption: "Garden salad",
  },
  {
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1800&auto=format&fit=crop",
    alt: "Wood-fired pizza",
    caption: "Wood-fired pizza",
  },
  {
    image:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=1800&auto=format&fit=crop",
    alt: "Grilled salmon with vegetables",
    caption: "Grilled catch of the day",
  },
  {
    image:
      "https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=1800&auto=format&fit=crop",
    alt: "Signature chocolate dessert",
    caption: "Signature dessert",
  },
];

export default function DiningPage() {
  return (
    <main>
      <Header tone="dark" />

      <SplitHero
        eyebrow="Dining"
        title="Dining at the Villa Siesta"
        image="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1600&auto=format&fit=crop"
        imageAlt="Guests sharing a meal outdoors at the Villa Siesta"
        cta={{ label: "Reserve a Table", href: "#" }}
      >
        <p>
          Suspendisse potenti. Quisque sagittis auctor lacus, bibendum pulvinar
          nibh faucibus ac. Vivamus facilisis gravida sem, eu euismod neque
          venenatis in. Maecenas in posuere tortor. Cras congue, lacus id
          pellentesque vestibulum, dolor nisi consequat lectus, sed tincidunt
          magna diam a mi. Integer quis dignissim lacus.
        </p>
        <p>
          For large party inquiries,{" "}
          <a href="#" className="underline underline-offset-4 hover:text-coral">
            click here
          </a>
          .
        </p>
      </SplitHero>

      {/* The Siesta Club */}
      <section className="mx-auto grid max-w-[1100px] items-center gap-14 px-6 py-24 md:grid-cols-2 lg:py-32">
        <div>
          <h2 className="font-display text-4xl text-ink sm:text-[42px]">
            The Siesta Club
          </h2>
          <p className="mt-6 max-w-md text-muted">
            Duis laoreet elit nisl, eget mattis est vulputate quis. Integer
            lobortis neque et suscipit ultrices. Quisque blandit leo sed lectus
            tristique euismod.
          </p>
          <div className="mt-8 space-y-6 text-sm text-muted">
            <div>
              <p className="font-semibold text-ink">Monday – Friday:</p>
              <p>Breakfast 7:00am – 11:00am</p>
              <p>Lunch 11:00am – 3:00pm</p>
              <p>Dinner 3:00pm – 10:00pm</p>
            </div>
            <div>
              <p className="font-semibold text-ink">Saturday &amp; Sunday:</p>
              <p>Brunch 7:00am – 3:00pm</p>
              <p>Dinner 3:00pm – 10:00pm</p>
            </div>
            <div>
              <p className="font-semibold text-ink">Bar hours:</p>
              <p>Sunday – Wednesday 7:00am – 10:00pm</p>
              <p>Thursday – Saturday 7:00am – 11:00pm</p>
              <p>Tapas Menu 3:00pm – 10:00pm</p>
            </div>
          </div>
          <a
            href="#"
            className="btn-outline mt-10 border-ink/50 text-ink hover:border-coral hover:bg-coral hover:text-white"
          >
            The Canal Club Menu
          </a>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=1200&auto=format&fit=crop"
            alt="Craft cocktail garnished with fresh herbs"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* Siesta Grill */}
      <section className="mx-auto grid max-w-[1100px] items-center gap-14 px-6 pb-24 md:grid-cols-2 lg:pb-32">
        <div className="relative aspect-[4/5] overflow-hidden md:order-1">
          <Image
            src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1200&auto=format&fit=crop"
            alt="Siesta Grill cafe interior with wooden chairs"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="md:order-2">
          <h2 className="font-display text-4xl text-ink sm:text-[42px]">
            Siesta Grill
          </h2>
          <p className="mt-6 max-w-md text-muted">
            Suspendisse potenti. Quisque sagittis auctor lacus, bibendum
            pulvinar nibh faucibus ac. Vivamus facilisis gravida sem, eu euismod
            neque venenatis in. Maecenas in posuere tortor.
          </p>
          <div className="mt-8 space-y-6 text-sm text-muted">
            <div>
              <p className="font-semibold text-ink">Siesta Grill Hours:</p>
              <p>Breakfast: 6:30am – 11am</p>
              <p>Lunch: 11am – 5pm</p>
              <p>Dinner: 5pm – 10pm</p>
            </div>
            <div>
              <p className="font-semibold text-ink">Siesta Grill Phone:</p>
              <p>(602)-431-6476</p>
            </div>
          </div>
          <a
            href="#"
            className="btn-outline mt-10 border-ink/50 text-ink hover:border-coral hover:bg-coral hover:text-white"
          >
            Siesta Grill Menu
          </a>
        </div>
      </section>

      <FullCarousel slides={FOOD_SLIDES} />

      <Testimonial
        quote="Its a perfect getaway for corporate as well as friends and family too. Finger licking food spatially buffet."
        author="Devon Lane"
      />

      <PageEnd />
    </main>
  );
}
