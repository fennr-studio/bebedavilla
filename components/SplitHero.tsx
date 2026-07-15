import Image from "next/image";

export default function SplitHero({
  eyebrow,
  title,
  image,
  imageAlt,
  children,
  cta,
}: {
  eyebrow: string;
  title: string;
  image: string;
  imageAlt: string;
  children?: React.ReactNode;
  cta?: { label: string; href: string };
}) {
  return (
    <section className="grid lg:grid-cols-2">
      <div className="relative min-h-[320px] lg:min-h-[560px]">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-col justify-center bg-sage px-6 py-16 lg:px-16 xl:px-24">
        <p className="font-display text-lg text-cream/80">{eyebrow}</p>
        <h1 className="mt-2 max-w-md font-display text-4xl leading-[1.15] text-white sm:text-[44px]">
          {title}
        </h1>
        <div className="mt-6 max-w-md space-y-4 text-sm leading-relaxed text-cream/85">
          {children}
        </div>
        {cta && (
          <div className="mt-10">
            <a
              href={cta.href}
              className="btn-outline border-cream/70 text-cream hover:border-coral hover:bg-coral hover:text-white"
            >
              {cta.label}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
