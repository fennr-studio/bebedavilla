import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";
import OurHotels from "@/components/OurHotels";

export const metadata: Metadata = {
  title: "Sitemap — VillaVista",
};

type SitemapEntry = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

const SITEMAP: SitemapEntry[] = [
  { label: "The VillaVista beach resort", href: "/" },
  { label: "Story", href: "/about" },
  {
    label: "Rooms",
    href: "/rooms",
    children: [
      { label: "Premium Ocean View", href: "/rooms/premium-ocean-view" },
      { label: "Poolside View", href: "/rooms/poolside-view" },
      { label: "Villas", href: "/rooms/villas" },
      { label: "Distinctive Suites", href: "/rooms/distinctive-suites" },
      { label: "Accessible Accommodation", href: "/rooms" },
    ],
  },
  {
    label: "Dining",
    href: "/dining",
    children: [{ label: "Courtyard Guestroom", href: "/dining" }],
  },
  {
    label: "Meetings & Events",
    href: "/meetings",
    children: [{ label: "Meetings & Events Inquiry", href: "/contact" }],
  },
  {
    label: "Weddings",
    href: "/weddings",
    children: [{ label: "Wedding Inquiry", href: "/contact" }],
  },
  { label: "Spa & Wellness", href: "/spa" },
  { label: "Packages", href: "/packages" },
  { label: "What's on?", href: "/events" },
  { label: "Gallery", href: "/gallery" },
  { label: "News", href: "/contact" },
];

function Bullet() {
  return (
    <span className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rotate-45 bg-sage" aria-hidden="true" />
  );
}

export default function SitemapPage() {
  return (
    <main>
      <Header tone="dark" />

      <section className="mx-auto max-w-[1100px] px-6 pb-24 pt-16 lg:px-24 lg:pt-28">
        <p className="font-display text-lg text-muted">Sitemap</p>
        <h1 className="mt-2 max-w-xl font-display text-5xl leading-[1.1] text-ink sm:text-6xl">
          The VillaVista beach resort
        </h1>

        <ul className="mt-20 space-y-5 text-sm">
          {SITEMAP.map((entry) => (
            <li key={entry.label}>
              <span className="flex items-start gap-3">
                <Bullet />
                <Link href={entry.href} className="text-ink transition-colors hover:text-coral">
                  {entry.label}
                </Link>
              </span>
              {entry.children && (
                <ul className="mt-5 space-y-5 pl-10">
                  {entry.children.map((child) => (
                    <li key={child.label} className="flex items-start gap-3">
                      <Bullet />
                      <Link href={child.href} className="text-ink transition-colors hover:text-coral">
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </section>

      <Newsletter />
      <Footer />
      <OurHotels />
    </main>
  );
}
