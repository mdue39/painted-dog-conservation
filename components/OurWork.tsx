import Image from "next/image";
import Link from "next/link";

const work = [
  {
    title: "The Dogs",
    statement:
      "Also called African wild or hunting dogs, they live in packs of up to 30 led by an alpha female.",
    image: "/images/painted-dog-lying.jpg",
    alt: "A young painted dog lying on red sand",
    href: "#dogs",
  },
  {
    title: "Conservation",
    statement:
      "Roughly 700 painted dogs live in Zimbabwe, where they are a specially protected species.",
    image: "/images/field-sampling.jpg",
    alt: "Conservation team members working at a table in the bush",
    href: "#about",
  },
  {
    title: "Education",
    statement:
      "Saving painted dogs takes action and education, and we do both.",
    image: "/images/community-outreach.jpg",
    alt: "Children and adults riding together on an open vehicle",
    href: "#about",
  },
  {
    title: "Outreach",
    statement:
      "We work with local people and their dogs so painted dogs can survive here and thrive.",
    image: "/images/community-meeting.jpg",
    alt: "Community members gathered for a meeting in a brick building",
    href: "#about",
  },
];

export default function OurWork() {
  return (
    <section id="dogs" className="mx-auto max-w-7xl scroll-mt-24 px-6 pb-24">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-brand">
            Our work
            <span className="h-px w-10 bg-brand/50" />
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl">
            Saving painted dogs through{" "}
            <span className="italic text-brand">action</span>
          </h2>
        </div>
        <Link
          href="#publications"
          className="rounded-full border border-brand px-6 py-2.5 text-sm font-medium text-brand transition hover:bg-brand hover:text-white"
        >
          Read our publications
        </Link>
      </div>

      <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {work.map((item) => (
          <li key={item.title}>
            <Link
              href={item.href}
              className="group relative block aspect-[3/4] overflow-hidden rounded-2xl"
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />

              {/* Bottom gradient: keeps the title readable */}
              <div className="absolute inset-0 bg-linear-to-t from-ink/80 via-transparent to-transparent" />

              {/* Extra darkening that fades in on hover */}
              <div className="absolute inset-0 bg-ink/0 transition duration-500 group-hover:bg-ink/50 group-focus-visible:bg-ink/50 pointer-coarse:bg-ink/50" />

              {/* Title + statement */}
              <div className="absolute inset-x-0 bottom-0 p-4">
                <span className="block font-serif text-xl text-white">
                  {item.title}
                </span>
                <p className="max-h-0 overflow-hidden text-xs leading-relaxed text-white/90 opacity-0 transition-all duration-500 group-hover:mt-2 group-hover:max-h-32 group-hover:opacity-100 group-focus-visible:mt-2 group-focus-visible:max-h-32 group-focus-visible:opacity-100 pointer-coarse:mt-2 pointer-coarse:max-h-32 pointer-coarse:opacity-100 sm:text-sm">
                  {item.statement}
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}