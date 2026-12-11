import Image from "next/image";
import Link from "next/link";

export default function DonateBanner() {
  return (
    <section id="donate" className="mx-auto max-w-7xl scroll-mt-24 px-6 pb-24">
      <div className="grid overflow-hidden rounded-3xl bg-cream md:grid-cols-2">
        {/* Photo */}
        <div className="relative min-h-64 md:min-h-96">
          <Image
            src="/images/ranger-parade.jpg"
            alt="Uniformed conservation staff standing in formation"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        {/* Text */}
        <div className="flex flex-col justify-center gap-5 p-8 sm:p-12">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-brand">
            Our mission
            <span className="h-px w-10 bg-brand/50" />
          </p>
          <h2 className="font-serif text-4xl leading-tight">
            A future for painted dogs starts{" "}
            <span className="italic text-brand">today</span>
          </h2>
          <p className="leading-relaxed text-ink/80">
            Painted dogs are one of the most endangered species in Africa.
            Your support helps us protect them through conservation,
            education and community outreach.
          </p>
          <div>
            <Link
              href="#"
              className="inline-block rounded-full bg-brand px-8 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark"
            >
              Support our work
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}