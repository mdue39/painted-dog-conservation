import Image from "next/image";

const photos = [
  {
    src: "/images/painted-dogs-road.jpg",
    alt: "Painted dogs standing on a tarred road as a car approaches",
  },
  {
    src: "/images/painted-dog-tree.jpg",
    alt: "A painted dog standing beside a large tree trunk",
  },
  {
    src: "/images/team-school-quiz.jpg",
    alt: "Learners and conservation staff gathered around a prize table",
  },
  {
    src: "/images/rangers-clean-up.jpg",
    alt: "Conservation team members carrying bags of litter along a road",
  },
  {
    src: "/images/ranger-parade.jpg",
    alt: "Uniformed conservation staff standing in formation",
  },
];

export default function Gallery() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-24">
      {/* "Did you know?" bar */}
      <div className="flex flex-col gap-3 border-y border-ink/15 py-6 sm:flex-row sm:items-center sm:gap-10">
        <p className="font-serif text-2xl text-brand">Did you know?</p>
        <p className="max-w-2xl text-ink/80">
          <span className="font-semibold text-ink">Mother knows best.</span>{" "}
          Painted dogs live in matriarchal societies, with packs of up to 30
          members all answering to an alpha female.
        </p>
      </div>

      {/* Scrolling photo strip */}
      <div
        role="region"
        aria-label="Photo gallery"
        tabIndex={0}
        className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4"
      >
        {photos.map((photo) => (
          <div
            key={photo.src}
            className="relative aspect-[4/3] w-72 shrink-0 snap-start overflow-hidden rounded-2xl sm:w-80"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="320px"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
}