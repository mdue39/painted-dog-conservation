import type { Metadata } from "next";
import PublicationList from "@/components/PublicationList";
import { getAnnualReports, getPublications } from "@/lib/publications";

export const metadata: Metadata = {
  title: "Publications | Painted Dog Conservation",
  description:
    "Research annual reports and scientific papers about painted dogs.",
};

export default async function PublicationsPage() {
  const [reports, publications] = await Promise.all([
    getAnnualReports(),
    getPublications(),
  ]);

  return (
    <>
      <section className="bg-cream">
        <div className="mx-auto max-w-4xl px-6 py-16 text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-brand">
            Publications
          </p>
          <h1 className="font-serif text-4xl leading-tight sm:text-5xl">
            Our research and{" "}
            <span className="italic text-brand">publications</span>
          </h1>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-16 px-6 py-16 lg:grid-cols-[1fr_2fr]">
        <section>
          <h2 className="mb-6 font-serif text-3xl">Research annual reports</h2>
          {reports.length === 0 ? (
            <p className="text-ink/70">No reports have been added yet.</p>
          ) : (
            <ul className="divide-y divide-ink/15 border-y border-ink/15">
              {reports.map((report) => (
                <li key={report.id} className="py-4">
                  {report.fileUrl ? (
                    <a
                      href={report.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-brand underline underline-offset-2 hover:text-brand-dark"
                    >
                      {report.title}
                    </a>
                  ) : (
                    <span className="font-medium">{report.title}</span>
                  )}
                  {report.summary && (
                    <p className="mt-1 text-sm text-ink/70">{report.summary}</p>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>

        <section>
          <h2 className="mb-6 font-serif text-3xl">Publications and papers</h2>
          {publications.length === 0 ? (
            <p className="text-ink/70">No publications have been added yet.</p>
          ) : (
            <PublicationList publications={publications} />
          )}
        </section>
      </div>
    </>
  );
}