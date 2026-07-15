import Image from "next/image";

const POSTS = [
  {
    image:
      "https://images.unsplash.com/photo-1522056615691-da7b8106c665?q=80&w=900&auto=format&fit=crop",
    alt: "Snowboarder mid-air against a blue sky",
  },
  {
    image:
      "https://images.unsplash.com/photo-1502680390469-be75c86b636f?q=80&w=900&auto=format&fit=crop",
    alt: "Surfer sitting on a board in clear water",
  },
  {
    image:
      "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?q=80&w=900&auto=format&fit=crop",
    alt: "Family enjoying the beach together",
  },
  {
    image:
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=900&auto=format&fit=crop",
    alt: "Resort pool by the sea",
  },
];

export default function Connect() {
  return (
    <section className="overflow-hidden bg-cream">
      <div className="mx-auto max-w-[1100px] px-6 pb-24 pt-16 lg:pb-32">
        <div className="flex items-end justify-between">
          <div>
            <p className="font-display text-lg text-muted">
              Inspired by you, always
            </p>
            <h2 className="mt-1 font-display text-4xl text-ink sm:text-[42px]">
              Connect with us
            </h2>
          </div>
          <div className="hidden items-center gap-8 sm:flex">
            <span className="text-ink/25">
              <svg width="36" height="12" viewBox="0 0 36 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M36 6H2M7 1 2 6l5 5" />
              </svg>
            </span>
            <span className="text-ink">
              <svg width="36" height="12" viewBox="0 0 36 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M0 6h34M29 1l5 5-5 5" />
              </svg>
            </span>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {POSTS.map((post) => (
            <a
              key={post.image}
              href="#"
              className="group relative aspect-[3/4] overflow-hidden"
              aria-label="View post on Instagram"
            >
              <Image
                src={post.image}
                alt={post.alt}
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute left-4 top-4 text-white/90" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
                </svg>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
