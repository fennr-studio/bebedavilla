export default function Testimonial({
  quote,
  author,
}: {
  quote: string;
  author: string;
}) {
  return (
    <section className="bg-[#EFE9DC] px-6 py-28 text-center">
      <svg
        className="mx-auto mb-9 text-ink"
        width="34"
        height="38"
        viewBox="0 0 24 28"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.1"
        aria-hidden="true"
      >
        <path d="M12 1L7.5 8.5h2.6L6 15h3.4L6 21h12l-3.4-6H18l-4.1-6.5h2.6L12 1z" />
        <path d="M12 21v6" />
      </svg>
      <blockquote className="mx-auto max-w-3xl font-display text-2xl leading-snug text-ink sm:text-3xl">
        &ldquo;{quote}&rdquo;
      </blockquote>
      <cite className="mt-9 block text-sm not-italic text-muted">{author}</cite>
    </section>
  );
}
