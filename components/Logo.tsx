export default function Logo({ light = true }: { light?: boolean }) {
  const color = light ? "text-white" : "text-ink";
  return (
    <span className={`flex items-center gap-3 ${color}`}>
      <svg width="34" height="30" viewBox="0 0 34 30" fill="none" aria-hidden="true">
        <path
          d="M4 28V16C4 8.5 9.8 3 17 3s13 5.5 13 13v12"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path d="M10 28v-8m7 8V17m7 11v-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M1 28h32" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <span className="leading-none">
        <span className="block font-display text-xl tracking-wide">Mere Bebe Da Villa</span>
        <span className="mt-1 block text-[8px] font-medium uppercase tracking-[0.32em]">
          3BHK Luxury Villa · Jalandhar
        </span>
      </span>
    </span>
  );
}
