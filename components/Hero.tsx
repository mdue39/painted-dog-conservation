import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative flex min-h-[calc(100vh-5rem)] items-center overflow-hidden">
      {/* Background photo */}
      <Image
        src="/images/painted-dog-walking.jpg"
        alt="A young painted dog walking towards the camera"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Dark gradient so the text stays readable */}
      <div className="absolute inset-0 bg-linear-to-r from-ink/80 via-ink/40 to-transparent" />

      {/* Content */}
      <div className="relative mx-auto w-full max-w-7xl px-6 py-20">
        <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-white/80">
          <span className="h-px w-10 bg-white/60" />
          Action and education
        </p>

        <h1 className="max-w-2xl font-serif text-5xl leading-tight text-white sm:text-6xl lg:text-7xl">
          Saving Africa&apos;s{" "}
          <span className="italic text-brand">painted dogs</span>
        </h1>

        <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/90">
          Fewer than 7,000 painted dogs are left across the continent. We
          protect them through conservation, education and community outreach
          in Zimbabwe.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="#donate"
            className="rounded-full bg-brand px-8 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark"
          >
            Donate
          </Link>
          <Link
            href="#about"
            className="rounded-full border border-white/70 px-8 py-3 text-sm font-medium text-white transition hover:bg-white hover:text-ink"
          >
            Learn more
          </Link>
        </div>
      </div>
    </section>
  );
}