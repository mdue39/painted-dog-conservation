import Link from "next/link";

export default function AuthShell({
  eyebrow,
  title,
  accent,
  children,
  footer,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  return (
    <main className="flex min-h-[80vh] items-center justify-center bg-cream px-6 py-16">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-sm sm:p-10">
        <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-brand">
          {eyebrow}
          <span className="h-px w-10 bg-brand/50" />
        </p>
        <h1 className="font-serif text-4xl leading-tight">
          {title} <span className="italic text-brand">{accent}</span>
        </h1>
        <div className="mt-8">{children}</div>
        <p className="mt-6 text-center text-sm text-ink/70">{footer}</p>
        <p className="mt-4 text-center text-xs">
          <Link href="/" className="text-ink/50 hover:text-brand">
            ← Back to home
          </Link>
        </p>
      </div>
    </main>
  );
}