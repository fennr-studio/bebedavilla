"use client";

import { useState } from "react";

export type AccordionEntry = {
  title: string;
  price?: string;
  lead?: string;
  body: string;
};

export default function Accordion({
  items,
  defaultOpen = -1,
}: {
  items: AccordionEntry[];
  defaultOpen?: number;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <ul className="border-t border-ink/15">
      {items.map((item, i) => {
        const isOpen = i === open;
        return (
          <li key={item.title} className="border-b border-ink/15">
            <button
              onClick={() => setOpen(isOpen ? -1 : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 py-4 text-left text-sm text-ink transition-colors hover:text-coral"
            >
              <span>
                {item.title}
                {item.price && (
                  <span className="mt-0.5 block text-muted">{item.price}</span>
                )}
              </span>
              <span
                className={`shrink-0 font-display text-xl leading-none text-ink transition-transform ${
                  isOpen ? "rotate-45" : ""
                }`}
                aria-hidden="true"
              >
                +
              </span>
            </button>
            <div
              className={`grid transition-all duration-300 ${
                isOpen ? "grid-rows-[1fr] pb-5 opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="border-l-2 border-sage pl-4 text-sm text-muted">
                  {item.lead && <p className="mb-2 text-ink">{item.lead}</p>}
                  <p>{item.body}</p>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
