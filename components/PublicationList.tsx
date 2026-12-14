"use client";

import { useState } from "react";

type Publication = {
  id: string;
  authors: string;
  year: number;
  title: string;
  source: string | null;
  url: string | null;
};

const INITIAL_COUNT = 7;

export default function PublicationList({
  publications,
}: {
  publications: Publication[];
}) {
  const [showAll, setShowAll] = useState(false);

  const visible = showAll ? publications : publications.slice(0, INITIAL_COUNT);
  const canToggle = publications.length > INITIAL_COUNT;

  return (
    <div>
      <ul className="space-y-5">
        {visible.map((publication) => (
          <li key={publication.id} className="leading-relaxed text-ink/80">
            <span className="font-semibold text-ink">{publication.authors}</span>{" "}
            ({publication.year}){" "}
            {publication.url ? (
              <a
                href={publication.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand underline underline-offset-2 hover:text-brand-dark"
              >
                {publication.title}
              </a>
            ) : (
              <span>{publication.title}</span>
            )}
            {publication.source ? (
              <>
                {/[?!]$/.test(publication.title) ? " " : ". "}
                {publication.source}.
              </>
            ) : (
              "."
            )}
          </li>
        ))}
      </ul>

      {canToggle && (
        <button
          type="button"
          onClick={() => setShowAll(!showAll)}
          aria-expanded={showAll}
          className="mt-6 text-sm font-medium text-brand underline underline-offset-2 hover:text-brand-dark"
        >
          {showAll ? "Show less" : "Show more"}
        </button>
      )}
    </div>
  );
}