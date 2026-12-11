"use client";

import { useState } from "react";
import type { Faq } from "@/data/faq";

export default function FaqAccordion({ items }: { items: Faq[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <ul className="divide-y divide-ink/15 border-y border-ink/15">
      {items.map((item, index) => {
        const isOpen = openIndex === index;

        return (
          <li key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-6 py-5 text-left"
            >
              <span className="font-serif text-lg sm:text-xl">
                {item.question}
              </span>
              <span
                aria-hidden="true"
                className={`text-3xl leading-none text-brand transition-transform duration-300 ${
                  isOpen ? "rotate-45" : ""
                }`}
              >
                +
              </span>
            </button>

            <div
              aria-hidden={!isOpen}
              className={`grid transition-all duration-300 ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="pb-6 leading-relaxed text-ink/80">{item.answer}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}