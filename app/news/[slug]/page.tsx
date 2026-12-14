import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getNewsPost, getNewsSlugs } from "@/lib/news";
import { formatDate } from "@/lib/format";

const PLACEHOLDER = "__placeholder__";

export async function generateStaticParams() {
  const slugs = await getNewsSlugs();
  if (slugs.length === 0) return [{ slug: PLACEHOLDER }];
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (slug === PLACEHOLDER) return { title: "News | Painted Dog Conservation" };

  const post = await getNewsPost(slug);
  if (!post) return { title: "News | Painted Dog Conservation" };

  return {
    title: `${post.title} | Painted Dog Conservation`,
    description: post.summary,
  };
}

export default async function NewsPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug === PLACEHOLDER) notFound();

  const post = await getNewsPost(slug);
  if (!post) notFound();

  const paragraphs = post.body.split(/\n{2,}/);

  return (
    <article className="mx-auto max-w-3xl px-6 py-16">
      <Link href="/news" className="text-sm font-medium text-brand hover:text-brand-dark">
        ← All news
      </Link>

      <p className="mt-8 text-xs uppercase tracking-widest text-ink/60">
        {formatDate(post.publishedAt)}
      </p>
      <h1 className="mt-3 font-serif text-4xl leading-tight sm:text-5xl">
        {post.title}
      </h1>

      <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink/80">
        {paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      {post.imageUrl && (
        <figure className="mt-10">
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
            <Image
              src={post.imageUrl}
              alt={post.imageCaption ?? post.title}
              fill
              sizes="(min-width: 768px) 768px, 100vw"
              className="object-cover"
            />
          </div>
          {post.imageCaption && (
            <figcaption className="mt-2 text-xs text-ink/60">
              {post.imageCaption}
            </figcaption>
          )}
        </figure>
      )}

      {post.linkUrl && post.linkLabel && (
        <div className="mt-10 text-center">
          <a
            href={post.linkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full bg-brand px-8 py-3 text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-brand-dark"
          >
            {post.linkLabel}
          </a>
        </div>
      )}

      {post.tags.length > 0 && (
        <ul className="mt-10 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full bg-cream px-3 py-1 text-xs font-medium text-brand"
            >
              {tag}
            </li>
          ))}
        </ul>
      )}

      <nav
        aria-label="More news"
        className="mt-14 flex items-start justify-between gap-6 border-t border-ink/15 pt-6 text-sm"
      >
        {post.previous ? (
          <Link href={`/news/${post.previous.slug}`} className="max-w-[45%] hover:text-brand">
            <span className="block text-xs uppercase tracking-widest text-ink/60">
              ← Older
            </span>
            {post.previous.title}
          </Link>
        ) : (
          <span />
        )}
        {post.next ? (
          <Link
            href={`/news/${post.next.slug}`}
            className="max-w-[45%] text-right hover:text-brand"
          >
            <span className="block text-xs uppercase tracking-widest text-ink/60">
              Newer →
            </span>
            {post.next.title}
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}