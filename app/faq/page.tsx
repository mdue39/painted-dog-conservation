import type { Metadata } from "next";
import FaqAccordion from "@/components/FaqAccordion";
import { faqGroups } from "@/data/faq";

export const metadata: Metadata = {
  title: "FAQ | Painted Dog Conservation",
  description:
    "Answers to common questions about painted dogs and about Painted Dog Conservation.",
};

export default function FaqPage() {
  return (
    <>
      <section className="bg-cream">
        <div className="mx-auto max-w-4xl px-6 py-16 text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-brand">
            Frequently asked questions
          </p>
          <h1 className="font-serif text-4xl leading-tight sm:text-5xl">
            Everything you wanted to know about{" "}
            <span className="italic text-brand">painted dogs</span>
          </h1>
        </div>
      </section>

      <div className="mx-auto max-w-4xl space-y-16 px-6 py-16">
        {faqGroups.map((group) => (
          <section key={group.title}>
            <h2 className="mb-6 font-serif text-3xl">{group.title}</h2>
            <FaqAccordion items={group.items} />
          </section>
        ))}
      </div>
    </>
  );
}