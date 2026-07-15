import Link from "next/link";
import Logo from "@/components/Logo";

const NAV_1 = [
  { label: "Rooms", href: "/rooms" },
  { label: "Dining", href: "/dining" },
  { label: "Spa & Wellness", href: "/spa" },
  { label: "Weddings", href: "/weddings" },
  { label: "Meetings & Events", href: "/meetings" },
  { label: "Packages", href: "/packages" },
  { label: "Gallery", href: "/gallery" },
];

const NAV_2 = [
  { label: "About", href: "/about" },
  { label: "Contact us", href: "/contact" },
  { label: "Careers", href: "/contact" },
  { label: "FAQs", href: "/contact" },
  { label: "News", href: "/events" },
  { label: "Privacy policy", href: "#" },
  { label: "Sitemap", href: "/sitemap" },
];

export const SOCIALS = [
  {
    label: "Facebook",
    icon: (
      <path d="M14 3h-2.5A3.5 3.5 0 0 0 8 6.5V9H6v3h2v9h3v-9h2.5l.5-3H11V6.8c0-.5.3-.8.8-.8H14z" />
    ),
  },
  {
    label: "Twitter",
    icon: (
      <path d="M22 5.9c-.7.3-1.5.5-2.3.6a4 4 0 0 0 1.7-2.2c-.8.5-1.6.8-2.5 1a4 4 0 0 0-6.9 3.6A11.3 11.3 0 0 1 3.8 4.7a4 4 0 0 0 1.2 5.3c-.6 0-1.2-.2-1.8-.5v.1a4 4 0 0 0 3.2 3.9 4 4 0 0 1-1.8.1 4 4 0 0 0 3.7 2.8A8 8 0 0 1 2 18a11.3 11.3 0 0 0 6.1 1.8c7.4 0 11.4-6.1 11.4-11.4v-.5c.8-.6 1.5-1.3 2-2z" />
    ),
  },
  {
    label: "YouTube",
    icon: (
      <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12c0 1.6.1 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.3-1.6.4-3.2.4-4.8s-.1-3.2-.4-4.8zM10 15.2V8.8L15.5 12z" />
    ),
  },
  {
    label: "Instagram",
    icon: (
      <path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2 0 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c0 1.2-.2 1.8-.4 2.2a3.7 3.7 0 0 1-2.3 2.3c-.4.2-1 .4-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2 0-1.8-.2-2.2-.4a3.7 3.7 0 0 1-2.3-2.3c-.2-.4-.4-1-.4-2.2-.1-1.3-.1-1.7-.1-4.9s0-3.6.1-4.9c0-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4 1.3-.1 1.7-.1 4.9-.1zm0 2A8 8 0 1 0 12 20 8 8 0 0 0 12 4.2zm0 3.2a4.8 4.8 0 1 1 0 9.6 4.8 4.8 0 0 1 0-9.6zm6.4-3.8a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z" />
    ),
  },
];

export default function Footer() {
  return (
    <footer className="bg-sage text-cream">
      <div className="mx-auto grid max-w-[1100px] gap-12 px-6 pb-12 pt-16 md:grid-cols-4">
        {/* Brand */}
        <div>
          <Logo />
          <address className="mt-8 text-sm not-italic leading-relaxed text-cream/80">
            The VillaVista resort
            <br />
            4 Carriellen Lane,
            <br />
            Las Vegas, NV 89110
            <br />
            United States
          </address>
          <div className="mt-6 flex items-center gap-5">
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href="#"
                aria-label={social.label}
                className="text-cream/80 transition-colors hover:text-coral"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  {social.icon}
                </svg>
              </a>
            ))}
          </div>
        </div>

        {/* Nav columns */}
        <nav aria-label="Explore">
          <ul className="space-y-3 text-sm text-cream/85">
            {NAV_1.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="transition-colors hover:text-coral">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company">
          <ul className="space-y-3 text-sm text-cream/85">
            {NAV_2.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="transition-colors hover:text-coral">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact */}
        <div className="space-y-6 text-sm">
          <div>
            <p className="text-cream/60">Telephone:</p>
            <a href="tel:8005438544" className="mt-1 block hover:text-coral">
              800 543 8544
            </a>
          </div>
          <div>
            <p className="text-cream/60">Telephone:</p>
            <a href="tel:4805439843" className="mt-1 block hover:text-coral">
              480 543 9843
            </a>
          </div>
          <div>
            <p className="text-cream/60">Fax:</p>
            <p className="mt-1">800 543 6543</p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1100px] px-6 pb-10">
        <hr className="border-cream/15" />
        <div className="flex flex-col justify-between gap-2 pt-6 text-xs text-cream/60 sm:flex-row">
          <p>© Copyright 2026 VillaVista beach and resort</p>
          <p>Made with Next.js</p>
        </div>
      </div>
    </footer>
  );
}
