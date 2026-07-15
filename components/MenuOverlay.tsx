"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Logo from "@/components/Logo";
import { SOCIALS } from "@/components/Footer";

const MENU_LEFT = [
  { label: "Stay", href: "/rooms" },
  { label: "Eat & Drink", href: "/dining" },
  { label: "Spa & Wellness", href: "/spa" },
  { label: "Weddings", href: "/weddings" },
];
const MENU_RIGHT = [
  { label: "Meeting & Events", href: "/meetings" },
  { label: "Packages", href: "/packages" },
  { label: "Gallery", href: "/gallery" },
  { label: "What's On", href: "/events" },
];

function MenuList({
  items,
  startAt,
  onClose,
}: {
  items: { label: string; href: string }[];
  startAt: number;
  onClose: () => void;
}) {
  return (
    <ul className="space-y-8">
      {items.map((item, i) => (
        <li key={item.label} className="flex items-baseline gap-5">
          <span className="text-xs text-cream/50">
            {String(startAt + i).padStart(2, "0")}
          </span>
          <Link
            href={item.href}
            onClick={onClose}
            className="font-display text-3xl text-white transition-colors hover:text-coral sm:text-4xl"
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function MenuOverlay({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="overlay-enter fixed inset-0 z-50 overflow-y-auto bg-sage-deep"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
    >
      {/* Left-half photo backdrop */}
      <div className="absolute inset-y-0 left-0 hidden w-1/2 lg:block">
        <Image
          src="https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1600&auto=format&fit=crop"
          alt=""
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-sage-deep/70" />
      </div>

      <div className="relative flex min-h-full flex-col">
        {/* Top bar — mirrors the site header */}
        <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between px-6 py-6 lg:px-12">
          <a href="#" aria-label="VillaVista home" className="opacity-40">
            <Logo />
          </a>

          <div className="flex items-center gap-8 text-white">
            <a
              href="/reservations"
              onClick={onClose}
              className="hidden items-center gap-2 text-[11px] font-semibold uppercase tracking-widest2 hover:text-coral md:flex"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M3 21V8l9-5 9 5v13" />
                <path d="M9 21v-6h6v6" />
              </svg>
              Reservations
            </a>

            <a
              href="tel:8005435465"
              className="hidden items-center gap-2 text-[11px] font-semibold tracking-widest2 hover:text-coral sm:flex"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M6.6 10.8a15.7 15.7 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.58 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.6 1 1 0 0 1-.25 1z" />
              </svg>
              800 543 5465
            </a>

            <button
              onClick={onClose}
              aria-label="Close menu"
              className="flex h-10 w-10 items-center justify-center text-white transition-colors hover:text-coral"
            >
              <svg width="22" height="22" viewBox="0 0 22 22" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M1 1l20 20M21 1L1 21" />
              </svg>
            </button>
          </div>
        </div>

        {/* Menu columns */}
        <div className="mx-auto grid w-full max-w-[1400px] flex-1 gap-16 px-6 pb-16 pt-12 md:grid-cols-2 lg:px-12 lg:pt-20">
          <div className="flex flex-col justify-between gap-16 lg:pl-[32%]">
            <MenuList items={MENU_LEFT} startAt={1} onClose={onClose} />

            <div className="text-sm text-cream/90">
              <p className="font-semibold text-white">Find us</p>
              <p className="mt-5 max-w-xs leading-relaxed">
                The VillaVista resort, 4 Carriellen Lane,
                <br />
                Las Vegas,nv, 89110, United States
              </p>
              <a
                href="#"
                className="mt-6 inline-block border-b border-cream/60 pb-1 text-[11px] font-semibold uppercase tracking-widest2 text-white transition-colors hover:border-coral hover:text-coral"
              >
                Get Direction
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-16 lg:pl-[16%]">
            <MenuList items={MENU_RIGHT} startAt={5} onClose={onClose} />

            <div>
              <div className="flex flex-wrap gap-x-10 gap-y-4 text-sm">
                <div>
                  <p className="text-cream/60">Telephone:</p>
                  <a href="tel:8005438544" className="mt-1 block text-white hover:text-coral">
                    800 543 8544
                  </a>
                </div>
                <div className="border-l border-cream/20 pl-10">
                  <p className="text-cream/60">Telephone:</p>
                  <a href="tel:4805439843" className="mt-1 block text-white hover:text-coral">
                    480 543 9843
                  </a>
                </div>
                <div className="border-l border-cream/20 pl-10">
                  <p className="text-cream/60">Fax:</p>
                  <p className="mt-1 text-white">800 543 6543</p>
                </div>
              </div>

              <div className="mt-8 flex items-center gap-6">
                {SOCIALS.map((social) => (
                  <a
                    key={social.label}
                    href="#"
                    aria-label={social.label}
                    className="text-white transition-colors hover:text-coral"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      {social.icon}
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
