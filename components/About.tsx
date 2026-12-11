import Image from "next/image";
import Link from "next/link";

const pillars = [
  {
    title: "Conservation",
    text: "Protecting painted dogs in the wild, where they belong.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" className="h-7 w-7">
        <path d="M12 3l7 3v5c0 5-3.5 8-7 10-3.5-2-7-5-7-10V6l7-3z" />
      </svg>
    ),
  },
  {
    title: "Education",
    text: "Sharing what we know with schools and communities.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7">
        <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5z" />
        <path d="M8 7h7" />
      </svg>
    ),
  },
  {
    title: "Outreach",
    text: "Working alongside the people who live near painted dogs.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="h-7 w-7">
        <circle cx="9" cy="8" r="3" />
        <circle cx="17" cy="9" r="2.5" />
        <path d="M3 19c0-3 3-5 6-5s6 2 6 5M15 15c3 0 6 1.5 6 4" />
      </svg>
    ),
  },
];

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24">
      <div className="grid items-center gap-16 lg:grid-cols-2">
        {/* Overlapping photos */}
        <div className="relative pb-10 pr-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl">
            <Image
              src="/images/rangers-clean-up.jpg"
              alt="Conservation team members collecting litter along a road"
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-2 right-0 aspect-[4/3] w-1/2 overflow-hidden rounded-2xl border-4 border-white shadow-xl">
            <Image
              src="/images/team-school-quiz.jpg"
              alt="Learners and conservation staff celebrating at a school wildlife quiz"
              fill
              sizes="(min-width: 1024px) 20vw, 45vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Text */}
        <div>
          <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-brand">
            About us
            <span className="h-px w-10 bg-brand/50" />
          </p>
          <h2 className="font-serif text-4xl leading-tight sm:text-5xl">
            Where painted dogs can{" "}
            <span className="italic text-brand">thrive</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/80">
            Painted dogs live wild nowhere else on Earth but Africa. Zimbabwe,
            where we are based, is home to roughly 700 of them. We work with
            local people and their dogs so painted dogs can survive here and
            thrive.
          </p>

          <ul className="mt-10 grid gap-6 sm:grid-cols-3">
            {pillars.map((pillar) => (
              <li key={pillar.title}>
                <span className="mb-3 inline-flex text-brand">{pillar.icon}</span>
                <h3 className="font-semibold">{pillar.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink/70">
                  {pillar.text}
                </p>
              </li>
            ))}
          </ul>

          <Link
            href="#dogs"
            className="mt-10 inline-block rounded-full border border-brand px-7 py-3 text-sm font-medium text-brand transition hover:bg-brand hover:text-white"
          >
            Learn more
          </Link>
        </div>
      </div>
    </section>
  );
}