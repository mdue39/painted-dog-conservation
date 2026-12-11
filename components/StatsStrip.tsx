const stats = [
  { value: "<7,000", label: "Painted dogs left in all of Africa" },
  { value: "~700", label: "Painted dogs in Zimbabwe" },
  { value: "Up to 30", label: "Members in a single pack" },
];

export default function StatsStrip() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-24">
      <div className="grid gap-8 rounded-3xl bg-cream px-8 py-10 text-center sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-brand/20">
        {stats.map((stat) => (
          <div key={stat.label} className="px-4">
            <p className="font-serif text-4xl text-brand sm:text-5xl">
              {stat.value}
            </p>
            <p className="mt-2 text-sm text-ink/70">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}